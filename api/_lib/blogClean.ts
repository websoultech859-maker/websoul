// Blog input validation shared by /api/blogs and /api/autopilot.
export type Json = Record<string, unknown>;

export class InputError extends Error {}

export function str(v: unknown, field: string, max: number, required = false): string {
  if (v === undefined || v === null) v = '';
  if (typeof v !== 'string') throw new InputError(`${field} must be text.`);
  const s = v.trim();
  if (required && !s) throw new InputError(`${field} is required.`);
  if (s.length > max) throw new InputError(`${field} is too long (max ${max} characters).`);
  return s;
}

export function safeUrl(v: string, field: string, allowRelative: boolean): string {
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

export function cleanId(v: unknown): string {
  const id = typeof v === 'string' ? v.trim() : '';
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(id)) throw new InputError('Invalid blog id.');
  return id;
}
