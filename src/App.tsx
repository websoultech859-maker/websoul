import { useState, useEffect, useLayoutEffect, useRef, lazy, Suspense } from 'react';
import { AutomationsPage } from './pages/AutomationsPage';
// Case studies, legal pages and the blog ship as their own chunks (see src/pageChunks.ts).
import { AiHiringCaseStudyPage, PayloadPipePage, HospitalAiPage, PrivacyPolicyPage, TermsPage, DataDeletionPage, AccessibilityPage, BlogListPage, BlogDetailPage, preloadRoute } from './pageChunks';
import { trackPageView } from './lib/analytics';
import { withViewTransition, endInitialLoad } from './motion';
import { pathFor } from './lib/links';
import { applyHead } from './seo/head';
import { type Page } from './data/site';
import { pageMeta, resolveRoute, ADMIN_PAGES, type Route } from './routes';
import { Nav } from './components/layout/Nav';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LogoIntro } from './components/layout/LogoIntro';
import { NotFoundPage } from './pages/NotFoundPage';
// Admin panel is split into its own chunk; public visitors never download it.
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout').then((m) => ({ default: m.AdminLayout })));
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })));
const AdminDashboardOverview = lazy(() => import('./pages/admin/AdminDashboardOverview').then((m) => ({ default: m.AdminDashboardOverview })));
const AdminBlogList = lazy(() => import('./pages/admin/AdminBlogList').then((m) => ({ default: m.AdminBlogList })));
const AdminAutopilot = lazy(() => import('./pages/admin/AdminAutopilot').then((m) => ({ default: m.AdminAutopilot })));
const AdminBlogForm = lazy(() => import('./pages/admin/AdminBlogForm').then((m) => ({ default: m.AdminBlogForm })));

function getInitialRoute(ssrPath?: string): Route {
  if (ssrPath !== undefined) return resolveRoute(ssrPath);
  if (typeof window === 'undefined') return { page: 'home', projectId: 1 };
  return resolveRoute(window.location.pathname, window.location.hash);
}

/** Logo intro: first page view of a browser-tab session only; never for reduced motion or prerendering. */
function shouldShowIntro(ssrPath?: string): boolean {
  if (ssrPath !== undefined || typeof window === 'undefined') return false;
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (sessionStorage.getItem('websoul_intro_seen')) return false;
    sessionStorage.setItem('websoul_intro_seen', '1');
  } catch {
    return false;
  }
  return true;
}

function AdminFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#09101E]" role="status" aria-live="polite">
      <span className="text-sm text-slate-500 dark:text-slate-400">Loading admin…</span>
    </div>
  );
}

export default function App({ ssrPath }: { ssrPath?: string } = {}) {
  const [showIntro, setShowIntro] = useState(() => shouldShowIntro(ssrPath));
  const [initialRoute] = useState(() => getInitialRoute(ssrPath));
  const [currentPage, setCurrentPage] = useState<Page>(initialRoute.page);
  const [projectId, setProjectId] = useState<number>(initialRoute.projectId);
  const [currentBlogSlug, setCurrentBlogSlug] = useState<string>(initialRoute.blogSlug || '');
  const [editBlogId, setEditBlogId] = useState<string>(initialRoute.editBlogId || '');
  // The inline script in index.html already applied the theme class before first paint; read it back.
  const [darkMode, setDarkMode] = useState<boolean>(
    () => typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  );

  const isAdminRoute = ADMIN_PAGES.includes(currentPage);

  // Enable scroll reveals only once the live app has committed. Child layout effects (Reveal)
  // run first and mark on-screen content as revealed, so nothing visible is ever hidden, and
  // without JS the prerendered HTML simply stays fully visible.
  useLayoutEffect(() => {
    document.documentElement.classList.add('js');
  }, []);

  // Per-route <head> (title, description, canonical, Open Graph, JSON-LD). The same pageMeta()
  // output is baked into the prerendered HTML at build time, so crawlers see it without JS.
  useEffect(() => {
    if (currentPage === 'blog-detail') return; // BlogDetailPage owns its head once the post loads
    const meta = pageMeta(currentPage, projectId);
    applyHead(meta);
    trackPageView(meta.canonical, meta.title);
  }, [currentPage, projectId]);

  // Dual Pathname & Hash Location Sync for deep-linking & crawler parsing
  useEffect(() => {
    const handleLocationSync = () => {
      const route = resolveRoute(window.location.pathname, window.location.hash);
      endInitialLoad();
      void preloadRoute(route.page).then(() => withViewTransition(() => {
        if (route.blogSlug !== undefined) setCurrentBlogSlug(route.blogSlug);
        if (route.editBlogId !== undefined) setEditBlogId(route.editBlogId);
        if (route.page === 'project') setProjectId(route.projectId);
        setCurrentPage(route.page);
      }));
    };

    window.addEventListener('popstate', handleLocationSync);
    window.addEventListener('hashchange', handleLocationSync);
    return () => {
      window.removeEventListener('popstate', handleLocationSync);
      window.removeEventListener('hashchange', handleLocationSync);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('websoul_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('websoul_theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const navigate = (page: Page, param?: number | string) => {
    const targetPath = pathFor(page, param);
    endInitialLoad();
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page, param }, '', targetPath);
    }
    // Wait for the page's chunk (normally already prefetched on hover) so the cross-fade lands on
    // the finished page, never on a loading state.
    void preloadRoute(page).then(() => withViewTransition(() => {
      if (page === 'blog-detail' && param) setCurrentBlogSlug(String(param));
      if (page === 'admin-blog-edit' && param) setEditBlogId(String(param));
      if (page === 'project' && param !== undefined) setProjectId(Number(param));
      setCurrentPage(page);
      // Jump (not smooth-scroll) to the top while the old page is still on screen as a snapshot,
      // so the new page fades in already at the top instead of scrolling up through itself.
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }));
    // Move keyboard/screen-reader focus to the new page content.
    requestAnimationFrame(() => document.getElementById('main-content')?.focus({ preventScroll: true }));
  };

  // Internal <a href="/..."> links anywhere (nav, footer, cards, blog articles) route client-side;
  // modified clicks (Ctrl/Cmd/Shift/middle) and target=_blank keep native browser behaviour.
  const navigateRef = useRef(navigate);
  navigateRef.current = navigate;
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname.startsWith('/api/') || /\.[a-z0-9]+$/i.test(url.pathname)) return;
      if (url.pathname === window.location.pathname && url.hash) return; // in-page anchor
      e.preventDefault();
      const route = resolveRoute(url.pathname);
      navigateRef.current(route.page, route.blogSlug ?? route.editBlogId ?? route.projectId);
    };
    // Prefetch a page's chunk the moment the pointer (or keyboard focus) reaches its link.
    const onIntent = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="/"]') as HTMLAnchorElement | null;
      if (a) void preloadRoute(resolveRoute(new URL(a.href).pathname).page);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('pointerover', onIntent, { passive: true });
    document.addEventListener('focusin', onIntent);
    document.addEventListener('touchstart', onIntent, { passive: true });
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('pointerover', onIntent);
      document.removeEventListener('focusin', onIntent);
      document.removeEventListener('touchstart', onIntent);
    };
  }, []);

  // 1. Render Admin Protected Routes
  if (isAdminRoute) {
    if (currentPage === 'admin-login') {
      return (
        <Suspense fallback={<AdminFallback />}>
          <div className="admin-theme min-h-screen bg-slate-50 dark:bg-[#09101E] text-[#334155] dark:text-slate-300">
            <AdminLoginPage onNavigate={(p, param) => navigate(p as Page, param)} />
          </div>
        </Suspense>
      );
    }

    return (
      <Suspense fallback={<AdminFallback />}>
        <AdminLayout
          activeTab={
            currentPage === 'admin'
              ? 'overview'
              : currentPage === 'admin-blogs'
                ? 'blogs'
                : currentPage === 'admin-blog-new'
                  ? 'new'
                  : currentPage === 'admin-autopilot'
                    ? 'autopilot'
                    : 'edit'
          }
          onNavigate={(p, param) => navigate(p as Page, param)}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          title={
            currentPage === 'admin'
              ? 'Dashboard Overview'
              : currentPage === 'admin-blogs'
                ? 'Blog Management'
                : currentPage === 'admin-blog-new'
                  ? 'Create New Blog'
                  : currentPage === 'admin-autopilot'
                    ? 'Blog Autopilot'
                    : 'Edit Blog Article'
          }
          subtitle={
            currentPage === 'admin'
              ? 'Real-time metrics, quick publishing tools, and recent activity'
              : currentPage === 'admin-blogs'
                ? 'Search, filter, edit, or delete articles'
                : currentPage === 'admin-blog-new'
                  ? 'Compose a high-ranking technical article with SEO optimization'
                  : currentPage === 'admin-autopilot'
                    ? 'Review AI-written drafts. Nothing goes live until you approve it.'
                    : 'Update content, tags, or SEO metadata'
          }
        >
          {currentPage === 'admin' && (
            <AdminDashboardOverview onNavigate={(p, param) => navigate(p as Page, param)} />
          )}
          {currentPage === 'admin-blogs' && (
            <AdminBlogList onNavigate={(p, param) => navigate(p as Page, param)} />
          )}
          {currentPage === 'admin-blog-new' && (
            <AdminBlogForm onNavigate={(p, param) => navigate(p as Page, param)} />
          )}
          {currentPage === 'admin-autopilot' && (
            <AdminAutopilot onNavigate={(p, param) => navigate(p as Page, param)} />
          )}
          {currentPage === 'admin-blog-edit' && (
            <AdminBlogForm blogId={editBlogId} onNavigate={(p, param) => navigate(p as Page, param)} />
          )}
        </AdminLayout>
      </Suspense>
    );
  }

  // 2. Render Public Website Routes (Preserving all existing layout, Header, and Footer)
  return (
    <div className="min-h-screen bg-white dark:bg-[#0F172A] text-[#334155] dark:text-slate-300 flex flex-col justify-between selection:bg-[#0B192C] selection:text-white dark:selection:bg-blue-500/40 transition-colors duration-300">
      {showIntro && <LogoIntro onComplete={() => setShowIntro(false)} darkMode={darkMode} />}
      <div className="scroll-progress" aria-hidden="true" />

      <div>
        <Nav
          currentPage={currentPage}
          navigate={(p, id) => navigate(p, id)}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />

        <main id="main-content" tabIndex={-1}>
          <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
            {currentPage === 'home' && <HomePage navigate={(p, id) => navigate(p, id)} />}
            {currentPage === 'work' && <WorkPage navigate={(p, id) => navigate(p, id)} />}
            {currentPage === 'project' && <ProjectDetailPage projectId={projectId} navigate={(p, id) => navigate(p, id)} />}
            {currentPage === 'services' && <ServicesPage navigate={(p, id) => navigate(p, id)} />}
            {currentPage === 'automations' && <AutomationsPage />}
            {currentPage === 'ai-hiring-agent' && (
              <AiHiringCaseStudyPage navigate={(p, id) => navigate(p, id)} />
            )}
            {currentPage === 'payloadpipe' && <PayloadPipePage navigate={(p, id) => navigate(p, id)} />}
            {currentPage === 'hospital-ai' && <HospitalAiPage navigate={(p, id) => navigate(p, id)} />}
            {currentPage === 'about' && <AboutPage navigate={(p, id) => navigate(p, id)} />}
            {currentPage === 'contact' && <ContactPage />}
            {currentPage === 'blog' && <BlogListPage onNavigate={(p, param) => navigate(p as Page, param)} />}
            {currentPage === 'blog-detail' && (
              <BlogDetailPage slug={currentBlogSlug} onNavigate={(p, param) => navigate(p as Page, param)} />
            )}
            {currentPage === 'privacy' && <PrivacyPolicyPage navigate={(p) => navigate(p)} />}
            {currentPage === 'terms' && <TermsPage navigate={(p) => navigate(p)} />}
            {currentPage === 'data-deletion' && <DataDeletionPage navigate={(p) => navigate(p)} />}
            {currentPage === 'accessibility' && <AccessibilityPage navigate={(p) => navigate(p)} />}
            {currentPage === '404' && <NotFoundPage navigate={(p) => navigate(p)} />}
          </Suspense>
        </main>
      </div>

      <Footer navigate={(p, id) => navigate(p, id)} darkMode={darkMode} />
    </div>
  );
}
