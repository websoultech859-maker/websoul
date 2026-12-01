// One description of a page's <head>, used twice:
//  - at build time, by scripts/prerender.mjs, to write real per-route HTML for crawlers and AI engines;
//  - in the browser, by applyHead(), when the SPA changes route.
import type { BlogPost } from '../types/blog';

export const SITE_URL = 'https://www.websoul.tech';
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const ORG_ID = `${SITE_URL}/#organization`;
const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

type JsonLd = Record<string, unknown>;

export interface HeadMeta {
  title: string;
  description: string;
  /** Absolute canonical URL. */
  canonical: string;
  noindex?: boolean;
  ogType?: 'website' | 'article';
  image?: string;
  imageAlt?: string;
  /** Route-specific structured data (site-wide Organization/WebSite schema lives in index.html). */
  jsonLd?: JsonLd[];
}

export function breadcrumbs(trail: Array<[name: string, url: string]>): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', `${SITE_URL}/`] as [string, string], ...trail].map(([name, item], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item,
    })),
  };
}

export function webPage(meta: Pick<HeadMeta, 'title' | 'description' | 'canonical'>, type = 'WebPage'): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${meta.canonical}#webpage`,
    url: meta.canonical,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': ORG_ID },
    inLanguage: 'en-US',
  };
}

const absolute = (url: string) => (url.startsWith('http') ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`);

export function blogMeta(blog: BlogPost): HeadMeta {
  const canonical = `${SITE_URL}/blog/${blog.slug}`;
  const title = blog.seoTitle || `${blog.title} | Websoul Blog`;
  const description = blog.seoDescription || blog.excerpt;
  const image = blog.featuredImage ? absolute(blog.featuredImage) : OG_IMAGE;
  return {
    title,
    description,
    canonical,
    ogType: 'article',
    image,
    imageAlt: blog.imageAlt || blog.title,
    noindex: !blog.isPublished,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${canonical}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        headline: blog.title,
        description,
        image: [image],
        datePublished: blog.publishDate || blog.createdAt,
        dateModified: blog.updatedAt || blog.publishDate,
        wordCount: blog.content ? blog.content.split(/\s+/).filter(Boolean).length : undefined,
        timeRequired: blog.readingTimeMinutes ? `PT${blog.readingTimeMinutes}M` : undefined,
        articleSection: blog.category || undefined,
        author: { '@type': 'Organization', '@id': ORG_ID, name: 'Websoul', url: `${SITE_URL}/about` },
        publisher: { '@id': ORG_ID },
        keywords: [blog.focusKeyword, blog.category, ...(blog.tags || [])].filter(Boolean).join(', '),
        inLanguage: 'en-US',
      },
      breadcrumbs([
        ['Blog', `${SITE_URL}/blog`],
        [blog.title, canonical],
      ]),
    ],
  };
}

// ─── Browser: update the live <head> on client-side navigation ────────────────
function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  document.querySelector(selector)?.setAttribute(attr, value);
}

export function applyHead(meta: HeadMeta) {
  if (typeof document === 'undefined') return;
  const image = meta.image || OG_IMAGE;
  document.title = meta.title;
  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('meta[name="robots"]', 'content', meta.noindex ? 'noindex, follow' : INDEX_ROBOTS);
  setMeta('link[rel="canonical"]', 'href', meta.canonical);
  setMeta('meta[property="og:type"]', 'content', meta.ogType || 'website');
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[property="og:url"]', 'content', meta.canonical);
  setMeta('meta[property="og:image"]', 'content', image);
  setMeta('meta[property="og:image:alt"]', 'content', meta.imageAlt || meta.title);
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);
  setMeta('meta[name="twitter:url"]', 'content', meta.canonical);
  setMeta('meta[name="twitter:image"]', 'content', image);

  document.querySelectorAll('script[data-route-jsonld]').forEach((el) => el.remove());
  for (const data of meta.jsonLd || []) {
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.setAttribute('data-route-jsonld', '');
    el.textContent = JSON.stringify(data);
    document.head.appendChild(el);
  }
}

// ─── Build time: rewrite the static index.html <head> for one route ───────────
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** JSON for an inline <script>: escape "<" so content can never close the tag. */
export const safeJson = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

export function renderHead(template: string, meta: HeadMeta): string {
  const image = meta.image || OG_IMAGE;
  // [pattern with prefix/suffix groups, new value]; a replacer function avoids "$" surprises.
  const swaps: Array<[RegExp, string]> = [
    [/(<title>)[\s\S]*?(<\/title>)/, esc(meta.title)],
    [/(<meta name="description"\s+content=")[^"]*(")/, esc(meta.description)],
    [/(<meta name="robots" content=")[^"]*(")/, meta.noindex ? 'noindex, follow' : INDEX_ROBOTS],
    [/(<link rel="canonical" href=")[^"]*(")/, esc(meta.canonical)],
    [/(<meta property="og:type" content=")[^"]*(")/, meta.ogType || 'website'],
    [/(<meta property="og:url" content=")[^"]*(")/, esc(meta.canonical)],
    [/(<meta property="og:title" content=")[^"]*(")/, esc(meta.title)],
    [/(<meta property="og:description"\s+content=")[^"]*(")/, esc(meta.description)],
    [/(<meta property="og:image" content=")[^"]*(")/, esc(image)],
    [/(<meta property="og:image:alt" content=")[^"]*(")/, esc(meta.imageAlt || meta.title)],
    [/(<meta name="twitter:url" content=")[^"]*(")/, esc(meta.canonical)],
    [/(<meta name="twitter:title" content=")[^"]*(")/, esc(meta.title)],
    [/(<meta name="twitter:description"\s+content=")[^"]*(")/, esc(meta.description)],
    [/(<meta name="twitter:image" content=")[^"]*(")/, esc(image)],
  ];
  let html = template;
  for (const [re, value] of swaps) {
    if (!re.test(html)) throw new Error(`renderHead: index.html is missing ${re}`);
    html = html.replace(re, (_m, pre: string, post: string) => pre + value + post);
  }
  const ld = (meta.jsonLd || [])
    .map((d) => `<script type="application/ld+json" data-route-jsonld>${safeJson(d)}</script>`)
    .join('\n  ');
  return html.replace('</head>', () => `  ${ld}\n</head>`);
}

export const NOT_FOUND_META: HeadMeta = {
  title: 'Page Not Found | Websoul',
  description: "The page you were looking for doesn't exist. Explore Websoul's web development and AI automation services, case studies and blog instead.",
  canonical: `${SITE_URL}/404`,
  noindex: true,
};
