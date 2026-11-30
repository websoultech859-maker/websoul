// Pages that ship as their own chunks (the home page and core pages stay in the main bundle).
import { lazyPage } from './lib/lazyPage';
import type { Page } from './data/site';

export const AiHiringCaseStudyPage = lazyPage(() => import('./components/AiHiringCaseStudyPage').then((m) => m.AiHiringCaseStudyPage));
export const PayloadPipePage = lazyPage(() => import('./components/PayloadPipePage').then((m) => m.PayloadPipePage));
export const HospitalAiPage = lazyPage(() => import('./components/HospitalAiPage').then((m) => m.HospitalAiPage));

const legal = () => import('./components/LegalPages');
export const PrivacyPolicyPage = lazyPage(() => legal().then((m) => m.PrivacyPolicyPage));
export const TermsPage = lazyPage(() => legal().then((m) => m.TermsPage));
export const DataDeletionPage = lazyPage(() => legal().then((m) => m.DataDeletionPage));
export const AccessibilityPage = lazyPage(() => legal().then((m) => m.AccessibilityPage));

export const BlogListPage = lazyPage(() => import('./components/blog/BlogListPage').then((m) => m.BlogListPage));
export const BlogDetailPage = lazyPage(() => import('./components/blog/BlogDetailPage').then((m) => m.BlogDetailPage));

const ROUTE_PAGES: Partial<Record<Page, { preload: () => Promise<void> }>> = {
  'ai-hiring-agent': AiHiringCaseStudyPage,
  payloadpipe: PayloadPipePage,
  'hospital-ai': HospitalAiPage,
  privacy: PrivacyPolicyPage,
  terms: TermsPage,
  'data-deletion': DataDeletionPage,
  accessibility: AccessibilityPage,
  blog: BlogListPage,
  'blog-detail': BlogDetailPage,
};

/** Load the chunk a route needs (no-op for pages in the main bundle). Safe to call repeatedly. */
export function preloadRoute(page: Page): Promise<void> {
  return ROUTE_PAGES[page]?.preload().catch(() => undefined) ?? Promise.resolve();
}

/** Build time: every split page loaded so renderToString can render it synchronously. */
export function preloadAllPages(): Promise<void> {
  return Promise.all(Object.values(ROUTE_PAGES).map((p) => p!.preload())).then(() => undefined);
}

/** Source files per route, used by the prerenderer to emit <link rel="modulepreload">. */
export const ROUTE_SOURCES: Partial<Record<Page, string>> = {
  'ai-hiring-agent': 'src/components/AiHiringCaseStudyPage.tsx',
  payloadpipe: 'src/components/PayloadPipePage.tsx',
  'hospital-ai': 'src/components/HospitalAiPage.tsx',
  privacy: 'src/components/LegalPages.tsx',
  terms: 'src/components/LegalPages.tsx',
  'data-deletion': 'src/components/LegalPages.tsx',
  accessibility: 'src/components/LegalPages.tsx',
  blog: 'src/components/blog/BlogListPage.tsx',
  'blog-detail': 'src/components/blog/BlogDetailPage.tsx',
};
