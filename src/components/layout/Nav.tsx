import React, { useState, useEffect, useRef } from 'react';
import { pathFor, linkClick } from '../../lib/links';
import { selectServiceCategory } from '../../lib/serviceNav';
import { type Page } from '../../data/site';
import { ThemeToggle } from './ThemeToggle';
import { HeaderLogo } from './Logo';
import { ServicesMegaMenu, MobileServicesAccordion } from './ServicesMegaMenu';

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
  // Hover intent: a short grace period so moving diagonally from navbar to mega menu never flickers.
  const closeTimer = useRef<number | undefined>(undefined);
  const servicesTriggerRef = useRef<HTMLButtonElement | null>(null);
  const servicesWrapperRef = useRef<HTMLDivElement | null>(null);

  const openServices = () => {
    window.clearTimeout(closeTimer.current);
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
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    setServicesOpen(false);
  }, [currentPage]);

  // Close desktop Mega Menu on Escape, outside click, or route change.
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

  const navLinks: { page: Page; label: string }[] = [
    { page: 'work', label: 'Work' },
    { page: 'automations', label: 'Automations' },
    { page: 'about', label: 'About' },
    { page: 'blog', label: 'Blog' },
    { page: 'contact', label: 'Contact' },
  ];

  const navLinkClass = (isActive: boolean) => `text-xs lg:text-sm transition-colors cursor-pointer link-underline ${isActive ? 'text-[#0B192C] dark:text-white font-semibold' : 'text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white'}`;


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

            {/* Services Mega Menu */}
            <div
              ref={servicesWrapperRef}
              className="flex items-center h-16"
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
                navigate={navigate}
                onClose={closeServicesNow}
                onMouseEnter={openServices}
                onMouseLeave={closeServicesSoon}
              />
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
            <MobileServicesAccordion
              open={mobileServicesOpen}
              onToggle={() => setMobileServicesOpen((prev) => !prev)}
              isActivePage={currentPage === 'services'}
              navigate={navigate}
              closeDrawer={() => setMobileMenuOpen(false)}
            />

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
