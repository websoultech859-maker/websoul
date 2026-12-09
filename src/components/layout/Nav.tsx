import { useState, useEffect, useRef } from 'react';
import { pathFor, linkClick } from '../../lib/links';
import { selectServiceCategory } from '../../lib/serviceNav';
import { type Page } from '../../data/site';
import { ThemeToggle } from './ThemeToggle';
import { HeaderLogo } from './Logo';
import { ServicesMegaMenu, MobileServicesAccordion } from './ServicesMegaMenu';
import { LucideIcon, type LucideIconName } from '../services/ServiceIcons';

const RESOURCE_LINKS: Array<{
  page: Page;
  label: string;
  icon: LucideIconName;
  iconBox: string;
  iconText: string;
}> = [
  {
    page: 'about',
    label: 'About',
    icon: 'users',
    iconBox: 'bg-blue-50 border-blue-200/80 dark:bg-blue-500/12 dark:border-blue-400/30',
    iconText: 'text-blue-600 dark:text-blue-400',
  },
  {
    page: 'blog',
    label: 'Blog',
    icon: 'compass',
    iconBox: 'bg-violet-50 border-violet-200/80 dark:bg-violet-500/12 dark:border-violet-400/30',
    iconText: 'text-violet-700 dark:text-violet-400',
  },
  {
    page: 'contact',
    label: 'Contact',
    icon: 'mail-check',
    iconBox: 'bg-cyan-50 border-cyan-200/80 dark:bg-cyan-500/12 dark:border-cyan-400/30',
    iconText: 'text-cyan-700 dark:text-cyan-400',
  },
];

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
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);

  // Hover intent timers so moving diagonally from navbar to dropdown never flickers.
  const closeTimer = useRef<number | undefined>(undefined);
  const resourcesCloseTimer = useRef<number | undefined>(undefined);
  const servicesTriggerRef = useRef<HTMLButtonElement | null>(null);
  const servicesWrapperRef = useRef<HTMLDivElement | null>(null);
  const resourcesTriggerRef = useRef<HTMLButtonElement | null>(null);
  const resourcesWrapperRef = useRef<HTMLDivElement | null>(null);

  const openServices = () => {
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(resourcesCloseTimer.current);
    setResourcesOpen(false);
    setServicesOpen(true);
  };
  const closeServicesSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 160);
  };
  const closeServicesNow = () => {
    window.clearTimeout(closeTimer.current);
    setServicesOpen(false);
  };

  const openResources = () => {
    window.clearTimeout(resourcesCloseTimer.current);
    window.clearTimeout(closeTimer.current);
    setServicesOpen(false);
    setResourcesOpen(true);
  };
  const closeResourcesSoon = () => {
    window.clearTimeout(resourcesCloseTimer.current);
    resourcesCloseTimer.current = window.setTimeout(() => setResourcesOpen(false), 160);
  };
  const closeResourcesNow = () => {
    window.clearTimeout(resourcesCloseTimer.current);
    setResourcesOpen(false);
  };

  useEffect(
    () => () => {
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(resourcesCloseTimer.current);
    },
    []
  );

  useEffect(() => {
    setServicesOpen(false);
    setResourcesOpen(false);
  }, [currentPage]);

  // Close desktop Services dropdown on Escape or outside click.
  useEffect(() => {
    if (!servicesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeServicesNow();
        servicesTriggerRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      const megaEl = document.getElementById('services-mega-menu');
      if (
        servicesWrapperRef.current?.contains(target) ||
        megaEl?.contains(target)
      ) {
        return;
      }
      closeServicesNow();
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [servicesOpen]);

  // Close desktop Resources dropdown on Escape or outside click.
  useEffect(() => {
    if (!resourcesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeResourcesNow();
        resourcesTriggerRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      const resEl = document.getElementById('resources-dropdown-menu');
      if (
        resourcesWrapperRef.current?.contains(target) ||
        resEl?.contains(target)
      ) {
        return;
      }
      closeResourcesNow();
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [resourcesOpen]);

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

  const isResourceActive =
    currentPage === 'about' ||
    currentPage === 'blog' ||
    currentPage === 'blog-detail' ||
    currentPage === 'contact';

  const isResourceLinkActive = (page: Page) =>
    page === 'blog'
      ? currentPage === 'blog' || currentPage === 'blog-detail'
      : currentPage === page;

  const navLinkClass = (isActive: boolean) =>
    `text-xs lg:text-sm transition-colors cursor-pointer link-underline ${
      isActive
        ? 'text-[#0B192C] dark:text-white font-semibold'
        : 'text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white'
    }`;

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
            className="flex items-center cursor-pointer group text-left shrink-0 transition-transform duration-200 hover:scale-[1.03]"
            aria-label="Websoul Tech Home"
          >
            <HeaderLogo darkMode={darkMode} />
          </a>

          {/* Desktop Links — centered between logo and CTA */}
          <nav className="hidden md:flex flex-1 items-center justify-center gap-4 lg:gap-6 xl:gap-7">
            {/* Work */}
            <a
              href={pathFor('work')}
              onClick={linkClick(() => navigate('work'))}
              className={navLinkClass(currentPage === 'work')}
            >
              Work
            </a>

            {/* Services Dropdown (unchanged) */}
            <div
              ref={servicesWrapperRef}
              className="relative flex items-center h-16"
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') openServices();
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') closeServicesSoon();
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  closeServicesNow();
                }
              }}
            >
              <div className="inline-flex items-center gap-0.5 whitespace-nowrap">
                <a
                  href={pathFor('services')}
                  onClick={linkClick(() => {
                    const basePath = pathFor('services');
                    const alreadyOnServices =
                      typeof window !== 'undefined' &&
                      window.location.pathname.replace(/\/$/, '') === basePath;
                    selectServiceCategory(null);
                    closeServicesNow();
                    if (alreadyOnServices) {
                      if (typeof window !== 'undefined' && window.location.hash) {
                        window.history.pushState({ page: 'services', category: null }, '', basePath);
                      }
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else {
                      navigate('services');
                    }
                  })}
                  className={navLinkClass(currentPage === 'services' || servicesOpen)}
                >
                  Services
                </a>

                <button
                  ref={servicesTriggerRef}
                  type="button"
                  aria-label="Toggle Services menu"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  aria-controls="services-mega-menu"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  className={`inline-flex items-center justify-center p-1 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    currentPage === 'services' || servicesOpen
                      ? 'text-[#0B192C] dark:text-white'
                      : 'text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white'
                  }`}
                >
                  <svg
                    className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-blue-600 dark:text-cyan-400' : 'opacity-70'}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </div>

              <ServicesMegaMenu
                open={servicesOpen}
                darkMode={darkMode}
                currentPage={currentPage}
                navigate={navigate}
                onClose={closeServicesNow}
                onMouseEnter={openServices}
                onMouseLeave={closeServicesSoon}
              />
            </div>

            {/* Automations */}
            <a
              href={pathFor('automations')}
              onClick={linkClick(() => navigate('automations'))}
              className={navLinkClass(currentPage === 'automations')}
            >
              Automations
            </a>

            {/* Resources Dropdown (About, Blog, Contact) */}
            <div
              ref={resourcesWrapperRef}
              className="relative flex items-center h-16"
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') openResources();
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') closeResourcesSoon();
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  closeResourcesNow();
                }
              }}
            >
              <button
                ref={resourcesTriggerRef}
                type="button"
                aria-expanded={resourcesOpen}
                aria-haspopup="true"
                aria-controls="resources-dropdown-menu"
                onClick={() => setResourcesOpen((prev) => !prev)}
                className={`group inline-flex items-center gap-1 whitespace-nowrap py-1 text-xs lg:text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md ${
                  isResourceActive || resourcesOpen
                    ? 'text-[#0B192C] dark:text-white font-semibold'
                    : 'text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white'
                }`}
              >
                <span className="link-underline">Resources</span>
                <svg
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${resourcesOpen ? 'rotate-180 text-blue-600 dark:text-cyan-400' : 'opacity-70'}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <div
                id="resources-dropdown-menu"
                role="menu"
                aria-label="Resources"
                data-open={resourcesOpen ? '' : undefined}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') openResources();
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') closeResourcesSoon();
                }}
                className={`mega-menu-shell absolute top-full left-1/2 -translate-x-1/2 z-50 pt-2 w-48 ${
                  resourcesOpen ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <div
                  className={`mega-menu-panel rounded-2xl p-1.5 border overflow-hidden transition-colors ${
                    darkMode
                      ? 'bg-[#091122]/96 border-slate-700/80 shadow-[0_22px_50px_-14px_rgba(0,0,0,0.75),0_0_0_1px_rgba(56,189,248,0.1)]'
                      : 'bg-white/98 border-slate-200/95 shadow-[0_20px_48px_-16px_rgba(11,25,44,0.16)]'
                  }`}
                  style={{ backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)' }}
                >
                  <ul className="space-y-0.5">
                    {RESOURCE_LINKS.map((item) => {
                      const isActive = isResourceLinkActive(item.page);
                      return (
                        <li key={item.page} role="none">
                          <a
                            role="menuitem"
                            href={pathFor(item.page)}
                            tabIndex={resourcesOpen ? 0 : -1}
                            aria-current={isActive ? 'page' : undefined}
                            onClick={linkClick(() => {
                              closeResourcesNow();
                              navigate(item.page);
                            })}
                            className={`group flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                              isActive
                                ? darkMode
                                  ? 'bg-slate-800/95 border-cyan-400/35 text-white'
                                  : 'bg-slate-100/95 border-slate-200/90 text-[#0B192C]'
                                : darkMode
                                  ? 'border-transparent text-slate-300 hover:bg-slate-800/70 hover:text-white'
                                  : 'border-transparent text-[#334155] hover:bg-slate-50 hover:text-[#0B192C]'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${item.iconBox} ${item.iconText}`}
                              >
                                <LucideIcon name={item.icon} className="w-3.5 h-3.5" />
                              </span>
                              <span
                                className="text-xs sm:text-[13px] font-semibold truncate"
                                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                              >
                                {item.label}
                              </span>
                            </span>

                            <LucideIcon
                              name="chevron-right"
                              className={`w-3.5 h-3.5 shrink-0 transition-all duration-150 ${
                                isActive
                                  ? darkMode
                                    ? 'text-cyan-400 opacity-100'
                                    : 'text-blue-600 opacity-100'
                                  : 'text-slate-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
                              }`}
                            />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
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
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
        className={`fixed inset-x-0 top-16 bottom-0 z-40 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md transition-all duration-300 ease-in-out md:hidden flex flex-col justify-between overflow-y-auto ${
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
        style={{
          boxShadow: mobileMenuOpen
            ? '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
            : 'none',
        }}
      >
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col justify-between h-full min-h-max">
          <div className="flex flex-col gap-2">
            {/* Work */}
            <a
              href={pathFor('work')}
              onClick={linkClick(() => {
                setMobileMenuOpen(false);
                navigate('work');
              })}
              className={`text-lg sm:text-xl font-medium text-left px-4 py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-between min-h-[48px] ${
                currentPage === 'work'
                  ? 'bg-slate-100 dark:bg-slate-800/90 text-[#0B192C] dark:text-white font-semibold shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-[#0B192C] dark:hover:text-white'
              }`}
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span>Work</span>
              {currentPage === 'work' && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B192C] dark:bg-sky-400" />
              )}
            </a>

            {/* Mobile Services accordion (unchanged) */}
            <MobileServicesAccordion
              open={mobileServicesOpen}
              onToggle={() => setMobileServicesOpen((prev) => !prev)}
              isActivePage={currentPage === 'services'}
              navigate={navigate}
              closeDrawer={() => setMobileMenuOpen(false)}
            />

            {/* Automations */}
            <a
              href={pathFor('automations')}
              onClick={linkClick(() => {
                setMobileMenuOpen(false);
                navigate('automations');
              })}
              className={`text-lg sm:text-xl font-medium text-left px-4 py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-between min-h-[48px] ${
                currentPage === 'automations'
                  ? 'bg-slate-100 dark:bg-slate-800/90 text-[#0B192C] dark:text-white font-semibold shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-[#0B192C] dark:hover:text-white'
              }`}
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span>Automations</span>
              {currentPage === 'automations' && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B192C] dark:bg-sky-400" />
              )}
            </a>

            {/* Mobile Resources accordion (About, Blog, Contact) */}
            <div>
              <button
                type="button"
                onClick={() => setMobileResourcesOpen((prev) => !prev)}
                aria-expanded={mobileResourcesOpen}
                aria-controls="mobile-resources-accordion"
                className={`w-full text-lg sm:text-xl font-medium text-left px-4 py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-between min-h-[48px] ${
                  isResourceActive
                    ? 'bg-slate-100 dark:bg-slate-800/90 text-[#0B192C] dark:text-white font-semibold shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-[#0B192C] dark:hover:text-white'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <span>Resources</span>
                <svg
                  className={`w-5 h-5 transition-transform duration-200 ${mobileResourcesOpen ? 'rotate-180' : ''}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                id="mobile-resources-accordion"
                className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  mobileResourcesOpen ? 'grid-rows-[1fr] opacity-100 mt-1' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden" inert={!mobileResourcesOpen}>
                  <ul className="pl-3 pr-1 pb-1.5 space-y-1">
                    {RESOURCE_LINKS.map((item) => {
                      const isActive = isResourceLinkActive(item.page);
                      return (
                        <li key={item.page}>
                          <a
                            href={pathFor(item.page)}
                            aria-current={isActive ? 'page' : undefined}
                            onClick={linkClick(() => {
                              setMobileMenuOpen(false);
                              setMobileResourcesOpen(false);
                              navigate(item.page);
                            })}
                            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                              isActive
                                ? 'bg-slate-100 dark:bg-slate-800/90 text-[#0B192C] dark:text-white font-semibold'
                                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-[#0B192C] dark:hover:text-white'
                            }`}
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                          >
                            <span
                              className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${item.iconBox} ${item.iconText}`}
                            >
                              <LucideIcon name={item.icon} className="w-3.5 h-3.5" />
                            </span>
                            <span>{item.label}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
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
