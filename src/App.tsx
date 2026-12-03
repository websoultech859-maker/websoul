import React, { useState, useEffect, useLayoutEffect, useRef, lazy, Suspense } from 'react';
import { LatestBlogsSection } from './components/blog/LatestBlogsSection';
// Admin panel is split into its own chunk; public visitors never download it.
const AdminLayout = lazy(() => import('./components/admin/AdminLayout').then((m) => ({ default: m.AdminLayout })));
const AdminLoginPage = lazy(() => import('./components/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })));
const AdminDashboardOverview = lazy(() => import('./components/admin/AdminDashboardOverview').then((m) => ({ default: m.AdminDashboardOverview })));
const AdminBlogList = lazy(() => import('./components/admin/AdminBlogList').then((m) => ({ default: m.AdminBlogList })));
const AdminAutopilot = lazy(() => import('./components/admin/AdminAutopilot').then((m) => ({ default: m.AdminAutopilot })));
const AdminBlogForm = lazy(() => import('./components/admin/AdminBlogForm').then((m) => ({ default: m.AdminBlogForm })));
import { AutomationsPage } from './components/AutomationsPage';
// Case studies, legal pages and the blog are split into their own chunks (see src/pages.ts).
import {
  AiHiringCaseStudyPage,
  PayloadPipePage,
  HospitalAiPage,
  PrivacyPolicyPage,
  TermsPage,
  DataDeletionPage,
  AccessibilityPage,
  BlogListPage,
  BlogDetailPage,
  preloadRoute,
} from './pages';
import { trackPageView } from './lib/analytics';
import { Reveal, DrawLine, Magnetic, Marquee, withViewTransition, endInitialLoad } from './motion';
import { pathFor, linkClick } from './lib/links';
export { Reveal };
import { applyHead } from './seo/head';
import { ABOUT_HIGHLIGHTS, CODE_SNIPPETS, FAQS, FILTER_CATEGORIES, PROCESS_STEPS, PROJECTS, SERVICES, TECH_BRAND, TECH_STACK, type Page, type ServiceItem } from './data/site';
import { pageMeta, resolveRoute, ADMIN_PAGES, type Route } from './routes';

// 3. SCROLL REVEAL SYSTEM
// ==========================================
// Scroll reveal, count-up, magnetic and marquee primitives live in src/motion.

// ==========================================
// 4. REUSABLE BUTTON & TOGGLE COMPONENTS
// ==========================================
export function ThemeToggle({
  darkMode,
  toggleDarkMode,
  className = '',
}: {
  darkMode: boolean;
  toggleDarkMode: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={toggleDarkMode}
      type="button"
      className={`p-2.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-center ${darkMode
        ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700 hover:border-slate-600 shadow-sm'
        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-xs'
        } ${className}`}
      aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {darkMode ? (
        <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ) : (
        <svg className="w-5 h-5 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )}
    </button>
  );
}

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  /** When set, renders a real link (crawlable, Ctrl/Cmd-click opens a new tab). */
  href?: string;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
};

function ActionButton({ children, onClick, href, className = '', type = 'button', base }: ButtonProps & { base: string }) {
  // <button> shrink-wraps as flex; an <a> would stretch, so links get w-fit unless told otherwise.
  const width = href && !/(^|\s)w-full(\s|$)/.test(className) ? 'w-fit' : '';
  const cls = `${base} ${width} flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-sm cursor-pointer transition-[background-color,border-color,box-shadow,transform,color] duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${className}`;
  const style = { fontFamily: "'Space Grotesk', sans-serif" };
  if (href) {
    return (
      <a href={href} onClick={onClick ? linkClick(onClick) : undefined} className={cls} style={style}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls} style={style}>
      {children}
    </button>
  );
}

export function ButtonPrimary(props: ButtonProps) {
  return (
    <ActionButton
      {...props}
      base="text-white bg-[#0B192C] dark:bg-blue-600 hover:bg-[#1E3A8A] dark:hover:bg-blue-500 shadow-sm hover:shadow-md"
    />
  );
}

export function ButtonSecondary(props: ButtonProps) {
  return (
    <ActionButton
      {...props}
      base="text-[#0B192C] dark:text-slate-100 bg-white dark:bg-slate-800 border border-[#0B192C]/20 dark:border-slate-700 hover:border-[#0B192C] dark:hover:border-slate-500 hover:bg-[#0B192C]/5 dark:hover:bg-slate-700/80"
    />
  );
}

// Service Icons SVG Helper
function ServiceIcon({ type }: { type: ServiceItem['icon'] }) {
  if (type === 'brain') {
    return (
      <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.5 2a2.5 2.5 0 0 1 2.45 2H14a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3h-1v2h1a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3h-2.05A2.5 2.5 0 0 1 7 20.5v-.09A3 3 0 0 1 5 18V6a3 3 0 0 1 2-2.83V3a1 1 0 0 1 1-1z" />
        <path d="M9.5 2a2.5 2.5 0 0 0-2.45 2H5a3 3 0 0 0-3 3v1a3 3 0 0 0 3 3h1v2H5a3 3 0 0 0-3 3v1a3 3 0 0 0 3 3h2.05A2.5 2.5 0 0 0 10 20.5" />
        <line x1="12" y1="8" x2="12" y2="10" />
        <line x1="12" y1="14" x2="12" y2="16" />
        <path d="M8 12h8" />
      </svg>
    );
  }
  if (type === 'bot') {
    return (
      <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" fill="currentColor" fillOpacity="0.08" />
        <path d="M12 11V6" />
        <circle cx="12" cy="4" r="2" />
        <line x1="8" y1="16" x2="8" y2="16" strokeWidth="3" strokeLinecap="round" />
        <line x1="16" y1="16" x2="16" y2="16" strokeWidth="3" strokeLinecap="round" />
        <path d="M7 19h10" />
      </svg>
    );
  }
  if (type === 'monitor') {
    return (
      <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <path d="M7 8l3 3-3 3" />
        <line x1="13" y1="14" x2="17" y2="14" />
      </svg>
    );
  }
  if (type === 'document') {
    return (
      <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <circle cx="12" cy="15" r="3" />
        <line x1="12" y1="13.5" x2="12" y2="16.5" />
        <line x1="10.5" y1="15" x2="13.5" y2="15" />
      </svg>
    );
  }
  if (type === 'grid') {
    return (
      <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" fill="currentColor" fillOpacity="0.1" />
        <rect x="14" y="3" width="7" height="7" rx="1" fill="currentColor" fillOpacity="0.1" />
        <rect x="14" y="14" width="7" height="7" rx="1" fill="currentColor" fillOpacity="0.1" />
        <rect x="3" y="14" width="7" height="7" rx="1" fill="currentColor" fillOpacity="0.1" />
      </svg>
    );
  }
  if (type === 'radial') {
    return (
      <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.5 2v6h-6" />
      <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
    </svg>
  );
}


// ==========================================
// LOGO COMPONENTS WITH WEBSOUL TECH BRANDING
// ==========================================
// Both theme variants are rendered and toggled with CSS, so the right logo shows on the very
// first paint (including prerendered HTML) without waiting for React to read the theme.
const LOGOS = {
  header: {
    light: { src: '/websoul_logo/header-light.webp', w: 480, h: 96 },
    dark: { src: '/websoul_logo/header-dark.webp', w: 480, h: 100 },
  },
  footer: {
    light: { src: '/websoul_logo/footer-light.webp', w: 284, h: 207 },
    dark: { src: '/websoul_logo/footer-dark.webp', w: 360, h: 258 },
  },
} as const;

function ThemedLogo({ kind, className, eager }: { kind: keyof typeof LOGOS; className: string; eager?: boolean }) {
  const { light, dark } = LOGOS[kind];
  const common = { alt: 'Websoul', decoding: 'async' as const, loading: eager ? ('eager' as const) : ('lazy' as const) };
  return (
    <div className="flex items-center shrink-0">
      <img {...common} src={light.src} width={light.w} height={light.h} className={`${className} w-auto object-contain dark:hidden`} />
      <img {...common} src={dark.src} width={dark.w} height={dark.h} className={`${className} w-auto object-contain hidden dark:block`} />
    </div>
  );
}

export function HeaderLogo(_: { darkMode?: boolean }) {
  return <ThemedLogo kind="header" eager className="h-6 sm:h-7 md:h-8 max-w-[170px] sm:max-w-[200px]" />;
}

export function MobileHeaderLogo(_: { darkMode?: boolean }) {
  return <ThemedLogo kind="header" eager className="h-7 max-w-[180px]" />;
}

export function FooterLogo(_: { darkMode?: boolean }) {
  return <ThemedLogo kind="footer" className="h-9 sm:h-10 md:h-12 max-w-[220px] sm:max-w-[260px]" />;
}

export function IntroLogo(_: { darkMode?: boolean }) {
  return <ThemedLogo kind="header" eager className="h-12 sm:h-16 md:h-20 max-w-[420px]" />;
}

// ==========================================
// 5. NAVIGATION COMPONENT
// ==========================================
export function Nav({
  currentPage,
  navigate,
  darkMode,
  toggleDarkMode,
}: {
  currentPage: Page;
  navigate: (page: Page, id?: number) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement | null>(null);
  // Hover intent: a short grace period so a slightly diagonal exit doesn't snap the menu shut.
  const closeTimer = useRef<number | undefined>(undefined);
  const openServices = () => {
    window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServicesSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 120);
  };
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Pricing removed — nav links updated
  const navLinks: { page: Page; label: string }[] = [
    { page: 'work', label: 'Work' },
    { page: 'automations', label: 'Automations' },
    { page: 'about', label: 'About' },
    { page: 'blog', label: 'Blog' },
    { page: 'contact', label: 'Contact' },
  ];

  const navLinkClass = (isActive: boolean) => `text-xs lg:text-sm transition-colors cursor-pointer link-underline ${isActive ? 'text-[#0B192C] dark:text-white font-semibold' : 'text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white'}`;

  const serviceDropdownItems = [
    { id: 'ai-automation', label: 'AI Automation', desc: 'Intelligent workflow & process automation' },
    { id: 'ai-chatbots', label: 'AI Chatbots & Agentic AI', desc: 'Custom LLM agents and autonomous bots' },
    { id: 'web-design', label: 'Website Design & Dev', desc: 'Custom digital experiences built from scratch' },
    { id: 'ecommerce', label: 'E-commerce Solutions', desc: 'High-converting headless stores' },
    { id: 'webapp', label: 'Web Apps & Digital Products', desc: 'Scalable full-stack SaaS and business tools' },
    { id: 'maintenance', label: 'Maintenance & Support', desc: 'Security patches & priority support' },
  ];


  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 h-16 nav-blur transition-all duration-300 flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12"
        style={{
          backgroundColor: darkMode
            ? scrolled || mobileMenuOpen
              ? 'rgba(15, 23, 42, 0.96)'
              : 'rgba(15, 23, 42, 0.85)'
            : scrolled || mobileMenuOpen
              ? 'rgba(255, 255, 255, 0.96)'
              : 'rgba(255, 255, 255, 0.8)',
          borderBottom: darkMode
            ? scrolled || mobileMenuOpen
              ? '1px solid rgba(255, 255, 255, 0.1)'
              : '1px solid transparent'
            : scrolled || mobileMenuOpen
              ? '1px solid rgba(15, 23, 42, 0.08)'
              : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl w-full mx-auto flex items-center">
          {/* Header Logo */}
          <a
            href={pathFor('home')}
            onClick={linkClick(() => {
              setMobileMenuOpen(false);
              navigate('home');
            })}
            className="flex items-center gap-3 cursor-pointer group text-left shrink-0"
            aria-label="Websoul Tech Home"
          >
            <div className="h-8 sm:h-9 px-2.5 sm:px-3 py-1 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 rounded-xl flex items-center shadow-sm border border-slate-200 dark:border-slate-700 transition-all duration-200 group-hover:scale-105 group-hover:shadow-[0_4px_20px_rgba(11,25,44,0.1)]">
              <HeaderLogo darkMode={darkMode} />
            </div>
          </a>

          {/* Desktop Links — centered between logo and CTA */}
          <nav className="hidden md:flex flex-1 items-center justify-center gap-3 lg:gap-5 xl:gap-6">
            {/* Work */}
            {navLinks.slice(0, 1).map((link) => {
              const isActive = currentPage === link.page;
              return (
                <a
                  href={pathFor(link.page)}
                  key={link.page}
                  onClick={linkClick(() => navigate(link.page))}
                  className={navLinkClass(isActive)}
                >
                  {link.label}
                </a>
              );
            })}

            {/* Services dropdown */}
            <div
              ref={servicesRef}
              className="relative flex items-center"
              onMouseEnter={openServices}
              onMouseLeave={closeServicesSoon}
              onFocus={openServices}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setServicesOpen(false);
              }}
            >
              <a
                href={pathFor('services')}
                onClick={linkClick(() => navigate('services'))}
                className={navLinkClass(currentPage === 'services')}
              >
                Services
              </a>

              {/* Dropdown — the outer layer is a transparent hover "bridge" (pt-3) so moving the
                  pointer from "Services" down to the panel never leaves the hover area. */}
              <div
                data-open={servicesOpen ? '' : undefined}
                className={`svc-menu absolute top-full left-0 pt-3 z-50 ${servicesOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
              >
              <div
                className={`svc-panel w-72 rounded-2xl shadow-xl border ${
                  darkMode
                    ? 'bg-slate-900 border-slate-700/80'
                    : 'bg-white border-slate-200'
                }`}
                style={{ backdropFilter: 'blur(12px)' }}
              >
                <div className="p-2">
                  {serviceDropdownItems.map((item, i) => (
                    <a
                      href={pathFor('services')}
                      key={item.id}
                      style={{ '--i': i } as React.CSSProperties}
                      onClick={linkClick(() => { navigate('services'); setServicesOpen(false); })}
                      className={`svc-item w-full text-left px-3 py-2.5 rounded-xl group flex items-start gap-3 ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-50'
                        }`}
                    >
                      <span className={`svc-dot w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${darkMode ? 'bg-blue-400' : 'bg-[#0B192C]'
                        }`} />
                      <div>
                        <div className={`text-xs font-semibold ${darkMode ? 'text-slate-100 group-hover:text-white' : 'text-[#0B192C] group-hover:text-[#1E3A8A]'
                          }`}>{item.label}</div>
                        <div className={`text-[10px] leading-snug mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'
                          }`}>{item.desc}</div>
                      </div>
                    </a>
                  ))}
                </div>

                <div className={`svc-foot px-4 py-2.5 border-t ${darkMode ? 'border-slate-700/60' : 'border-slate-100'
                  }`}>
                  <a
                    href={pathFor('services')}
                    onClick={linkClick(() => { navigate('services'); setServicesOpen(false); })}
                    className={`text-[11px] font-medium flex items-center gap-1.5 transition-colors ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-[#0B192C] hover:text-[#1E3A8A]'
                      }`}
                  >
                    View all services
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </div>
              </div>
            </div>

            {/* Remaining links (Automations, About, Blog, Contact) */}
            {navLinks.slice(1).map((link) => {
              const isActive = currentPage === link.page;
              return (
                <a
                  href={pathFor(link.page)}
                  key={link.page}
                  onClick={linkClick(() => navigate(link.page))}
                  className={navLinkClass(isActive)}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right-side cluster: Theme toggle + CTA (desktop) */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4 ml-auto pl-4 border-l border-slate-200 dark:border-slate-700/60">
            <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

            <a
              href="https://websoul.trafft.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-4 py-2 lg:px-5 lg:py-2.5 rounded-lg font-semibold text-xs lg:text-sm text-white bg-[#0B192C] dark:bg-blue-600 hover:bg-[#152a4a] dark:hover:bg-blue-500 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span>Book a Free Meeting</span>
              <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

          {/* Mobile: theme toggle + hamburger (right aligned) */}
          <div className="flex items-center gap-2 md:hidden ml-auto">
            <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#0B192C] dark:text-slate-200 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6 transition-transform duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg className="w-6 h-6 transition-transform duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-x-0 top-16 bottom-0 z-40 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md transition-all duration-300 ease-in-out md:hidden flex flex-col justify-between overflow-y-auto ${mobileMenuOpen
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-3 pointer-events-none'
          }`}
        style={{
          boxShadow: mobileMenuOpen ? '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' : 'none',
        }}
      >
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col justify-between h-full min-h-max">
          <div className="flex flex-col gap-2">
            {/* Work */}
            {navLinks.slice(0, 1).map((link) => {
              const isActive = currentPage === link.page;
              return (
                <a
                  href={pathFor(link.page)}
                  key={link.page}
                  onClick={linkClick(() => { setMobileMenuOpen(false); navigate(link.page); })}
                  className={`text-lg sm:text-xl font-medium text-left px-4 py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-between min-h-[48px] ${isActive ? 'bg-slate-100 dark:bg-slate-800/90 text-[#0B192C] dark:text-white font-semibold shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-[#0B192C] dark:hover:text-white'}`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#0B192C] dark:bg-sky-400" />}
                </a>
              );
            })}

            {/* Mobile Services accordion */}
            <div>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className={`w-full text-lg sm:text-xl font-medium text-left px-4 py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-between min-h-[48px] ${currentPage === 'services'
                  ? 'bg-slate-100 dark:bg-slate-800/90 text-[#0B192C] dark:text-white font-semibold shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-[#0B192C] dark:hover:text-white'
                  }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <span>Services</span>
                <svg
                  className={`w-5 h-5 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className={`overflow-hidden transition-all duration-300 ${mobileServicesOpen ? 'max-h-96 mt-1' : 'max-h-0'}`}>
                <div className="ml-4 flex flex-col gap-1 pb-1">
                  {serviceDropdownItems.map((item) => (
                    <a
                      href={pathFor('services')}
                      key={item.id}
                      onClick={linkClick(() => { setMobileMenuOpen(false); navigate('services'); })}
                      className="text-left px-4 py-2.5 rounded-xl text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-[#0B192C] dark:hover:text-white transition-all cursor-pointer"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* About, Blog, Contact */}
            {navLinks.slice(1).map((link) => {
              const isActive = currentPage === link.page;
              return (
                <a
                  href={pathFor(link.page)}
                  key={link.page}
                  onClick={linkClick(() => { setMobileMenuOpen(false); navigate(link.page); })}
                  className={`text-lg sm:text-xl font-medium text-left px-4 py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-between min-h-[48px] ${isActive ? 'bg-slate-100 dark:bg-slate-800/90 text-[#0B192C] dark:text-white font-semibold shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-[#0B192C] dark:hover:text-white'}`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#0B192C] dark:bg-sky-400" />}
                </a>
              );
            })}
          </div>

          <div className="pt-6 pb-4 border-t border-slate-100 dark:border-slate-800/80 mt-6 flex flex-col gap-3">
            <a
              href="https://websoul.trafft.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="group w-full text-center py-3.5 px-6 rounded-xl font-semibold text-base text-white bg-[#0B192C] dark:bg-blue-600 hover:bg-[#152a4a] dark:hover:bg-blue-500 shadow-md active:scale-[0.99] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span>Book a Free Meeting</span>
              <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

// ==========================================
// 6. FOOTER COMPONENT
// ==========================================
export function Footer({ navigate, darkMode }: { navigate: (page: Page, id?: number) => void; darkMode?: boolean }) {
  // Pricing removed from footer navigation
  const footerLinks: Page[] = ['work', 'services', 'automations', 'about', 'blog', 'contact'];

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 mt-16 sm:mt-20 py-10 sm:py-12 bg-[#F8FAFC] dark:bg-slate-900/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-12">
          {/* Left: Logo & Tagline */}
          <div className="max-w-sm">
            <a
              href="/"
              onClick={linkClick(() => navigate('home'))}
              aria-label="Websoul home"
              className="cursor-pointer mb-4 inline-block group"
            >
              <div className="p-0 bg-transparent border-0 shadow-none rounded-none inline-flex items-center transition-all duration-300 group-hover:scale-[1.01]">
                <FooterLogo darkMode={darkMode} />
              </div>
            </a>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
              Building high-performance websites, intelligent automations, and digital products for startups and growing businesses. Thoughtful strategy, hand-crafted code, zero bloat.
            </p>
          </div>

          {/* Right: Navigate & Connect columns */}
          <div className="grid grid-cols-2 gap-8 sm:gap-16 md:gap-20">
            {/* Column 1: Navigate */}
            <div>
              <h4 className="text-xs uppercase tracking-widest font-mono-tech text-[#0B192C] dark:text-slate-200 font-semibold mb-4">
                Navigate
              </h4>
              <ul className="space-y-2.5 sm:space-y-3">
                {footerLinks.map((p) => (
                  <li key={p}>
                    <a
                      href={pathFor(p)}
                      onClick={linkClick(() => navigate(p))}
                      className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white link-underline capitalize cursor-pointer font-medium"
                    >
                      {p === 'automations' ? 'Automations' : p}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Connect */}
            <div>
              <h4 className="text-xs uppercase tracking-widest font-mono-tech text-[#0B192C] dark:text-slate-200 font-semibold mb-4">
                Connect
              </h4>
              <ul className="space-y-2.5 sm:space-y-3">
                <li>
                  <a
                    href="https://github.com/websoultech859-maker"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white link-underline cursor-pointer font-medium"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.upwork.com/freelancers/~01d7d412bcc5a680b1"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white link-underline cursor-pointer font-medium"
                  >
                    Upwork
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/websoultech/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white link-underline cursor-pointer font-medium"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:contact@websoul.tech"
                    className="text-xs sm:text-sm text-[#0B192C] dark:text-blue-400 font-semibold hover:underline font-mono-tech cursor-pointer"
                  >
                    contact@websoul.tech
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 dark:border-slate-800 mt-10 sm:mt-12 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
          <p className="text-xs font-mono-tech text-[#64748B] dark:text-slate-500">
            © {new Date().getFullYear()} Websoul. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {([
              ['privacy', 'Privacy Policy'],
              ['terms', 'Terms of Service'],
              ['data-deletion', 'Data deletion'],
              ['accessibility', 'Accessibility'],
            ] as [Page, string][]).map(([p, label]) => (
              <a
                key={p}
                href={pathFor(p)}
                onClick={linkClick(() => navigate(p))}
                className="text-xs font-mono-tech text-[#64748B] dark:text-slate-500 hover:text-[#0B192C] dark:hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

// ==========================================
// 7. HOME PAGE
// ==========================================
export function HomePage({ navigate }: { navigate: (page: Page, id?: number) => void }) {
  const [snippetIndex, setSnippetIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSnippetIndex((prev) => (prev + 1) % CODE_SNIPPETS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentSnippet = CODE_SNIPPETS[snippetIndex];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0F172A] transition-colors duration-300">
      {/* HERO SECTION */}
      <section className="min-h-[calc(100vh-4rem)] flex items-center overflow-hidden relative pt-16">
        <div className="hero-mesh absolute inset-0 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(11, 25, 44, 0.04) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none dark:hidden"
          style={{
            backgroundImage:
              'linear-gradient(rgba(11, 25, 44, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(11, 25, 44, 0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none hidden dark:block"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <Reveal>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono-tech bg-[#0B192C]/5 dark:bg-blue-950/50 border border-[#0B192C]/15 dark:border-blue-500/30 text-[#0B192C] dark:text-blue-300 font-semibold mb-5 sm:mb-6 max-w-full">
                <span className="w-2 h-2 rounded-full bg-[#0B192C] dark:bg-blue-400 animate-pulse shrink-0" />
                <span className="truncate">Available for new projects</span>
              </div>
              </Reveal>

              <Reveal delay={70}>
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] sm:leading-[1.05] tracking-tight mb-4 sm:mb-6 text-[#0B192C] dark:text-slate-100"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                We build digital solutions that{' '}
                <span className="gradient-text">move businesses forward.</span>
              </h1>
              </Reveal>

              <Reveal delay={140}>
              <p className="text-base sm:text-lg text-[#475569] dark:text-slate-400 max-w-lg mb-6 sm:mb-8 leading-relaxed font-normal">
                Web development, AI automation, and digital solutions for startups and businesses that want to grow. No templates, no shortcuts — just thoughtful systems that perform.
              </p>
              </Reveal>

              <Reveal delay={210}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto flex-wrap">
                <Magnetic className="inline-flex w-full sm:w-auto">
                <a
                  href="https://websoul.trafft.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-[#0B192C] dark:bg-blue-600 hover:bg-[#152a4a] dark:hover:bg-blue-500 shadow-md hover:shadow-xl hover:shadow-[#0B192C]/20 dark:hover:shadow-blue-900/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer w-full sm:w-auto text-center border border-[#0B192C] dark:border-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0B192C] dark:focus:ring-blue-400"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>Book a Free Meeting</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
                </a>
                </Magnetic>
                <a
                  href={pathFor('work')}
                  onClick={linkClick(() => navigate('work'))}
                  className="group inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base text-[#475569] dark:text-slate-300 hover:text-[#0B192C] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all duration-200 cursor-pointer w-full sm:w-auto text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>Explore Portfolio</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
                </a>
              </div>
              </Reveal>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mt-8 lg:hidden">
                <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-xs rounded-xl p-2.5 sm:p-3 text-center">
                  <div className="text-[10px] sm:text-xs text-[#64748B] dark:text-slate-400 mb-0.5 font-mono-tech">Templates</div>
                  <div className="text-base sm:text-xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>None</div>
                </div>
                <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-xs rounded-xl p-2.5 sm:p-3 text-center">
                  <div className="text-[10px] sm:text-xs text-[#64748B] dark:text-slate-400 mb-0.5 font-mono-tech">Reply time</div>
                  <div className="text-base sm:text-xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>&lt; 24h</div>
                </div>
                <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-xs rounded-xl p-2.5 sm:p-3 text-center">
                  <div className="text-[10px] sm:text-xs text-[#64748B] dark:text-slate-400 mb-0.5 font-mono-tech">Core stack</div>
                  <div className="text-base sm:text-xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>React · n8n</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 hidden lg:block">
              <div className="bg-[#0B192C] dark:bg-[#09101E] rounded-xl border border-[#0B192C]/20 dark:border-slate-800 shadow-2xl overflow-hidden">
                <div className="px-4 py-3 bg-white/5 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="text-xs font-mono-tech text-slate-300">
                    {currentSnippet.filename}
                  </span>
                </div>

                <div className="p-5 min-h-[220px] font-mono-tech text-xs leading-relaxed overflow-x-auto bg-[#07111E]">
                  {currentSnippet.lines.map((line, lIdx) => (
                    <div key={lIdx} className="whitespace-pre">
                      {line.map((token, tIdx) => {
                        let colorClass = 'text-slate-200';
                        if (token.type === 'keyword') colorClass = 'text-[#60A5FA] font-semibold';
                        if (token.type === 'string') colorClass = 'text-[#38BDF8]';
                        if (token.type === 'comment') colorClass = 'text-slate-400 italic';
                        return (
                          <span key={tIdx} className={colorClass}>
                            {token.text}
                          </span>
                        );
                      })}
                    </div>
                  ))}
                </div>

                <div className="px-4 py-2.5 border-t border-white/10 flex items-center justify-center gap-2 bg-[#0B192C] dark:bg-[#09101E]">
                  {CODE_SNIPPETS.map((_, i) => (
                    <span
                      key={i}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${i === snippetIndex ? 'bg-[#38BDF8] w-5' : 'bg-slate-400 opacity-40'
                        }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 mt-6">
                <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm rounded-xl p-3 flex-1 text-center">
                  <div className="text-xs text-[#64748B] dark:text-slate-400 mb-1 font-mono-tech">Templates used</div>
                  <div className="text-xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>None</div>
                </div>
                <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm rounded-xl p-3 flex-1 text-center">
                  <div className="text-xs text-[#64748B] dark:text-slate-400 mb-1 font-mono-tech">Reply time</div>
                  <div className="text-xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>&lt; 24h</div>
                </div>
                <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm rounded-xl p-3 flex-1 text-center">
                  <div className="text-xs text-[#64748B] dark:text-slate-400 mb-1 font-mono-tech">Core stack</div>
                  <div className="text-xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>React · n8n</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR / TECH STACK */}
      <section className="py-8 sm:py-12 border-y border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/60 transition-colors duration-300 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <Reveal>
            <h3 className="text-xs uppercase tracking-widest mb-5 sm:mb-7 font-mono-tech text-[#0B192C] dark:text-slate-300 font-semibold text-center">
              Tech stack we work with
            </h3>
          </Reveal>
          <Reveal kind="fade">
            <Marquee>
              {TECH_STACK.map((tech) => (
                <div
                  key={tech.name}
                  style={{ '--brand': TECH_BRAND[tech.name] ?? '#3B82F6' } as React.CSSProperties}
                  className="tech-chip px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl border border-slate-200/90 dark:border-slate-800/90 text-xs sm:text-sm font-mono-tech bg-white/90 dark:bg-[#131C2D] shadow-xs flex items-center gap-2 sm:gap-2.5 group shrink-0"
                >
                  <span className="transition-transform duration-300 group-hover:scale-110 shrink-0" aria-hidden="true">
                    {tech.icon}
                  </span>
                  <span className={`font-medium whitespace-nowrap ${tech.textColorClass}`}>{tech.name}</span>
                </div>
              ))}
            </Marquee>
          </Reveal>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <AboutSection navigate={navigate} />

      {/* FEATURED WORK */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
                Selected Work
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Projects that moved the needle.
              </h2>
            </div>
            <a
              href={pathFor('work')}
              onClick={linkClick(() => navigate('work'))}
              className="hidden sm:inline-flex items-center gap-2 text-sm text-[#0B192C] dark:text-blue-400 hover:underline font-mono-tech font-semibold link-underline cursor-pointer shrink-0"
            >
              View all work →
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PROJECTS.slice(0, 3).map((project, idx) => (
            <Reveal key={project.id} delay={idx * 100}>
              <div
                className="relative focus-within:ring-2 focus-within:ring-blue-500/60 card-hover glimmer rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm cursor-pointer flex flex-col justify-between group h-full"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={`${project.title} - Custom ${project.category} Digital Solutions Case Study`}
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="500"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#0B192C]/80 dark:bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 p-3">
                    <span className="text-xs font-bold font-mono-tech text-white bg-white/20 dark:bg-slate-800/40 px-3.5 py-1.5 rounded-full border border-white/30 backdrop-blur-xs">
                      Case Study →
                    </span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="relative z-10 text-xs font-bold font-mono-tech text-white bg-blue-600 hover:bg-blue-500 px-3.5 py-1.5 rounded-full border border-blue-400 backdrop-blur-xs inline-flex items-center gap-1 shadow-md transition-all"
                      >
                        Live Demo ↗
                      </a>
                    )}
                  </div>
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono-tech text-[#0B192C] dark:text-blue-400 font-semibold uppercase tracking-wider">
                        {project.category}
                      </span>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="relative z-10 inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono-tech font-semibold text-[#0B192C] dark:text-blue-300 bg-[#0B192C]/5 dark:bg-blue-950/50 border border-[#0B192C]/15 dark:border-blue-500/30 hover:bg-[#0B192C] hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all shrink-0"
                        >
                          Visit Site ↗
                        </a>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0B192C] dark:text-white group-hover:text-[#1E3A8A] dark:group-hover:text-blue-400 transition-colors mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      <a href={pathFor('project', project.id)} onClick={linkClick(() => navigate('project', project.id))} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{project.title}</a>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 mb-4 leading-relaxed">
                      {project.result}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-auto">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] sm:text-xs font-mono-tech px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-[#475569] dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <ButtonSecondary href={pathFor('work')} onClick={() => navigate('work')} className="w-full justify-center text-center">
            View All Work →
          </ButtonSecondary>
        </div>
      </section>

      {/* SERVICES SNAPSHOT */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
              <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
                Services
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white mb-3 sm:mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                End-to-end digital solutions.
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
                From websites and web apps to AI automation, integrations, and ongoing support, we build the digital systems your business needs to launch and grow.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {SERVICES.slice(0, 4).map((service, idx) => (
              <Reveal key={service.id} delay={idx * 80}>
                <div className="card-hover rounded-xl p-5 sm:p-6 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xs flex flex-col justify-between h-full">
                  <div>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-[#0B192C]/5 dark:bg-blue-950/40 border border-[#0B192C]/10 dark:border-blue-500/20 flex items-center justify-center mb-4 sm:mb-5">
                      <ServiceIcon type={service.icon} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0B192C] dark:text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <a
              href={pathFor('services')}
              onClick={linkClick(() => navigate('services'))}
              className="text-xs sm:text-sm text-[#0B192C] dark:text-blue-400 hover:underline font-mono-tech font-semibold link-underline cursor-pointer"
            >
              See all services →
            </a>
          </div>
        </div>
      </section>

      {/* PROCESS PREVIEW */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
              Process
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              From idea to live site.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 relative z-10">
          <DrawLine className="hidden md:block absolute process-line opacity-40 top-8 left-[10%] right-[10%] h-px z-0 pointer-events-none" />

          {PROCESS_STEPS.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 80} className="group relative z-10 text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-[#0B192C] dark:border-blue-400 bg-white dark:bg-slate-800 flex items-center justify-center text-base sm:text-lg font-bold font-mono-tech text-[#0B192C] dark:text-slate-100 mx-auto mb-3 sm:mb-4 shadow-sm transition-[transform,background-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:bg-[#0B192C] group-hover:text-white dark:group-hover:bg-blue-500 group-hover:shadow-lg">
                {step.number}
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#0B192C] dark:text-white mb-1.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {step.title}
              </h3>
              <p className="text-xs text-[#475569] dark:text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LATEST 3 BLOGS SECTION */}
      <LatestBlogsSection onNavigate={(p, param) => navigate(p as Page, param as any)} />

      {/* FAQ SECTION */}
      <FAQSection />


      {/* FINAL CTA */}
      <section className="py-20 sm:py-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <Reveal>
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-3 sm:mb-4">
            Ready to build?
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#0B192C] dark:text-white mb-4 sm:mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Have a project in mind? <span className="gradient-text">Let's talk.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-slate-400 max-w-xl mb-6 sm:mb-8 leading-relaxed">
            Get in touch to discuss your goals, timeline, and budget. No pressure, just a friendly chat about how we can help.
          </p>
          <ButtonPrimary href={pathFor('contact')} onClick={() => navigate('contact')} className="px-8 py-4 text-base">
            Contact Us →
          </ButtonPrimary>
        </Reveal>
      </section>
    </div>
  );
}

// ==========================================
// 8. WORK PAGE
// ==========================================
export function WorkPage({ navigate }: { navigate: (page: Page, id?: number) => void }) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 bg-white dark:bg-[#0F172A] transition-colors duration-300">
      <Reveal>
        <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
          Portfolio
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B192C] dark:text-white mb-3 sm:mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Digital Solutions Portfolio & Case Studies
        </h1>
        <p className="text-base sm:text-lg text-[#475569] dark:text-slate-400 max-w-xl">
          47 projects shipped. Here are the ones that mattered most.
        </p>

        <div className="flex flex-wrap gap-2 sm:gap-3 my-6 sm:my-8">
          {FILTER_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-mono-tech transition-all cursor-pointer ${isActive
                  ? 'bg-[#0B192C] dark:bg-blue-600 text-white border border-[#0B192C] dark:border-blue-500 shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-[#475569] dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#0B192C] dark:hover:border-slate-500 hover:text-[#0B192C] dark:hover:text-white'
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredProjects.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 80}>
            <div
              className="relative focus-within:ring-2 focus-within:ring-blue-500/60 card-hover glimmer rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xs cursor-pointer group flex flex-col justify-between h-full"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={project.image}
                  alt={`${project.title} - Custom ${project.category} Digital Solutions Case Study`}
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="500"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#0B192C]/80 dark:bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 p-3">
                  <span className="text-xs font-bold font-mono-tech text-white bg-white/20 dark:bg-slate-800/40 px-3.5 py-1.5 rounded-full border border-white/30 backdrop-blur-xs">
                    Case Study →
                  </span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="relative z-10 text-xs font-bold font-mono-tech text-white bg-blue-600 hover:bg-blue-500 px-3.5 py-1.5 rounded-full border border-blue-400 backdrop-blur-xs inline-flex items-center gap-1 shadow-md transition-all"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono-tech text-[#0B192C] dark:text-blue-400 font-semibold uppercase tracking-wider">
                      {project.category}
                    </span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="relative z-10 inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono-tech font-semibold text-[#0B192C] dark:text-blue-300 bg-[#0B192C]/5 dark:bg-blue-950/50 border border-[#0B192C]/15 dark:border-blue-500/30 hover:bg-[#0B192C] hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all shrink-0"
                      >
                        Visit Site ↗
                      </a>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0B192C] dark:text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    <a href={pathFor('project', project.id)} onClick={linkClick(() => navigate('project', project.id))} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{project.title}</a>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 mb-4 leading-relaxed">
                    {project.result}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-auto">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] sm:text-xs font-mono-tech px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-[#475569] dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 9. PROJECT DETAIL PAGE
// ==========================================
export function ProjectDetailPage({
  projectId,
  navigate,
}: {
  projectId: number;
  navigate: (page: Page, id?: number) => void;
}) {
  const project = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];

  const prevProjectId = project.id === 1 ? PROJECTS[PROJECTS.length - 1].id : project.id - 1;
  const nextProjectId = project.id === PROJECTS.length ? 1 : project.id + 1;

  return (
    <div className="max-w-4xl mx-auto pt-24 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0F172A] transition-colors duration-300">
      <Reveal>
        <a
          href={pathFor('work')}
          onClick={linkClick(() => navigate('work'))}
          className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#0B192C] dark:text-blue-400 font-semibold hover:underline mb-5 sm:mb-6 cursor-pointer"
        >
          ← Back to Work
        </a>

        <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
          {project.category}
        </span>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2 sm:mb-3">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {project.title}
          </h1>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B192C] dark:bg-blue-600 hover:bg-[#1E3A8A] dark:hover:bg-blue-500 text-white text-xs sm:text-sm font-mono-tech font-semibold transition-all shadow-md shrink-0 cursor-pointer"
            >
              <span>Visit Live Website</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
        </div>
        <p className="text-lg sm:text-xl text-[#475569] dark:text-slate-400 mb-6 sm:mb-8">
          {project.tagline}
        </p>

        <div className="aspect-video rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 mb-8 sm:mb-12 shadow-lg">
          <img
            src={project.image}
            alt={`${project.title} - Custom ${project.category} Case Study Showcase`}
            loading="lazy"
            decoding="async"
            width="800"
            height="500"
            className="w-full aspect-[16/9] object-cover rounded-xl sm:rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <div className="bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-5 sm:p-6">
            <h3 className="text-lg sm:text-xl font-bold text-[#0B192C] dark:text-white mb-2.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              The Challenge
            </h3>
            <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div className="bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-5 sm:p-6">
            <h3 className="text-lg sm:text-xl font-bold text-[#0B192C] dark:text-white mb-2.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              The Solution
            </h3>
            <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mb-8 sm:mb-12">
          <h4 className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-slate-300 font-semibold mb-3 sm:mb-4">
            Tech Stack Used
          </h4>
          <div className="flex flex-wrap gap-2 sm:gap-2.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg px-3 py-1.5 font-mono-tech text-xs border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-[#0B192C] dark:text-slate-200 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 mb-12 sm:mb-16">
          <a
            href={pathFor('project', prevProjectId)}
            onClick={linkClick(() => navigate('project', prevProjectId))}
            className="w-full sm:w-auto text-center sm:text-left text-xs sm:text-sm font-mono-tech text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white font-medium transition-colors cursor-pointer py-2 sm:py-0"
          >
            ← Previous Project
          </a>
          <a
            href={pathFor('project', nextProjectId)}
            onClick={linkClick(() => navigate('project', nextProjectId))}
            className="w-full sm:w-auto text-center sm:text-right text-xs sm:text-sm font-mono-tech text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white font-medium transition-colors cursor-pointer py-2 sm:py-0"
          >
            Next Project →
          </a>
        </div>

        <div className="text-center">
          <ButtonPrimary href={pathFor('contact')} onClick={() => navigate('contact')} className="px-8 py-4 text-base mx-auto">
            Start a Project →
          </ButtonPrimary>
        </div>
      </Reveal>
    </div>
  );
}

// ==========================================
// 10. SERVICES PAGE
// ==========================================
export function ServicesPage({ navigate }: { navigate: (page: Page, id?: number) => void }) {
  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 bg-white dark:bg-[#0F172A] transition-colors duration-300">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
            What We Do
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B192C] dark:text-white mb-3 sm:mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Web Development & Digital Solutions
          </h1>
          <p className="text-xs sm:text-base text-[#475569] dark:text-slate-400">
            From high-converting websites and web apps to AI automation, intelligent agents, integrations, and ongoing support.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-20">
        {SERVICES.map((service, idx) => (
          <Reveal key={service.id} delay={idx * 80}>
            <div className="group rounded-xl p-5 sm:p-7 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xs card-hover flex flex-col justify-between h-full">
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-[#0B192C]/5 dark:bg-blue-950/40 border border-[#0B192C]/10 dark:border-blue-500/20 flex items-center justify-center mb-4 sm:mb-5 transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 group-hover:-rotate-6 group-hover:bg-[#0B192C]/10 group-hover:border-[#0B192C]/25 dark:group-hover:bg-blue-500/15 dark:group-hover:border-blue-400/40">
                  <ServiceIcon type={service.icon} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0B192C] dark:text-white mb-2 sm:mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed mb-5 sm:mb-6">
                  {service.description}
                </p>
              </div>
              <ul className="space-y-2 sm:space-y-2.5 pt-4 border-t border-slate-200 dark:border-slate-700">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 sm:gap-2.5 text-xs text-[#334155] dark:text-slate-300 font-mono-tech font-medium">
                    <span className="text-[#0B192C] dark:text-blue-400 font-bold shrink-0">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="max-w-3xl mx-auto mt-16 sm:mt-24">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B192C] dark:text-white text-center mb-10 sm:mb-12" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Our 5-Step Execution Method
          </h2>

          <div className="space-y-8 sm:space-y-10 relative">
            {PROCESS_STEPS.map((step, index) => (
              <div key={step.number} className="flex gap-4 sm:gap-6 relative">
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="absolute top-10 sm:top-12 left-5 sm:left-6 bottom-[-32px] sm:bottom-[-40px] w-0.5 bg-slate-200 dark:bg-slate-700 transform -translate-x-1/2" />
                )}

                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#0B192C] dark:border-blue-400 bg-white dark:bg-slate-800 text-[#0B192C] dark:text-slate-100 font-mono-tech font-bold flex items-center justify-center text-xs sm:text-sm shrink-0 z-10 shadow-xs">
                  {step.number}
                </div>

                <div className="pt-0.5 sm:pt-1">
                  <h3 className="text-base sm:text-lg font-bold text-[#0B192C] dark:text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <FAQSection />

      <Reveal className="text-center mt-16 sm:mt-20">
        <div className="bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 sm:p-10 max-w-3xl mx-auto shadow-xs">
          <h3 className="text-xl sm:text-2xl font-bold text-[#0B192C] dark:text-white mb-2 sm:mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Need a tailored service package?
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 mb-6">
            We offer custom retainers, dedicated engineering hours, and project-based quotes tailored to your exact roadmap.
          </p>
          <ButtonPrimary href={pathFor('contact')} onClick={() => navigate('contact')} className="mx-auto">
            Get a Custom Quote
          </ButtonPrimary>
        </div>
      </Reveal>
    </div>
  );
}

// ==========================================
// 11. ABOUT SECTION & ABOUT PAGE
// ==========================================

export function AboutSection({
  navigate,
  isStandalonePage = false,
}: {
  navigate?: (page: Page, id?: number) => void;
  isStandalonePage?: boolean;
}) {
  return (
    <section className={`transition-colors duration-300 relative ${isStandalonePage ? '' : 'py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12'}`}>
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-500/5 dark:bg-blue-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-indigo-500/5 dark:bg-indigo-400/5 rounded-full blur-3xl pointer-events-none" />

      <Reveal>
        <div className="max-w-3xl mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono-tech bg-[#0B192C]/5 dark:bg-blue-950/50 border border-[#0B192C]/15 dark:border-blue-500/30 text-[#0B192C] dark:text-blue-300 font-semibold mb-4 sm:mb-5">
            <span className="w-2 h-2 rounded-full bg-[#0B192C] dark:bg-blue-400 animate-pulse shrink-0" />
            <span>About Websoul</span>
          </div>

          {isStandalonePage ? (
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight text-[#0B192C] dark:text-white mb-4 sm:mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Building Digital Experiences That <span className="gradient-text">Move Businesses Forward.</span>
            </h1>
          ) : (
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight text-[#0B192C] dark:text-white mb-4 sm:mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Building Digital Experiences That <span className="gradient-text">Move Businesses Forward.</span>
            </h2>
          )}

          <p className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed font-normal">
            Websoul is a digital solutions agency helping startups and growing businesses build better ways to attract customers, operate efficiently, and scale. We combine thoughtful design, clean engineering, automation, AI, and strategic thinking to create digital products that work hard for your business.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <Reveal delay={80}>
            <div className="bg-[#F8FAFC] dark:bg-slate-900/60 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-9 border border-slate-200/90 dark:border-slate-800 h-full flex flex-col justify-between shadow-xs">
              <div>
                <h3
                  className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0B192C] dark:text-white mb-4 sm:mb-6 tracking-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  More Than Just a Digital Presence.
                </h3>

                <div className="space-y-4 sm:space-y-4.5 text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
                  <p>
                    Your digital presence and internal systems shape how people discover, trust, and experience your business. That's why we don't believe in generic templates, rushed builds, or unnecessary complexity.
                  </p>
                  <p>
                    At Websoul, every project starts with understanding your business, your audience, and your goals. From strategy and design to development, automation, AI, and integrations, we create digital solutions that are fast, intuitive, and built to support real growth.
                  </p>
                  <p>
                    Whether you're launching a new website, streamlining operations, connecting your tools, or building a more powerful digital product, we create solutions designed around what your business actually needs.
                  </p>
                </div>
              </div>

              {navigate && (
                <div className="pt-6 mt-6 sm:mt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-3">
                  <ButtonPrimary href={pathFor('contact')} onClick={() => navigate('contact')} className="text-xs sm:text-sm py-2.5 px-5">
                    Start a Project →
                  </ButtonPrimary>
                  <ButtonSecondary href={pathFor('work')} onClick={() => navigate('work')} className="text-xs sm:text-sm py-2.5 px-5">
                    View Portfolio
                  </ButtonSecondary>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {ABOUT_HIGHLIGHTS.map((highlight, idx) => (
            <Reveal key={highlight.number} delay={100 + idx * 70} className="h-full">
              <div className="rounded-2xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-800/90 hover:border-[#0B192C]/30 dark:hover:border-blue-500/40 shadow-xs hover:shadow-md card-hover transition-all duration-300 flex flex-col justify-between h-full group relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#0B192C] dark:via-blue-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
                    <span className="text-[11px] sm:text-xs font-mono-tech font-bold text-[#0B192C] dark:text-blue-400 tracking-wider">
                      {highlight.badge}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-[#0B192C]/5 dark:bg-blue-950/60 border border-[#0B192C]/10 dark:border-blue-500/20 flex items-center justify-center text-[#0B192C] dark:text-blue-400 shrink-0 group-hover:scale-110 group-hover:bg-[#0B192C] group-hover:text-white dark:group-hover:bg-blue-600 dark:group-hover:text-white transition-all duration-300">
                      {highlight.icon}
                    </div>
                  </div>

                  <h4
                    className="text-base sm:text-lg font-bold text-[#0B192C] dark:text-white mb-2 group-hover:text-[#1E3A8A] dark:group-hover:text-blue-400 transition-colors"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {highlight.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed font-normal">
                    {highlight.description}
                  </p>
                </div>

                <div className="pt-3.5 mt-3.5 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[11px] font-mono-tech text-slate-400 dark:text-slate-500">
                  <span>Websoul Standard</span>
                  <span className="group-hover:text-[#0B192C] dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all">✓</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={220}>
        <div className="mt-10 sm:mt-14 lg:mt-16 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 dark:border-slate-800 bg-gradient-to-br from-[#F8FAFC] via-white to-slate-100/80 dark:from-slate-900/90 dark:via-slate-800/80 dark:to-slate-900/90 shadow-xs text-center relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/5 dark:bg-blue-400/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-[#0B192C]/5 dark:bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />

          <div className="max-w-3xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono-tech text-[#0B192C] dark:text-blue-300 bg-[#0B192C]/5 dark:bg-blue-950/60 border border-[#0B192C]/10 dark:border-blue-500/30 mb-3.5 sm:mb-4 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse shrink-0" />
              <span>Core Commitment</span>
            </div>
            <p
              className="text-base sm:text-xl md:text-2xl font-bold text-[#0B192C] dark:text-slate-100 leading-snug tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              "We don't just build websites. We build the digital systems and solutions your business can grow on."
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function AboutPage({ navigate }: { navigate: (page: Page, id?: number) => void }) {
  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 bg-white dark:bg-[#0F172A] transition-colors duration-300">
      <AboutSection navigate={navigate} isStandalonePage={true} />

      <Reveal delay={150}>
        <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-slate-200 dark:border-slate-800">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
              Technology Stack
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Engineered With Modern Standards
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 mt-2">
              We leverage production-tested frameworks and cloud architecture to ensure sub-second loads and rock-solid reliability.
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-2.5 sm:gap-3">
            {TECH_STACK.map((t) => (
              <span
                key={t.name}
                style={{ '--brand': TECH_BRAND[t.name] ?? '#3B82F6' } as React.CSSProperties}
                className="tech-chip rounded-xl px-3.5 py-2 sm:px-4 sm:py-2.5 font-mono-tech text-xs sm:text-sm bg-white dark:bg-[#131C2D] border border-slate-200 dark:border-slate-800 font-medium flex items-center gap-2.5 shadow-2xs cursor-default"
              >
                {t.icon}
                <span className={t.textColorClass}>
                  {t.name}
                </span>
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div className="mt-16 sm:mt-20 text-center bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-3xl p-8 sm:p-12 max-w-4xl mx-auto shadow-xs">
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
            Let's Collaborate
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#0B192C] dark:text-white mb-3 sm:mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Ready to build a stronger digital foundation?
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 max-w-xl mx-auto mb-6 sm:mb-8 leading-relaxed">
            Whether you're starting from scratch or improving an existing platform or process, let's create a digital solution tailored to your goals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <ButtonPrimary href={pathFor('contact')} onClick={() => navigate('contact')} className="w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base">
              Start a Project →
            </ButtonPrimary>
            <ButtonSecondary href={pathFor('work')} onClick={() => navigate('work')} className="w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base">
              View Our Work
            </ButtonSecondary>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

// ==========================================
// 12. CONTACT PAGE
// ==========================================
// NOTE: Pricing / Budget field has been REMOVED.
// AI-related project types are prioritized at the top of the dropdown.
export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState({ name: '', email: '' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Website',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('contact@websoul.tech');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('44 7401890201');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setErrorMessage(null);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setErrorMessage('Contact service is not configured. Please reach out to contact@websoul.tech directly.');
      setLoading(false);
      return;
    }

    // NOTE: `budget` has been removed from template params.
    // Make sure your EmailJS template no longer references {{budget}}.
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      project_type: formData.projectType,
      message: formData.message,
    };

    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      setSubmittedInfo({ name: formData.name, email: formData.email });
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        projectType: 'Website',
        message: '',
      });
    } catch (err) {
      console.error('EmailJS submit error:', err);
      setErrorMessage('Unable to send message at this time. Please try again or reach out to contact@websoul.tech directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 bg-white dark:bg-[#0F172A] transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <Reveal className="lg:col-span-5">
          <div className="flex flex-col justify-between h-full">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono-tech bg-[#0B192C]/5 dark:bg-blue-950/50 border border-[#0B192C]/15 dark:border-blue-500/30 text-[#0B192C] dark:text-blue-300 font-semibold mb-4">
                <span className="w-2 h-2 rounded-full bg-[#0B192C] dark:bg-blue-400 animate-pulse shrink-0" />
                <span>Get In Touch</span>
              </div>

              <h1
                className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight text-[#0B192C] dark:text-white mb-4 sm:mb-6"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Let's build something <span className="gradient-text">extraordinary.</span>
              </h1>

              <p className="text-xs sm:text-base text-[#475569] dark:text-slate-400 leading-relaxed mb-8 sm:mb-10 font-normal">
                Have a new project, refactor need, or enterprise inquiry? Fill out the form or reach out directly. We respond within 24 hours with a clear roadmap.
              </p>

              <div className="space-y-4 mb-8 sm:mb-10">
                <div className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 flex items-center justify-between gap-3 group hover:border-[#0B192C]/30 dark:hover:border-blue-500/40 transition-all">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 flex items-center justify-center text-[#0B192C] dark:text-blue-400 shrink-0 shadow-2xs">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[11px] font-mono-tech font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">Direct Email</div>
                      <a href="mailto:contact@websoul.tech" className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all">
                        contact@websoul.tech
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono-tech font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:bg-[#0B192C] hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all cursor-pointer shadow-2xs shrink-0"
                    title="Copy email to clipboard"
                  >
                    {copied ? '✓ Copied' : 'Copy'}
                  </button>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 flex items-center justify-between gap-3 group hover:border-[#0B192C]/30 dark:hover:border-blue-500/40 transition-all">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 flex items-center justify-center text-[#0B192C] dark:text-blue-400 shrink-0 shadow-2xs">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.684l1.5 4.5a1 1 0 01-.5 1.21l-2.2 1.1a11.04 11.04 0 005.47 5.47l1.1-2.2a1 1 0 011.21-.5l4.5 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.163 21 3 14.837 3 7V5z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[11px] font-mono-tech font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">Phone</div>
                      <a href="tel:+447401890201" className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        44 7401890201
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono-tech font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:bg-[#0B192C] hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all cursor-pointer shadow-2xs shrink-0"
                    title="Copy phone number to clipboard"
                  >
                    {copiedPhone ? '✓ Copied' : 'Copy'}
                  </button>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 flex items-center justify-center text-[#0B192C] dark:text-blue-400 shrink-0 shadow-2xs">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[11px] font-mono-tech font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">HQ Location</div>
                    <div className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-slate-100">
                      UK, 3 Fir street Bury BL9 7QG <span className="font-normal text-slate-500 text-xs">(Remote Worldwide)</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 flex items-center justify-center text-[#0B192C] dark:text-blue-400 shrink-0 shadow-2xs">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                    </div>
                    <div className="text-[11px] font-mono-tech font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">Social Channels</div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 font-mono-tech text-xs">
                    <a href="https://github.com/websoultech859-maker" target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:border-[#0B192C] dark:hover:border-blue-400 transition-colors">
                      GitHub
                    </a>
                    <a href="https://www.upwork.com/freelancers/~01d7d412bcc5a680b1" target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:border-[#0B192C] dark:hover:border-blue-400 transition-colors">
                      Upwork
                    </a>
                    <a href="https://www.linkedin.com/company/websoultech/" target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:border-[#0B192C] dark:hover:border-blue-400 transition-colors">
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-3 text-center font-mono-tech">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">Response</div>
                  <div className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-white">&lt; 24 Hours</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">Pricing</div>
                  <div className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-white">Fixed Quotes</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">Guarantee</div>
                  <div className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-white">100% Quality</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <div className="bg-white dark:bg-[#131C2D] rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 dark:border-slate-800 shadow-[0_20px_50px_rgba(11,25,44,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.35)] relative overflow-hidden transition-all">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0B192C] via-blue-500 to-[#0B192C] dark:from-blue-600 dark:via-cyan-400 dark:to-blue-600" />

            {submitted ? (
              <div className="text-center py-10 sm:py-14 px-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-3xl sm:text-4xl mx-auto mb-6 font-bold shadow-lg animate-bounce">
                  ✓
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0B192C] dark:text-white mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Message Received!
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 max-w-md mx-auto mb-8 leading-relaxed font-normal">
                  Thank you, <span className="font-semibold text-[#0B192C] dark:text-white">{submittedInfo.name || 'there'}</span>! We've received your request and will review your project details. Expect a reply at <span className="font-semibold text-blue-600 dark:text-blue-400">{submittedInfo.email || 'your email'}</span> within 24 hours.
                </p>
                <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                  <ButtonSecondary
                    onClick={() => {
                      setSubmitted(false);
                      setErrorMessage(null);
                      setFormData({
                        name: '',
                        email: '',
                        projectType: 'Website',
                        message: '',
                      });
                    }}
                    className="mx-auto text-xs sm:text-sm"
                  >
                    ← Send Another Message
                  </ButtonSecondary>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                <div className="mb-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Start Your Project
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-tech mt-1">
                    Fill out the scope details below to get a custom proposal.
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-red-700 dark:text-red-300 text-xs sm:text-sm flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 shrink-0 text-red-500 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{errorMessage}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setErrorMessage(null)}
                      className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-200 font-bold text-base cursor-pointer"
                      title="Dismiss error"
                    >
                      ✕
                    </button>
                  </div>
                )}

                {/* 2-Column Row: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="group">
                    <label className="flex items-center gap-1.5 text-[11px] font-mono-tech text-[#0B192C]/80 dark:text-slate-300 uppercase tracking-wider mb-2 font-semibold transition-colors duration-200 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 group-hover:text-[#0B192C]">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 group-focus-within:bg-blue-600 dark:group-focus-within:bg-blue-400 group-focus-within:scale-125 transition-all duration-200" />
                      <span>Your Name</span>
                      <span className="text-blue-600 dark:text-blue-400">*</span>
                    </label>
                    <input
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Smith"
                      className="contact-input-field w-full bg-[#F8FAFC] dark:bg-[#0F172A]/90 border border-slate-200/90 dark:border-slate-700/80 rounded-xl px-4 py-3.5 text-[#0B192C] dark:text-white placeholder-[#94A3B8] dark:placeholder-slate-500 text-xs sm:text-sm font-normal shadow-2xs hover:shadow-md hover:border-blue-400/50 dark:hover:border-slate-600 focus:outline-none focus:bg-white dark:focus:bg-[#0F172A] focus:border-[#0B192C] dark:focus:border-blue-500 focus:ring-4 focus:ring-[#0B192C]/10 dark:focus:ring-blue-500/20 focus:shadow-lg focus:shadow-[#0B192C]/5 dark:focus:shadow-blue-500/10"
                    />
                  </div>

                  <div className="group">
                    <label className="flex items-center gap-1.5 text-[11px] font-mono-tech text-[#0B192C]/80 dark:text-slate-300 uppercase tracking-wider mb-2 font-semibold transition-colors duration-200 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 group-hover:text-[#0B192C]">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 group-focus-within:bg-blue-600 dark:group-focus-within:bg-blue-400 group-focus-within:scale-125 transition-all duration-200" />
                      <span>Email Address</span>
                      <span className="text-blue-600 dark:text-blue-400">*</span>
                    </label>
                    <input
                      type="email"
                      autoComplete="email"
                      spellCheck={false}
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@company.com"
                      className="contact-input-field w-full bg-[#F8FAFC] dark:bg-[#0F172A]/90 border border-slate-200/90 dark:border-slate-700/80 rounded-xl px-4 py-3.5 text-[#0B192C] dark:text-white placeholder-[#94A3B8] dark:placeholder-slate-500 text-xs sm:text-sm font-normal shadow-2xs hover:shadow-md hover:border-blue-400/50 dark:hover:border-slate-600 focus:outline-none focus:bg-white dark:focus:bg-[#0F172A] focus:border-[#0B192C] dark:focus:border-blue-500 focus:ring-4 focus:ring-[#0B192C]/10 dark:focus:ring-blue-500/20 focus:shadow-lg focus:shadow-[#0B192C]/5 dark:focus:shadow-blue-500/10"
                    />
                  </div>
                </div>

                {/* Project Type (full-width row — Budget field removed) */}
                <div className="group">
                  <label className="flex items-center gap-1.5 text-[11px] font-mono-tech text-[#0B192C]/80 dark:text-slate-300 uppercase tracking-wider mb-2 font-semibold transition-colors duration-200 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 group-hover:text-[#0B192C]">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 group-focus-within:bg-blue-600 dark:group-focus-within:bg-blue-400 group-focus-within:scale-125 transition-all duration-200" />
                    <span>Project Type</span>
                    <span className="text-blue-600 dark:text-blue-400">*</span>
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="contact-input-field w-full bg-[#F8FAFC] dark:bg-[#0F172A]/90 border border-slate-200/90 dark:border-slate-700/80 rounded-xl px-4 py-3.5 pr-10 text-[#0B192C] dark:text-white text-xs sm:text-sm font-normal shadow-2xs hover:shadow-md hover:border-blue-400/50 dark:hover:border-slate-600 focus:outline-none focus:bg-white dark:focus:bg-[#0F172A] focus:border-[#0B192C] dark:focus:border-blue-500 focus:ring-4 focus:ring-[#0B192C]/10 dark:focus:ring-blue-500/20 focus:shadow-lg focus:shadow-[#0B192C]/5 dark:focus:shadow-blue-500/10 cursor-pointer appearance-none"
                    >
                      <option value="AI Automation">AI Automation</option>
                      <option value="AI Chatbot">AI Chatbot</option>
                      <option value="Agentic AI">Agentic AI</option>
                      <option value="Website">Website</option>
                      <option value="Landing Page">Landing Page</option>
                      <option value="E-commerce Store">E-commerce Store</option>
                      <option value="Web Application">Web Application</option>
                      <option value="Redesign & Rebuild">Redesign & Rebuild</option>
                      <option value="Maintenance & Support">Maintenance & Support</option>
                      <option value="Other">Other</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 group-focus-within:rotate-180 transition-all duration-300">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="group">
                  <label className="flex items-center gap-1.5 text-[11px] font-mono-tech text-[#0B192C]/80 dark:text-slate-300 uppercase tracking-wider mb-2 font-semibold transition-colors duration-200 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 group-hover:text-[#0B192C]">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 group-focus-within:bg-blue-600 dark:group-focus-within:bg-blue-400 group-focus-within:scale-125 transition-all duration-200" />
                    <span>Project Goals & Requirements</span>
                    <span className="text-blue-600 dark:text-blue-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your audience, key features, design preferences or launch date…"
                    className="contact-input-field w-full bg-[#F8FAFC] dark:bg-[#0F172A]/90 border border-slate-200/90 dark:border-slate-700/80 rounded-xl px-4 py-3.5 text-[#0B192C] dark:text-white placeholder-[#94A3B8] dark:placeholder-slate-500 text-xs sm:text-sm font-normal leading-relaxed resize-none shadow-2xs hover:shadow-md hover:border-blue-400/50 dark:hover:border-slate-600 focus:outline-none focus:bg-white dark:focus:bg-[#0F172A] focus:border-[#0B192C] dark:focus:border-blue-500 focus:ring-4 focus:ring-[#0B192C]/10 dark:focus:ring-blue-500/20 focus:shadow-lg focus:shadow-[#0B192C]/5 dark:focus:shadow-blue-500/10"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 bg-[#0B192C] dark:bg-blue-600 hover:bg-[#1E3A8A] dark:hover:bg-blue-500 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold text-sm sm:text-base rounded-xl transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 disabled:translate-y-0 flex items-center justify-center gap-2.5 group min-h-[48px]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Project Message</span>
                      <svg
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 font-mono-tech">
                  We only use your details to reply to you. No spam. See our{' '}
                  <a href="/privacy" className="underline underline-offset-2 hover:text-[#0B192C] dark:hover:text-white">Privacy Policy</a>.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

// ==========================================
// 13. LOGO INTRO COMPONENT
// ==========================================
export function LogoIntro({ onComplete, darkMode }: { onComplete: () => void; darkMode?: boolean }) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const fadeTimer = setTimeout(() => {
      setIsExiting(true);
    }, 650);

    const completeTimer = setTimeout(() => {
      document.body.style.overflow = originalOverflow;
      onComplete();
    }, 950);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-white dark:bg-[#0F172A] flex flex-col items-center justify-center pointer-events-none select-none transition-all ${isExiting ? 'animate-intro-exit' : ''
        }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center justify-center p-6 text-center">
        <div className="relative animate-logo-intro animate-logo-sheen px-8 py-5 bg-white dark:bg-slate-800 rounded-3xl shadow-[0_12px_40px_rgba(11,25,44,0.08)] border border-slate-100 dark:border-slate-700 flex items-center justify-center">
          <IntroLogo darkMode={darkMode} />
        </div>

        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#0B192C] dark:via-blue-400 to-transparent mt-6 rounded-full opacity-60 animate-pulse" />
      </div>
    </div>
  );
}

// ==========================================
// 14. FAQ & NOT FOUND COMPONENTS
// ==========================================

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // FAQPage structured data is emitted by pageMeta('home').

  return (
    <section className="py-14 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Frequently Asked Questions About Our Digital Solutions
          </h2>
          <p className="text-xs sm:text-base text-[#475569] dark:text-slate-400 mt-2">
            Everything you need to know about our services, technology, and process.
          </p>
        </div>
      </Reveal>

      <div className="space-y-4">
        {FAQS.map((faq, idx) => (
          <Reveal key={idx} delay={idx * 50}>
            <div className={`border rounded-xl bg-white dark:bg-slate-800 overflow-hidden shadow-xs transition-[border-color,box-shadow] duration-300 ${openIndex === idx ? 'border-[#0B192C]/30 dark:border-blue-500/40 shadow-md' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'}`}>
              <button
                type="button"
                id={`faq-q-${idx}`}
                aria-controls={`faq-a-${idx}`}
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-5 sm:p-6 text-left flex justify-between items-center gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                aria-expanded={openIndex === idx}
              >
                <h3 className="text-sm sm:text-base font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {faq.question}
                </h3>
                {/* Plus that rotates into a cross */}
                <span
                  aria-hidden="true"
                  className={`text-lg font-mono-tech font-bold text-[#0B192C] dark:text-blue-400 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${openIndex === idx ? 'rotate-45' : ''}`}
                >
                  +
                </span>
              </button>

              {/* Answers stay in the DOM (crawlers and AI engines read every one); the panel
                  animates its height via grid rows, which needs no measuring. */}
              <div
                id={`faq-a-${idx}`}
                role="region"
                aria-labelledby={`faq-q-${idx}`}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${openIndex === idx ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="overflow-hidden" inert={openIndex !== idx}>
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700/60 pt-4">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function NotFoundPage({ navigate }: { navigate: (page: Page) => void }) {
  useEffect(() => {
    document.title = '404 Page Not Found | Websoul';
    let robots = document.querySelector('meta[name="robots"]');
    if (robots) {
      robots.setAttribute('content', 'noindex, follow');
    }
    return () => {
      if (robots) {
        robots.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      }
    };
  }, []);

  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 text-center min-h-[60vh] flex flex-col items-center justify-center">
      <span className="text-5xl sm:text-6xl font-bold font-mono-tech text-[#0B192C] dark:text-blue-400 mb-4">
        404
      </span>
      <h1 className="text-2xl sm:text-4xl font-bold text-[#0B192C] dark:text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-[#475569] dark:text-slate-400 max-w-md mb-8 leading-relaxed">
        The page you are looking for does not exist or has been moved. Explore our digital solutions or return home.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <ButtonPrimary href={pathFor('home')} onClick={() => navigate('home')}>
          Return to Homepage
        </ButtonPrimary>
        <ButtonSecondary href={pathFor('services')} onClick={() => navigate('services')}>
          Explore Digital Solutions
        </ButtonSecondary>
      </div>
    </div>
  );
}


function getInitialRoute(ssrPath?: string): Route {
  if (ssrPath !== undefined) return resolveRoute(ssrPath);
  if (typeof window === 'undefined') return { page: 'home', projectId: 1 };
  return resolveRoute(window.location.pathname, window.location.hash);
}

// ==========================================
// 15. MAIN APP COMPONENT
// ==========================================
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
          <AdminLoginPage onNavigate={(p, param) => navigate(p as Page, param)} darkMode={darkMode} />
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
