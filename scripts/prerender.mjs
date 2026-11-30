// Prerender every public route to static HTML after `vite build`.
//
// Why: the site is a client-rendered SPA, so crawlers that don't run JavaScript (most AI
// engines, link previews, and Google's first pass) saw one empty shell for every URL.
// This writes real HTML per route with its own <title>, meta, canonical and JSON-LD.
//
// Output (served by Vercel with "cleanUrls"):
//   dist/index.html            → /
//   dist/services.html         → /services
//   dist/automations/x.html    → /automations/x
//   dist/blog/<slug>.html      → /blog/<slug>   (published posts at build time)
//   dist/404.html              → any unknown URL, with a real 404 status
//   dist/app-shell.html        → empty SPA shell for /admin/* and posts published after the build
//   dist/sitemap.xml           → regenerated from the same route list
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');
const SITE = 'https://www.websoul.tech';
const FIRESTORE_PROJECT = 'websoul-d4cd8';

const ssr = await import(pathToFileURL(ssrEntry).href);
// Split pages must be loaded before renderToString can render them synchronously.
await ssr.preloadAllPages();

// Vite manifest → the JS chunks each split page needs, preloaded in that page's HTML.
const manifestPath = path.join(dist, '.vite', 'manifest.json');
const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
function chunkFiles(src, seen = new Set()) {
  const entry = manifest[src];
  if (!entry || seen.has(src)) return [];
  seen.add(src);
  // Chunks the entry already loads are in the HTML; only collect this page's own files.
  if (entry.isEntry) return [];
  return [entry.file, ...(entry.imports || []).flatMap((i) => chunkFiles(i, seen))];
}
function modulePreloads(pageName) {
  const src = ssr.ROUTE_SOURCES[pageName];
  if (!src) return '';
  return [...new Set(chunkFiles(src))].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`).join('\n  ');
}
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('prerender: #root placeholder not found in dist/index.html');

// ─── Blog posts (public Firestore REST read; rules allow reads on /blogs) ──────
function decode(value) {
  if (!value || typeof value !== 'object') return undefined;
  if ('stringValue' in value) return value.stringValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return value.doubleValue;
  if ('timestampValue' in value) return value.timestampValue;
  if ('nullValue' in value) return null;
  if ('arrayValue' in value) return (value.arrayValue.values || []).map(decode);
  if ('mapValue' in value) return Object.fromEntries(Object.entries(value.mapValue.fields || {}).map(([k, v]) => [k, decode(v)]));
  return undefined;
}

async function fetchBlogs() {
  // Firestore rules only allow reading published posts, so the query must filter on isPublished
  // (an unfiltered collection list is denied). Sorting happens below to avoid a composite index.
  const url = `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT}/databases/(default)/documents:runQuery`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'blogs' }],
        where: { fieldFilter: { field: { fieldPath: 'isPublished' }, op: 'EQUAL', value: { booleanValue: true } } },
      },
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Firestore REST ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const rows = await res.json();
  return rows
    .filter((r) => r.document)
    .map(({ document: d }) => ssr.docToBlogPost(d.name.split('/').pop(), Object.fromEntries(Object.entries(d.fields || {}).map(([k, v]) => [k, decode(v)]))))
    .sort((a, b) => String(b.publishDate).localeCompare(String(a.publishDate)));
}

let blogs = [];
try {
  blogs = await fetchBlogs();
  console.log(`[prerender] fetched ${blogs.length} blog posts`);
} catch (e) {
  // Never fail a deploy because Firestore is unreachable: blog pages fall back to the SPA shell.
  console.warn(`[prerender] could not fetch blog posts (${e.message}); blog articles will render client-side`);
}
const published = blogs.filter((b) => b.isPublished && b.slug);
ssr.seedBlogCache(published);

// Strip article bodies from embedded seeds except where the full post is needed.
const summary = (b) => ({ ...b, content: '' });

// ─── Routes ──────────────────────────────────────────────────────────────────
const staticRoutes = [
  ['/', 1.0, 'weekly'],
  ['/services', 0.9, 'monthly'],
  ['/automations', 0.9, 'monthly'],
  ['/automations/payloadpipe', 0.9, 'monthly'],
  ['/automations/hospital-ai', 0.9, 'monthly'],
  ['/automations/ai-hiring-agent', 0.8, 'monthly'],
  ['/work', 0.8, 'monthly'],
  ['/about', 0.7, 'monthly'],
  ['/contact', 0.7, 'yearly'],
  ['/blog', 0.8, 'weekly'],
  ['/privacy', 0.3, 'yearly'],
  ['/terms', 0.3, 'yearly'],
  ['/data-deletion', 0.3, 'yearly'],
  ['/accessibility', 0.3, 'yearly'],
];
const routes = [
  ...staticRoutes.map(([p, priority, changefreq]) => ({ path: p, priority, changefreq })),
  ...ssr.PROJECTS.map((p) => ({ path: `/project/${p.id}`, priority: 0.6, changefreq: 'yearly' })),
  ...published.map((b) => ({ path: `/blog/${b.slug}`, priority: 0.7, changefreq: 'monthly', blog: b })),
];

function outFile(routePath) {
  if (routePath === '/') return path.join(dist, 'index.html');
  return path.join(dist, `${routePath.slice(1)}.html`);
}

function page(routePath, meta, blogSeed) {
  let html = ssr.renderHead(template, meta);
  const preloads = modulePreloads(ssr.resolveRoute(routePath).page);
  if (preloads) html = html.replace('</head>', () => `  ${preloads}
</head>`);
  const body = ssr.render(routePath);
  const seed = blogSeed ? `<script id="__websoul_blogs" type="application/json">${ssr.safeJson(blogSeed)}</script>\n  ` : '';
  html = html.replace('<div id="root"></div>', () => `${seed}<div id="root">${body}</div>`);
  return html;
}

// The untouched SPA shell must be written before index.html is overwritten.
await fs.writeFile(path.join(dist, 'app-shell.html'), template.replace(
  /<meta name="robots" content="[^"]*"/,
  '<meta name="robots" content="noindex, follow"'
));

const today = new Date().toISOString().slice(0, 10);
const sitemapEntries = [];
for (const route of routes) {
  const resolved = ssr.resolveRoute(route.path);
  if (resolved.page === '404') throw new Error(`prerender: ${route.path} resolves to 404`);
  let meta;
  let seed;
  if (route.blog) {
    meta = ssr.blogMeta(route.blog);
    seed = published.map((b) => (b.id === route.blog.id ? b : summary(b)));
  } else {
    meta = ssr.pageMeta(resolved.page, resolved.projectId);
    if (route.path === '/' || route.path === '/blog') seed = published.map(summary);
  }
  const file = outFile(route.path);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, page(route.path, meta, seed));
  const lastmod = route.blog ? String(route.blog.updatedAt || route.blog.publishDate).slice(0, 10) : today;
  sitemapEntries.push(`  <url>\n    <loc>${SITE}${route.path === '/' ? '/' : route.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority.toFixed(1)}</priority>\n  </url>`);
}

await fs.writeFile(path.join(dist, '404.html'), page('/404', ssr.NOT_FOUND_META));
await fs.writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join('\n')}\n</urlset>\n`
);
await fs.rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
await fs.rm(path.join(dist, '.vite'), { recursive: true, force: true }); // build metadata, not for the public
console.log(`[prerender] wrote ${routes.length} pages + 404.html + app-shell.html + sitemap.xml`);
