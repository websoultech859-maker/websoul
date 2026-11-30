// Admin-only blog writes. The browser can no longer write to Firestore directly;
// every create/update/delete passes through here and requires a valid admin session.
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { requireAdmin } from './_lib/auth.js';
import { adminDb } from './_lib/firestore.js';

const COLLECTION = 'blogs';

type Json = Record<string, unknown>;

class InputError extends Error {}

function str(v: unknown, field: string, max: number, required = false): string {
  if (v === undefined || v === null) v = '';
  if (typeof v !== 'string') throw new InputError(`${field} must be text.`);
  const s = v.trim();
  if (required && !s) throw new InputError(`${field} is required.`);
  if (s.length > max) throw new InputError(`${field} is too long (max ${max} characters).`);
  return s;
}

function safeUrl(v: string, field: string, allowRelative: boolean): string {
  if (!v) return '';
  if (allowRelative && v.startsWith('/') && !v.startsWith('//')) return v;
  let u: URL;
  try {
    u = new URL(v);
  } catch {
    throw new InputError(`${field} must be a valid URL.`);
  }
  if (u.protocol !== 'https:') throw new InputError(`${field} must start with https://`);
  return u.toString();
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Whitelist and validate the blog form; unknown fields are dropped. */
export function cleanBlog(input: unknown): Json {
  if (!input || typeof input !== 'object') throw new InputError('Missing blog data.');
  const d = input as Json;
  const title = str(d.title, 'Title', 200, true);
  const slug = slugify(str(d.slug, 'Slug', 200) || title);
  if (!slug) throw new InputError('URL slug cannot be empty.');
  const content = str(d.content, 'Content', 200_000);

  const tags = Array.isArray(d.tags) ? d.tags : [];
  if (tags.length > 20) throw new InputError('Use at most 20 tags.');
  const links = Array.isArray(d.internalLinks) ? d.internalLinks : [];
  if (links.length > 20) throw new InputError('Use at most 20 internal links.');

  return {
    title,
    slug,
    featuredImage: safeUrl(str(d.featuredImage, 'Featured image', 1000), 'Featured image', true),
    imageAlt: str(d.imageAlt, 'Image alt text', 300),
    category: str(d.category, 'Category', 80),
    author: str(d.author, 'Author', 120),
    publishDate: str(d.publishDate, 'Publish date', 40),
    excerpt: str(d.excerpt, 'Excerpt', 1000),
    content,
    seoTitle: str(d.seoTitle, 'SEO title', 200),
    seoDescription: str(d.seoDescription, 'SEO description', 400),
    focusKeyword: str(d.focusKeyword, 'Focus keyword', 120),
    isPublished: d.isPublished === true,
    isFeatured: d.isFeatured === true,
    tags: tags.map((t, i) => str(t, `Tag ${i + 1}`, 60)).filter(Boolean),
    internalLinks: links.map((l, i) => {
      const link = (l || {}) as Json;
      return {
        label: str(link.label, `Link ${i + 1} label`, 120),
        url: safeUrl(str(link.url, `Link ${i + 1} URL`, 500), `Link ${i + 1} URL`, true),
      };
    }),
    readingTimeMinutes: Math.max(1, Math.ceil((content.split(/\s+/).filter(Boolean).length || 1) / 200)),
  };
}

function cleanId(v: unknown): string {
  const id = typeof v === 'string' ? v.trim() : '';
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(id)) throw new InputError('Invalid blog id.');
  return id;
}

/** Firestore Timestamps → ISO strings so the admin client gets plain JSON. */
function plain(data: Json): Json {
  const out: Json = {};
  for (const [k, v] of Object.entries(data)) {
    out[k] = v && typeof (v as { toDate?: unknown }).toDate === 'function' ? (v as { toDate: () => Date }).toDate().toISOString() : v;
  }
  return out;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const session = requireAdmin(req, res);
  if (!session) return;

  try {
    const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) as Json | undefined;
    const action = body?.action;
    const db = adminDb();
    const col = db.collection(COLLECTION);
    const now = new Date().toISOString();

    const slugTaken = async (slug: string, exceptId?: string) => {
      const snap = await col.where('slug', '==', slug).limit(5).get();
      return snap.docs.some((d) => d.id !== exceptId);
    };

    // Reads that include drafts. Firestore rules only expose published posts to browsers,
    // so the admin panel lists and opens drafts through this session-checked route.
    if (action === 'list') {
      const snap = await col.get();
      return res.status(200).json({ blogs: snap.docs.map((d) => ({ id: d.id, ...plain(d.data()) })) });
    }
    if (action === 'get') {
      const snap = await col.doc(cleanId(body?.id)).get();
      if (!snap.exists) return res.status(404).json({ error: 'Blog not found.' });
      return res.status(200).json({ blog: { id: snap.id, ...plain(snap.data() || {}) } });
    }

    if (action === 'create' || action === 'update') {
      const blog = cleanBlog(body?.data);
      const id = action === 'update' ? cleanId(body?.id) : undefined;
      if (await slugTaken(blog.slug as string, id)) {
        return res.status(409).json({ error: `The URL slug "${blog.slug}" is already used by another article.` });
      }
      if (id) {
        const ref = col.doc(id);
        if (!(await ref.get()).exists) return res.status(404).json({ error: 'Blog not found.' });
        await ref.update({ ...blog, updatedAt: now });
        return res.status(200).json({ success: true, id });
      }
      const ref = await col.add({ ...blog, createdAt: now, updatedAt: now });
      return res.status(200).json({ success: true, id: ref.id });
    }

    if (action === 'delete') {
      await col.doc(cleanId(body?.id)).delete();
      return res.status(200).json({ success: true });
    }

    if (action === 'togglePublish' || action === 'toggleFeatured') {
      const field = action === 'togglePublish' ? 'isPublished' : 'isFeatured';
      const ref = col.doc(cleanId(body?.id));
      const snap = await ref.get();
      if (!snap.exists) return res.status(404).json({ error: 'Blog not found.' });
      await ref.update({ [field]: !snap.get(field), updatedAt: now });
      return res.status(200).json({ success: true });
    }

    return res.status(400).json({ error: 'Unknown action.' });
  } catch (e) {
    if (e instanceof InputError) return res.status(400).json({ error: e.message });
    console.error('[api/blogs]', session.email, e);
    return res.status(500).json({ error: 'Could not save the change. Please try again.' });
  }
}
