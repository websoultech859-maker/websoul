// Blog writes. The browser can no longer write to Firestore directly; every change passes
// through here with a valid admin session, or (create, and update by slug) the n8n X-Automation-Key.
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { requireAdmin, requireAutomation } from './_lib/auth.js';
import { cleanBlog, cleanId, InputError, type Json } from './_lib/blogClean.js';
import { adminDb } from './_lib/firestore.js';

const COLLECTION = 'blogs';

/** Firestore Timestamps → ISO strings so the admin client gets plain JSON. */
function plain(data: Json): Json {
  const out: Json = {};
  for (const [k, v] of Object.entries(data)) {
    out[k] = v && typeof (v as { toDate?: unknown }).toDate === 'function' ? (v as { toDate: () => Date }).toDate().toISOString() : v;
  }
  return out;
}

/** The n8n automation key may add posts and refresh a live post found by its slug. Never delete, toggle or read drafts. */
export function allowedForAutomation(action: unknown): boolean {
  return action === 'create' || action === 'update';
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const isAutomation = req.headers['x-automation-key'] !== undefined;
  let who: string;
  if (isAutomation) {
    if (!requireAutomation(req, res)) return;
    who = 'automation';
  } else {
    const session = requireAdmin(req, res);
    if (!session) return;
    who = session.email;
  }

  try {
    const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) as Json | undefined;
    const action = body?.action;
    if (isAutomation && !allowedForAutomation(action)) {
      return res.status(403).json({ error: 'This key can only create posts.' });
    }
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
      let id = action === 'update' && !isAutomation ? cleanId(body?.id) : undefined;
      if (action === 'update' && isAutomation) {
        // A refresh approved in Autopilot: the live post is found by its slug, never by a caller-supplied id.
        const match = await col.where('slug', '==', blog.slug).limit(1).get();
        if (match.empty) return res.status(404).json({ error: `No live post has the slug "${blog.slug}".` });
        id = match.docs[0].id;
      }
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
    console.error('[api/blogs]', who, e);
    return res.status(500).json({ error: 'Could not save the change. Please try again.' });
  }
}
