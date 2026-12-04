// Build-time entry used only by scripts/prerender.mjs (never shipped to browsers).
import { renderToString } from 'react-dom/server';
import App from './App';
import { pageMeta, resolveRoute } from './routes';
import { PROJECTS } from './data/site';

export { pageMeta, resolveRoute, PROJECTS };
export { seedBlogCache, docToBlogPost, pickLatest, fetchPublishedFromFirestore } from './services/blogStorage';
export { renderHead, blogMeta, safeJson, NOT_FOUND_META } from './seo/head';
export { preloadAllPages, ROUTE_SOURCES } from './pageChunks';

export function render(path: string): string {
  return renderToString(<App ssrPath={path} />);
}
