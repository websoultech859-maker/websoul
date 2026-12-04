import React, { useState, useEffect, useRef } from 'react';
import { pathFor, linkClick } from '../../lib/links';
import { type Page } from '../../data/site';
import { ThemeToggle } from './ThemeToggle';
import { HeaderLogo } from './Logo';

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
