import React, { useState } from 'react';
import { pathFor, linkClick } from '../../lib/links';
import { selectServiceCategory, hashForCategoryId } from '../../lib/serviceNav';
import type { Page } from '../../data/site';
import {
  SERVICE_CATEGORIES,
  CATEGORY_THEME_STYLES,
  type ServiceCategory,
  type DetailedServiceItem,
} from '../../data/servicesData';
import { LucideIcon } from '../services/ServiceIcons';

/**
 * Curated subset of service IDs per category shown in the Navbar Mega Menu so the
 * dropdown stays compact, scannable, and comfortably inside desktop viewports while
 * reusing the single source of truth from src/data/servicesData.ts.
 */
const MEGA_MENU_SERVICE_IDS: Record<string, string[]> = {
  'web-software': [
    'custom-website-dev',
    'fullstack-web-apps',
    'saas-platform-dev',
    'ecommerce-dev',
    'custom-admin-dashboards',
  ],
  'ai-automation': [
    'ai-receptionist',
    'ai-appointment-booking',
    'ai-customer-support',
    'ai-lead-generation',
    'ai-email-automation',
    'ai-hiring-recruitment',
    'ai-workflow-automation',
  ],
  'crm-systems': [
    'custom-crm-dev',
    'business-management-systems',
    'customer-portals',
    'booking-scheduling',
  ],
  'digital-growth': [
    'technical-seo',
    'website-optimization',
    'landing-page-dev',
    'cro',
  ],
  'mobile-apps': [
    'android-app-dev',
    'ios-app-dev',
    'react-native-apps',
  ],
  'cloud-maintenance': [
    'firebase-dev',
    'third-party-api-integrations',
    'cloud-deployment',
    'website-maintenance',
  ],
};

function getCuratedServices(category: ServiceCategory): DetailedServiceItem[] {
  const allowedIds = MEGA_MENU_SERVICE_IDS[category.id];
  if (!allowedIds) return category.services.slice(0, 5);
  return allowedIds
    .map((id) => category.services.find((s) => s.id === id))
    .filter((s): s is DetailedServiceItem => Boolean(s));
}

interface ServicesMegaMenuProps {
  open: boolean;
  darkMode: boolean;
  navigate: (page: Page, id?: number) => void;
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function ServicesMegaMenu({
  open,
  darkMode,
  navigate,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: ServicesMegaMenuProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('ai-automation');

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? SERVICE_CATEGORIES[0];
  const activeServices = getCuratedServices(activeCategory);
  const activeTheme = CATEGORY_THEME_STYLES[activeCategory.theme];

  const handleServiceSelect = (categoryId: string) => {
    const slug = hashForCategoryId(categoryId);
    const basePath = pathFor('services');
    const targetUrl = `${basePath}#${slug}`;
    const alreadyOnServices =
      typeof window !== 'undefined' && window.location.pathname.replace(/\/$/, '') === basePath;

    selectServiceCategory(categoryId);
    onClose();

    if (alreadyOnServices) {
      if (typeof window !== 'undefined' && `${window.location.pathname}${window.location.hash}` !== targetUrl) {
        window.history.pushState({ page: 'services', category: categoryId }, '', targetUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('services');
      if (typeof window !== 'undefined') {
        window.history.replaceState({ page: 'services', category: categoryId }, '', targetUrl);
      }
    }
  };

  const handleViewAll = () => {
    const basePath = pathFor('services');
    const alreadyOnServices =
      typeof window !== 'undefined' && window.location.pathname.replace(/\/$/, '') === basePath;

    selectServiceCategory(null);
    onClose();

    if (alreadyOnServices) {
      if (typeof window !== 'undefined' && window.location.hash) {
        window.history.pushState({ page: 'services', category: null }, '', basePath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('services');
    }
  };

  return (
    <div
      id="services-mega-menu"
      role="region"
      aria-label="Explore WebSoul Services"
      data-open={open ? '' : undefined}
      className="mega-menu-shell absolute top-full left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 flex justify-center pointer-events-none"
    >
      <div
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') onMouseEnter();
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') onMouseLeave();
        }}
        className={`w-full max-w-[1040px] pt-2.5 ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
      <div
        className={`mega-menu-panel w-full rounded-2xl overflow-hidden border transition-colors ${
          darkMode
            ? 'bg-[#091122]/96 border-slate-700/75 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.8),0_0_0_1px_rgba(56,189,248,0.12)]'
            : 'bg-white/97 border-slate-200/95 shadow-[0_26px_65px_-18px_rgba(11,25,44,0.18),0_0_0_1px_rgba(15,23,42,0.04)]'
        }`}
        style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
      >
        {/* Top Neon Accent Hairline */}
        <div
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-500/80 to-violet-500/70 opacity-85"
          aria-hidden="true"
        />

        {/* Mega Menu Header Bar */}
        <div
          className={`flex items-center justify-between gap-4 px-5 lg:px-6 py-3.5 border-b ${
            darkMode ? 'border-slate-800/90 bg-slate-900/55' : 'border-slate-100 bg-slate-50/75'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-cyan-500 dark:bg-cyan-400 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.75)]" />
            <span
              className={`text-[11px] font-mono-tech font-semibold uppercase tracking-[0.16em] truncate ${
                darkMode ? 'text-slate-200' : 'text-[#0B192C]'
              }`}
            >
              EXPLORE WEBSOUL SERVICES
            </span>
          </div>

          <a
            href={pathFor('services')}
            tabIndex={open ? 0 : -1}
            onClick={linkClick(handleViewAll)}
            className={`group inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 px-3 py-1.5 rounded-lg border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
              darkMode
                ? 'text-cyan-300 bg-cyan-500/10 border-cyan-400/25 hover:bg-cyan-500/20 hover:border-cyan-400/50'
                : 'text-[#0B192C] bg-white border-slate-200 hover:border-blue-500/40 hover:text-blue-700 shadow-2xs'
            }`}
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <span>View All Services</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </a>
        </div>

        {/* Main Split Content: Left 6-Category Rail + Right Compact Service Cards Grid */}
        <div className="grid grid-cols-12 min-h-[360px] max-h-[calc(100vh-8.5rem)] overflow-y-auto">
          {/* Left Category Sidebar */}
          <div
            className={`col-span-4 lg:col-span-4 p-3 lg:p-3.5 border-r flex flex-col justify-between gap-2 ${
              darkMode ? 'border-slate-800/90 bg-[#070D1B]/75' : 'border-slate-100 bg-slate-50/55'
            }`}
          >
            <div className="space-y-1" role="tablist" aria-label="Service categories">
              {SERVICE_CATEGORIES.map((category) => {
                const isSelected = category.id === activeCategory.id;
                const catTheme = CATEGORY_THEME_STYLES[category.theme];
                const curatedCount = getCuratedServices(category).length;

                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    tabIndex={open ? 0 : -1}
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveCategoryId(category.id)}
                    onFocus={() => setActiveCategoryId(category.id)}
                    onClick={() => handleServiceSelect(category.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all duration-200 flex items-center gap-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                      isSelected
                        ? darkMode
                          ? 'bg-slate-800/90 border-cyan-400/35 shadow-[0_0_20px_-10px_rgba(34,211,238,0.45)]'
                          : 'bg-white border-blue-200/90 shadow-xs'
                        : darkMode
                          ? 'border-transparent hover:bg-slate-800/50 hover:border-slate-700/70'
                          : 'border-transparent hover:bg-white/80 hover:border-slate-200/70'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${catTheme.iconBox} ${catTheme.iconText}`}
                    >
                      <LucideIcon name={category.icon} className="w-4 h-4" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-[10px] font-mono-tech font-semibold ${
                            isSelected
                              ? darkMode
                                ? 'text-cyan-400'
                                : 'text-blue-600'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {category.number}
                        </span>
                        <span
                          className={`text-xs font-bold truncate ${
                            isSelected
                              ? darkMode
                                ? 'text-white'
                                : 'text-[#0B192C]'
                              : darkMode
                                ? 'text-slate-300 group-hover:text-white'
                                : 'text-slate-700 group-hover:text-[#0B192C]'
                          }`}
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {category.shortName}
                        </span>
                        {category.featured && (
                          <span className="text-[9px] font-mono-tech uppercase px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25 shrink-0">
                            AI
                          </span>
                        )}
                      </div>
                      <div
                        className={`text-[10px] truncate mt-0.5 ${
                          darkMode ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {curatedCount} core services
                      </div>
                    </div>

                    <LucideIcon
                      name="chevron-right"
                      className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? darkMode
                            ? 'text-cyan-400 translate-x-0.5'
                            : 'text-blue-600 translate-x-0.5'
                          : 'text-slate-400 opacity-0 group-hover:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Bottom Consultation Shortcut inside sidebar */}
            <div
              className={`mt-2 p-3 rounded-xl border ${
                darkMode
                  ? 'bg-gradient-to-br from-cyan-500/10 to-violet-500/10 border-cyan-500/20'
                  : 'bg-gradient-to-br from-blue-50/90 to-cyan-50/70 border-blue-200/70'
              }`}
            >
              <div
                className={`text-[11px] font-bold mb-0.5 ${
                  darkMode ? 'text-white' : 'text-[#0B192C]'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Need a custom solution?
              </div>
              <p
                className={`text-[10px] leading-snug mb-2 ${
                  darkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                Share your workflow and get a tailored roadmap within 24h.
              </p>
              <a
                href={pathFor('contact')}
                tabIndex={open ? 0 : -1}
                onClick={linkClick(() => {
                  onClose();
                  navigate('contact');
                })}
                className={`inline-flex items-center gap-1 text-[11px] font-semibold transition-colors ${
                  darkMode
                    ? 'text-cyan-300 hover:text-cyan-200'
                    : 'text-blue-700 hover:text-blue-800'
                }`}
              >
                <span>Discuss Your Project</span>
                <LucideIcon name="arrow-right" className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right Panel: Compact Service Cards for Active Category */}
          <div className="col-span-8 lg:col-span-8 p-4 lg:p-5 flex flex-col justify-between">
            <div>
              {/* Active Category Header */}
              <div className="flex items-center justify-between gap-3 mb-3.5 pb-2.5 border-b border-slate-100 dark:border-slate-800/80">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono-tech uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border ${activeTheme.badge}`}
                    >
                      {activeCategory.number} · {activeCategory.name}
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-1 ${
                      darkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {activeCategory.tagline}
                  </p>
                </div>

                <a
                  href={`${pathFor('services')}#${hashForCategoryId(activeCategory.id)}`}
                  tabIndex={open ? 0 : -1}
                  onClick={linkClick(() => handleServiceSelect(activeCategory.id))}
                  className={`text-[11px] font-mono-tech font-semibold shrink-0 hover:underline ${activeTheme.linkText}`}
                >
                  Open section →
                </a>
              </div>

              {/* Compact 2-Column Service Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                {activeServices.map((service) => (
                  <a
                    key={service.id}
                    href={`${pathFor('services')}#${hashForCategoryId(activeCategory.id)}`}
                    tabIndex={open ? 0 : -1}
                    onClick={linkClick(() => handleServiceSelect(activeCategory.id))}
                    style={
                      {
                        '--mega-accent': activeCategory.accentHex,
                      } as React.CSSProperties
                    }
                    className={`mega-svc-card group flex items-start gap-3 p-3 rounded-xl border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                      darkMode
                        ? 'bg-slate-900/70 border-slate-800/90 hover:bg-slate-800/85'
                        : 'bg-slate-50/70 border-slate-200/75 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105 ${activeTheme.iconBox} ${activeTheme.iconText}`}
                    >
                      <LucideIcon name={service.icon} className="w-4 h-4" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-bold leading-snug truncate transition-colors ${
                            darkMode
                              ? 'text-slate-100 group-hover:text-cyan-300'
                              : 'text-[#0B192C] group-hover:text-blue-700'
                          }`}
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {service.name}
                        </span>
                        <LucideIcon
                          name="arrow-right"
                          className={`w-3.5 h-3.5 shrink-0 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 ${activeTheme.iconText}`}
                        />
                      </div>
                      <p
                        className={`text-[11px] leading-snug mt-0.5 line-clamp-1 ${
                          darkMode ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {service.summary}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Bottom Quick Case Studies Strip */}
            <div
              className={`mt-4 pt-3 border-t flex flex-wrap items-center justify-between gap-2 ${
                darkMode ? 'border-slate-800/90' : 'border-slate-100'
              }`}
            >
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`text-[10px] font-mono-tech uppercase tracking-wider font-semibold ${
                    darkMode ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  Live Case Studies:
                </span>
                {(
                  [
                    ['ai-hiring-agent', 'AI Hiring Agent'],
                    ['hospital-ai', 'Hospital AI'],
                    ['payloadpipe', 'PayloadPipe'],
                  ] as [Page, string][]
                ).map(([page, label]) => (
                  <a
                    key={page}
                    href={pathFor(page)}
                    tabIndex={open ? 0 : -1}
                    onClick={linkClick(() => {
                      onClose();
                      navigate(page);
                    })}
                    className={`text-[11px] font-mono-tech px-2 py-0.5 rounded-md border transition-colors ${
                      darkMode
                        ? 'bg-slate-800/80 border-slate-700/80 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300'
                        : 'bg-slate-100 border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-700'
                    }`}
                  >
                    {label}
                  </a>
                ))}
              </div>

              <a
                href={pathFor('automations')}
                tabIndex={open ? 0 : -1}
                onClick={linkClick(() => {
                  onClose();
                  navigate('automations');
                })}
                className={`text-[11px] font-mono-tech font-medium hover:underline ${
                  darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-[#0B192C]'
                }`}
              >
                All Automations →
              </a>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

interface MobileServicesAccordionProps {
  open: boolean;
  onToggle: () => void;
  isActivePage: boolean;
  navigate: (page: Page, id?: number) => void;
  closeDrawer: () => void;
}

export function MobileServicesAccordion({
  open,
  onToggle,
  isActivePage,
  navigate,
  closeDrawer,
}: MobileServicesAccordionProps) {
  const [expandedCategoryId, setExpandedCategoryId] = useState<string | null>('ai-automation');

  const handleSelect = (categoryId: string) => {
    const slug = hashForCategoryId(categoryId);
    const basePath = pathFor('services');
    const targetUrl = `${basePath}#${slug}`;
    const alreadyOnServices =
      typeof window !== 'undefined' && window.location.pathname.replace(/\/$/, '') === basePath;

    selectServiceCategory(categoryId);
    closeDrawer();

    if (alreadyOnServices) {
      if (typeof window !== 'undefined' && `${window.location.pathname}${window.location.hash}` !== targetUrl) {
        window.history.pushState({ page: 'services', category: categoryId }, '', targetUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('services');
      if (typeof window !== 'undefined') {
        window.history.replaceState({ page: 'services', category: categoryId }, '', targetUrl);
      }
    }
  };

  const handleViewAllMobile = () => {
    const basePath = pathFor('services');
    const alreadyOnServices =
      typeof window !== 'undefined' && window.location.pathname.replace(/\/$/, '') === basePath;

    selectServiceCategory(null);
    closeDrawer();

    if (alreadyOnServices) {
      if (typeof window !== 'undefined' && window.location.hash) {
        window.history.pushState({ page: 'services', category: null }, '', basePath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('services');
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="mobile-services-accordion"
        className={`w-full text-lg sm:text-xl font-medium text-left px-4 py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-between min-h-[48px] ${
          isActivePage
            ? 'bg-slate-100 dark:bg-slate-800/90 text-[#0B192C] dark:text-white font-semibold shadow-xs'
            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-[#0B192C] dark:hover:text-white'
        }`}
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        <span>Services</span>
        <svg
          className={`w-5 h-5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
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
        id="mobile-services-accordion"
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'grid-rows-[1fr] opacity-100 mt-1.5' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="pl-2 pr-1 pb-2 space-y-1.5">
            {/* View All Services Link */}
            <a
              href={pathFor('services')}
              onClick={linkClick(handleViewAllMobile)}
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono-tech font-semibold text-blue-700 dark:text-cyan-300 bg-blue-50/80 dark:bg-cyan-500/10 border border-blue-200/70 dark:border-cyan-400/25"
            >
              <span>EXPLORE ALL SERVICES</span>
              <span aria-hidden="true">↗</span>
            </a>

            {/* Nested 6 Categories */}
            {SERVICE_CATEGORIES.map((category) => {
              const isCatOpen = expandedCategoryId === category.id;
              const catTheme = CATEGORY_THEME_STYLES[category.theme];
              const curated = getCuratedServices(category);

              return (
                <div
                  key={category.id}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isCatOpen}
                    onClick={() =>
                      setExpandedCategoryId(isCatOpen ? null : category.id)
                    }
                    className="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2.5 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${catTheme.iconBox} ${catTheme.iconText}`}
                      >
                        <LucideIcon name={category.icon} className="w-3.5 h-3.5" />
                      </span>
                      <div className="min-w-0">
                        <span
                          className="text-sm font-semibold text-[#0B192C] dark:text-slate-100 block truncate"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {category.shortName}
                        </span>
                      </div>
                    </div>
                    <svg
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isCatOpen ? 'rotate-180' : ''
                      }`}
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
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ${
                      isCatOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden" inert={!isCatOpen}>
                      <div className="px-2.5 pb-2.5 pt-1 space-y-1 border-t border-slate-200/70 dark:border-slate-800">
                        {curated.map((service) => (
                          <a
                            key={service.id}
                            href={`${pathFor('services')}#${hashForCategoryId(category.id)}`}
                            onClick={linkClick(() => handleSelect(category.id))}
                            className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800/80 hover:text-[#0B192C] dark:hover:text-white transition-colors"
                          >
                            <LucideIcon
                              name={service.icon}
                              className={`w-3.5 h-3.5 shrink-0 ${catTheme.iconText}`}
                            />
                            <span className="truncate font-medium">{service.name}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
