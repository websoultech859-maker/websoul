// src/services/blogStorage.ts
// Blog storage backed by Firebase Firestore.
// Images are uploaded to Cloudinary separately (see src/lib/cloudinary.ts).
// The Cloudinary CDN URL is stored as the `featuredImage` field in Firestore.

import { BlogPost, BlogFormData, BlogStats } from '../types/blog';

// Public reads use Firestore's REST API directly: one small HTTPS request instead of the ~180 KB
// Firebase SDK and its long-lived connection. Rules only allow reading published posts, so the
// query must filter on isPublished (results are sorted here to avoid needing a composite index).
const FIRESTORE_RUN_QUERY =
  'https://firestore.googleapis.com/v1/projects/websoul-d4cd8/databases/(default)/documents:runQuery';

type FirestoreValue = Record<string, unknown>;
function decodeValue(value: FirestoreValue | undefined): unknown {
  if (!value || typeof value !== 'object') return undefined;
  if ('stringValue' in value) return value.stringValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return value.doubleValue;
  if ('timestampValue' in value) return value.timestampValue;
  if ('nullValue' in value) return null;
  if ('arrayValue' in value) return ((value.arrayValue as { values?: FirestoreValue[] }).values || []).map(decodeValue);
  if ('mapValue' in value) {
    const fields = (value.mapValue as { fields?: Record<string, FirestoreValue> }).fields || {};
    return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, decodeValue(v)]));
  }
  return undefined;
}

/** Published posts straight from Firestore (also used by scripts/prerender.mjs at build time). */
export async function fetchPublishedFromFirestore(): Promise<BlogPost[]> {
  const res = await fetch(FIRESTORE_RUN_QUERY, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: BLOGS_COLLECTION }],
        where: { fieldFilter: { field: { fieldPath: 'isPublished' }, op: 'EQUAL', value: { booleanValue: true } } },
      },
    }),
  });
  if (!res.ok) throw new Error(`Firestore REST ${res.status}`);
  const rows = (await res.json()) as Array<{ document?: { name: string; fields?: Record<string, FirestoreValue> } }>;
  return rows
    .filter((r) => r.document)
    .map(({ document: d }) =>
      docToBlogPost(
        d!.name.split('/').pop() as string,
        Object.fromEntries(Object.entries(d!.fields || {}).map(([k, v]) => [k, decodeValue(v)]))
      )
    )
    .sort((a, b) => String(b.publishDate).localeCompare(String(a.publishDate)));
}

const BLOGS_COLLECTION = 'blogs';

// ─── Initial Seed Data ────────────────────────────────────────────────────────
// Shown only if the Firestore collection is empty. The browser never writes to Firestore.
export const INITIAL_BLOGS: Omit<BlogPost, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'blog-1',
    title: '10 Signs Your Business Needs a New Website in 2026',
    slug: '10-signs-your-business-needs-a-new-website',
    featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=675&fit=crop&auto=format',
    imageAlt: 'Modern web analytics and responsive business website dashboard on laptop',
    category: 'Web Development',
    author: 'Websoul',
    authorRole: 'Engineering Team',
    authorImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&auto=format',
    publishDate: '2026-08-15',
    excerpt: 'Is your website quietly repelling potential clients? Discover the 10 critical warning signs that prove your digital presence is costing you revenue and why a modern rebuild delivers an instant ROI.',
    content: `## The Modern Web Has Changed — Has Your Website Kept Up?\n\nYour website is the single most important digital salesperson for your company. It works 24 hours a day, 7 days a week, introducing your brand, presenting your value proposition, and converting casual visitors into paying customers.\n\nYet, hundreds of growing businesses are still running on outdated templates, clunky page builders, and sluggish legacy systems built years ago.\n\nIn 2026, user patience is at an all-time low. If your site takes longer than **2 seconds** to load, or looks awkward on a mobile screen, potential clients won't complain — they simply click the back button and buy from your competitor.\n\nHere are the **10 unmistakable signs** that your business urgently needs a professional website rebuild.\n\n---\n\n### 1. Slow Load Times (Failing Core Web Vitals)\nGoogle's data reveals that as page load time goes from 1s to 3s, the probability of a bounce increases by **32%**. If your site takes 5+ seconds, over **90%** of mobile traffic bounces before reading a single headline. \n\nModern web platforms engineered with React and Next.js achieve sub-second page transitions and 100/100 Core Web Vitals scores.\n\n### 2. High Bounce Rates on Mobile Devices\nMore than 65% of global web traffic originates from mobile devices. If your website requires pinch-to-zoom, has misaligned text, or displays overlapping buttons on mobile screens, you are losing more than half your potential revenue.\n\n### 3. Your Conversion Rate Has Stagnated\nYou might be driving traffic through SEO or paid ads, but visitors aren't filling out your contact form or scheduling calls. Outdated design communicates a lack of credibility, making prospective buyers hesitant to trust you with their business.\n\n### 4. Difficult or Impossible Content Updates\nIf changing a simple headline or adding a new team member requires submitting a support ticket to an unresponsive developer or wrestling with broken WordPress plugins, your CMS is holding your business back.\n\n### 5. Inconsistent Visual Branding\nAs businesses grow, their service offerings and target audience evolve. If your current website still features old logos, expired pricing, or an amateur visual aesthetic that doesn't match the premium quality of your work, a brand-aligned redesign is overdue.\n\n### 6. Lack of Clear Call-to-Actions (CTAs)\nWhen a visitor lands on your homepage, they should immediately know:\n* What you do\n* Who you do it for\n* What action they should take next\n\nIf your site lacks clear, strategically positioned CTAs, you are leaving leads on the table.\n\n### 7. Security Vulnerabilities & Broken Plugins\nLegacy sites with dozens of unmaintained plugins are constant targets for malicious bots and malware. Modern static and server-rendered web architectures provide rock-solid security with zero plugin vulnerabilities.\n\n### 8. Poor Search Engine Visibility (SEO)\nModern search engines reward fast, semantic, accessible websites equipped with structured JSON-LD schema data. If your competitors rank above you for your primary keywords, technical SEO debt in your website's codebase is likely to blame.\n\n### 9. Broken Integrations & Outdated Tech Stacks\nIf your site cannot seamlessly integrate with your modern CRM, automated booking tools, Stripe payment processing, or live chat software, your internal team is wasting hours on manual data entry.\n\n### 10. Your Competitors Just Relaunched Their Websites\nTake an honest look at your top 3 competitors. If their websites look slick, fast, and authoritative while yours feels like a relic from 2018, clients will perceive them as the industry leader.\n\n---\n\n## What Does a High-Performance Website Look Like?\n\nA modern website built by Websoul provides:\n1. **Sub-1-Second Page Loads**: Instant page transitions powered by React & Next.js.\n2. **Mobile-First Responsive Layouts**: Pixel-perfect typography and controls across all devices.\n3. **High-Converting UX Architecture**: Strategic lead capture funnels and friction-free contact forms.\n4. **Automated Technical SEO**: Structured schema, canonical tags, and dynamic metadata pre-configured.\n\nReady to see what a modern web engineering overhaul can do for your business? [Explore our custom web development services](/services) or [get a fixed-price project quote](/contact) today.`,
    seoTitle: '10 Signs Your Business Needs a New Website in 2026 | Websoul',
    seoDescription: 'Discover the 10 unmistakable indicators that your business website is outdated, hurting your search rankings, and losing customers to competitors.',
    focusKeyword: 'business website redesign',
    isPublished: true,
    isFeatured: true,
    tags: ['Web Development', 'Business Growth', 'UI/UX Design', 'Conversion Optimization'],
    internalLinks: [
      { label: 'Websoul Web Development Services', url: '/services' },
      { label: 'Client Case Studies & Portfolio', url: '/work' },
      { label: 'AI Automation Services', url: '/services' },
      { label: 'Request a Free Project Consultation', url: '/contact' }
    ],
    readingTimeMinutes: 5,
  },
];

// ─── Utilities ─────────────────────────────────────────────────────────────────

export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatBlogAuthor(rawAuthor?: string): string {
  if (!rawAuthor) return 'Websoul';
  const trimmed = rawAuthor.trim();
  if (/web\s*soul/i.test(trimmed) || /saad.*(websoul|websoul)/i.test(trimmed)) {
    return 'Websoul';
  }
  return trimmed.replace(/web\s*soul/gi, 'Websoul');
}

/** Convert a Firestore document snapshot to a BlogPost, normalizing timestamps. */
export function docToBlogPost(id: string, data: Record<string, unknown>): BlogPost {
  const toISO = (val: unknown): string => {
    if (!val) return new Date().toISOString();
    if (typeof (val as { toDate?: unknown }).toDate === 'function') return (val as { toDate: () => Date }).toDate().toISOString();
    if (typeof val === 'string') return val;
    return new Date().toISOString();
  };
  return {
    id,
    title: (data.title as string) || '',
    slug: (data.slug as string) || '',
    featuredImage: (data.featuredImage as string) || '',
    imageAlt: (data.imageAlt as string) || '',
    category: (data.category as string) || '',
    author: formatBlogAuthor(data.author as string),
    authorRole: data.authorRole ? String(data.authorRole).replace(/web\s*soul/gi, 'Websoul') : 'Engineering Team',
    authorImage: (data.authorImage as string) || undefined,
    publishDate: (data.publishDate as string) || '',
    excerpt: (data.excerpt as string) || '',
    content: ((data.content as string) || '').replace(/web\s*soul/gi, 'Websoul').replace(/websoul\.tech/gi, 'websoul.tech'),
    seoTitle: ((data.seoTitle as string) || '').replace(/web\s*soul/gi, 'Websoul'),
    seoDescription: ((data.seoDescription as string) || '').replace(/web\s*soul/gi, 'Websoul'),
    focusKeyword: (data.focusKeyword as string) || '',
    isPublished: (data.isPublished as boolean) ?? false,
    isFeatured: (data.isFeatured as boolean) ?? false,
    tags: (data.tags as string[]) || [],
    internalLinks: (data.internalLinks as BlogPost['internalLinks']) || [],
    readingTimeMinutes: (data.readingTimeMinutes as number) || 5,
    createdAt: toISO(data.createdAt),
    updatedAt: toISO(data.updatedAt),
  };
}

// ─── In-memory cache + event system ───────────────────────────────────────────
// We keep a local cache so components can read synchronously after the first load.
let _cache: BlogPost[] | null = null;
/** True when this page load came with posts embedded by the prerenderer. */
let seededFromPage = false;
export const isSeededFromPage = () => seededFromPage;

/** Prerendered pages embed the blog list they were built with; reuse it for an instant first render. */
if (typeof document !== 'undefined') {
  const embedded = document.getElementById('__websoul_blogs');
  if (embedded?.textContent) {
    try {
      _cache = JSON.parse(embedded.textContent) as BlogPost[];
      seededFromPage = true;
    } catch {
      /* ignore malformed seed */
    }
  }
}

/** Used by the build-time prerenderer to render blog pages with real data. */
export function seedBlogCache(blogs: BlogPost[]) {
  _cache = blogs;
}

/** Featured first, then newest; shared by the home page section and the prerenderer. */
export function pickLatest(blogs: BlogPost[], limit = 3): BlogPost[] {
  const published = blogs.filter((b) => b.isPublished);
  return [...published.filter((b) => b.isFeatured), ...published.filter((b) => !b.isFeatured)].slice(0, limit);
}

function dispatchUpdate(blogs: BlogPost[]) {
  _cache = blogs.filter((b) => b.isPublished);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('websoul_blogs_updated', { detail: blogs }));
  }
}

// ─── Admin writes (server-side, session-checked) ──────────────────────────────
// All changes go through /api/blogs, which verifies the admin session cookie and
// writes with the Firebase Admin SDK. Firestore rules deny writes from browsers.
async function adminWrite(
  action: 'create' | 'update' | 'delete' | 'togglePublish' | 'toggleFeatured',
  payload: { id?: string; data?: unknown }
): Promise<{ ok: true; id?: string } | { ok: false; error: string }> {
  try {
    const res = await fetch('/api/blogs', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, ...payload }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      const error = res.status === 401 ? 'Your session has expired. Please sign in again.' : body?.error || `Request failed (${res.status}).`;
      console.error('Blog write failed:', error);
      return { ok: false, error };
    }
    return { ok: true, id: body?.id };
  } catch (e) {
    console.error('Blog write failed:', e);
    return { ok: false, error: 'Network error. Please try again.' };
  }
}

// ─── BlogStorageService ────────────────────────────────────────────────────────

const byNewest = (a: BlogPost, b: BlogPost) => String(b.publishDate).localeCompare(String(a.publishDate));

/** Session-checked admin read (drafts included) through /api/blogs. */
async function adminRead<T>(payload: { action: 'list' | 'get'; id?: string }): Promise<T | null> {
  try {
    const res = await fetch('/api/blogs', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export class BlogStorageService {
  /**
   * Published posts only, newest first. Firestore rules expose nothing else to browsers, so the
   * query must filter on isPublished (sorted here to avoid needing a composite index).
   * Seeds the initial article if nothing is published yet.
   */
  public static async getPublishedBlogs(): Promise<BlogPost[]> {
    try {
      const blogs = await fetchPublishedFromFirestore();

      if (blogs.length === 0) {
        const now = new Date().toISOString();
        const fallback = INITIAL_BLOGS.map((b) => ({ ...b, createdAt: now, updatedAt: now }) as BlogPost);
        _cache = fallback;
        return fallback;
      }

      _cache = blogs;
      return blogs;
    } catch (e) {
      console.error('Firestore getPublishedBlogs error:', e);
      return _cache ?? [];
    }
  }

  /**
   * Admin panel: every post including drafts, via the authenticated API. Falls back to the
   * published list if the API is unreachable (e.g. plain `vite dev` without the API routes).
   */
  public static async getAllBlogs(): Promise<BlogPost[]> {
    const data = await adminRead<{ blogs: Array<Record<string, unknown> & { id: string }> }>({ action: 'list' });
    if (!data) return BlogStorageService.getPublishedBlogs();
    return data.blogs.map(({ id, ...rest }) => docToBlogPost(id, rest)).sort(byNewest);
  }

  /** Get cached published blogs synchronously (for initial renders before the async load). */
  public static getCachedBlogs(): BlogPost[] {
    return _cache ?? [];
  }

  public static async getLatestPublishedBlogs(limit = 3): Promise<BlogPost[]> {
    return pickLatest(await BlogStorageService.getPublishedBlogs(), limit);
  }

  public static async getBlogBySlug(slug: string): Promise<BlogPost | undefined> {
    const normalized = slug.trim().toLowerCase();
    const published = await BlogStorageService.getPublishedBlogs();
    return published.find((b) => b.slug.toLowerCase() === normalized);
  }

  /** Admin panel: one post by id, drafts included. */
  public static async getBlogById(id: string): Promise<BlogPost | undefined> {
    const data = await adminRead<{ blog: Record<string, unknown> & { id: string } }>({ action: 'get', id });
    if (!data) return undefined;
    const { id: docId, ...rest } = data.blog;
    return docToBlogPost(docId, rest);
  }

  public static async isSlugUnique(slug: string, currentBlogId?: string): Promise<boolean> {
    const normalized = slug.trim().toLowerCase();
    const all = await BlogStorageService.getAllBlogs();
    const existing = all.find(
      (b) => b.slug.toLowerCase() === normalized && b.id !== currentBlogId
    );
    return !existing;
  }

  public static async saveBlog(
    data: BlogFormData,
    id?: string
  ): Promise<{ success: boolean; blog?: BlogPost; error?: string }> {
    const normalizedSlug = generateSlug(data.slug || data.title);
    if (!normalizedSlug) {
      return { success: false, error: 'URL Slug cannot be empty and must be valid.' };
    }

    const slugUnique = await BlogStorageService.isSlugUnique(normalizedSlug, id);
    if (!slugUnique) {
      return {
        success: false,
        error: `The URL Slug "${normalizedSlug}" is already in use by another blog article. Please enter a unique slug.`
      };
    }

    const result = await adminWrite(id ? 'update' : 'create', { id, data: { ...data, slug: normalizedSlug } });
    if (!result.ok) return { success: false, error: result.error };
    const all = await BlogStorageService.getAllBlogs();
    dispatchUpdate(all);
    return { success: true, blog: all.find((b) => b.id === (id || result.id)) };
  }

  public static async deleteBlog(id: string): Promise<boolean> {
    const result = await adminWrite('delete', { id });
    if (!result.ok) return false;
    dispatchUpdate(await BlogStorageService.getAllBlogs());
    return true;
  }

  public static async togglePublish(id: string): Promise<BlogPost | undefined> {
    const result = await adminWrite('togglePublish', { id });
    if (!result.ok) return undefined;
    const all = await BlogStorageService.getAllBlogs();
    dispatchUpdate(all);
    return all.find((b) => b.id === id);
  }

  public static async toggleFeatured(id: string): Promise<BlogPost | undefined> {
    const result = await adminWrite('toggleFeatured', { id });
    if (!result.ok) return undefined;
    const all = await BlogStorageService.getAllBlogs();
    dispatchUpdate(all);
    return all.find((b) => b.id === id);
  }

  public static async getStats(): Promise<BlogStats> {
    const blogs = await BlogStorageService.getAllBlogs();
    return {
      total: blogs.length,
      published: blogs.filter((b) => b.isPublished).length,
      drafts: blogs.filter((b) => !b.isPublished).length,
      featured: blogs.filter((b) => b.isFeatured).length,
    };
  }
}
