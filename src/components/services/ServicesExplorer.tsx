import React, { useState, useEffect } from 'react';
import { pathFor, linkClick } from '../../lib/links';
import type { Page } from '../../data/site';
import {
  SERVICE_CATEGORIES,
  CATEGORY_THEME_STYLES,
  type DetailedServiceItem,
  type ServiceCategory,
} from '../../data/servicesData';
import { LucideIcon } from './ServiceIcons';

interface ServicesExplorerProps {
  navigate: (page: Page, id?: number) => void;
  activeCategoryId: string;
  onSelectCategory: (id: string) => void;
  showAllCategories?: boolean;
}

export function ServicesExplorer({
  navigate,
  activeCategoryId,
  onSelectCategory,
  showAllCategories = false,
}: ServicesExplorerProps) {
  const [selectedService, setSelectedService] = useState<{
    service: DetailedServiceItem;
    category: ServiceCategory;
  } | null>(null);

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? SERVICE_CATEGORIES[0];
  const theme = CATEGORY_THEME_STYLES[activeCategory.theme];

  // Close service detail modal on Escape and prevent background scroll while open
  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedService]);

  return (
    <section
      id="service-architecture"
      className="py-8 sm:py-10 lg:py-12 scroll-mt-20 bg-white dark:bg-[#0B1120] transition-colors duration-300"
      aria-labelledby="services-explorer-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {showAllCategories ? (
          /* Main /services Overview: Unified All-Services Banner + 6 Core Service Cards */
          <div id="panel-all-services">
            {/* Unified All-Services Banner */}
            <div className="rounded-2xl p-4 sm:p-6 mb-5 sm:mb-6 border border-slate-200/90 dark:border-slate-800 bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-violet-500/8 dark:from-cyan-500/12 dark:via-blue-500/6 dark:to-violet-500/10 bg-slate-50/60 dark:bg-slate-900/65 relative overflow-hidden">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
                <div className="flex items-start gap-4 max-w-3xl">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border flex items-center justify-center shrink-0 shadow-xs bg-cyan-50 border-cyan-200/80 text-cyan-700 dark:bg-cyan-500/12 dark:border-cyan-400/30 dark:text-cyan-400">
                    <LucideIcon name="layers" className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech font-semibold border bg-cyan-50 text-cyan-800 border-cyan-200/80 dark:bg-cyan-500/12 dark:text-cyan-300 dark:border-cyan-400/30">
                        All Services
                      </span>
                      <span className="text-xs font-mono-tech text-slate-500 dark:text-slate-400">
                        {SERVICE_CATEGORIES.length} core services
                      </span>
                    </div>
                    <h2
                      id="services-explorer-heading"
                      className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0B192C] dark:text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      All WebSoul Services
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm md:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                      From custom websites, SaaS platforms, and mobile apps to AI automation agents,
                      custom CRMs, technical SEO, and cloud infrastructure — explore our six core
                      engineering services built from scratch for real business growth.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                  <a
                    href={pathFor('contact')}
                    onClick={linkClick(() => navigate('contact'))}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#162d4f] dark:bg-blue-600 dark:hover:bg-blue-500 shadow-xs transition-colors cursor-pointer"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    <span>Build Your Custom Solution</span>
                    <LucideIcon name="arrow-right" className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* 6 Core Service Cards Grid (matching Navbar Services dropdown) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {SERVICE_CATEGORIES.map((category) => {
                const catTheme = CATEGORY_THEME_STYLES[category.theme];
                return (
                  <article
                    key={category.id}
                    style={
                      {
                        '--card-accent': category.accentHex,
                        '--card-accent-2': category.accentSecondaryHex,
                      } as React.CSSProperties
                    }
                    className="svc-card p-4 sm:p-5 flex flex-col justify-between h-full group"
                  >
                    <div>
                      {/* Compact Header: Icon + Service Name */}
                      <div className="flex items-center gap-3 mb-2.5">
                        <div
                          className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 ${catTheme.iconBox} ${catTheme.iconText}`}
                        >
                          <LucideIcon name={category.icon} className="w-4 h-4" />
                        </div>
                        <h3
                          className="text-base font-bold text-[#0B192C] dark:text-white leading-snug"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {category.shortName}
                        </h3>
                      </div>

                      {/* Short 2-line Summary */}
                      <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300/90 leading-relaxed line-clamp-2 mb-3.5">
                        {category.description}
                      </p>
                    </div>

                    {/* Compact Footer Interaction */}
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectCategory(category.id)}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md ${catTheme.linkText}`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        <span>Explore Service</span>
                        <LucideIcon
                          name="arrow-right"
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </button>

                      <a
                        href={pathFor('contact')}
                        onClick={linkClick(() => navigate('contact'))}
                        className="text-[11px] font-mono-tech font-medium text-slate-500 dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white transition-colors"
                      >
                        Request scope →
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          /* Active Category Banner & Services */
          <div id={`panel-${activeCategory.id}`}>
          <div
            className={`rounded-2xl p-4 sm:p-6 mb-5 sm:mb-6 border border-slate-200/90 dark:border-slate-800 bg-gradient-to-br ${theme.glowBg} bg-slate-50/60 dark:bg-slate-900/65 relative overflow-hidden`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
              <div className="flex items-start gap-4 max-w-3xl">
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border flex items-center justify-center shrink-0 shadow-xs ${theme.iconBox} ${theme.iconText}`}
                >
                  <LucideIcon name={activeCategory.icon} className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech font-semibold border ${theme.badge}`}
                    >
                      Category {activeCategory.number}
                    </span>
                    <span className="text-xs font-mono-tech text-slate-500 dark:text-slate-400">
                      {activeCategory.services.length} services
                    </span>
                  </div>
                  <h2
                    id="services-explorer-heading"
                    className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0B192C] dark:text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {activeCategory.name}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm md:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                    {activeCategory.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                <a
                  href={pathFor('contact')}
                  onClick={linkClick(() => navigate('contact'))}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#162d4f] dark:bg-blue-600 dark:hover:bg-blue-500 shadow-xs transition-colors cursor-pointer"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>Build Your Custom Solution</span>
                  <LucideIcon name="arrow-right" className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {activeCategory.services.map((service) => (
              <article
                key={service.id}
                style={
                  {
                    '--card-accent': activeCategory.accentHex,
                    '--card-accent-2': activeCategory.accentSecondaryHex,
                  } as React.CSSProperties
                }
                className={`svc-card p-4 sm:p-5 flex flex-col justify-between h-full group ${service.caseStudyRoute ? 'cursor-pointer' : ''}`}
              >
                <div>
                  {/* Compact Header: Icon + Title */}
                  <div className="flex items-center gap-3 mb-2.5">
                    <div
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 ${theme.iconBox} ${theme.iconText}`}
                    >
                      <LucideIcon name={service.icon} className="w-4 h-4" />
                    </div>
                    <h3
                      className="text-base font-bold text-[#0B192C] dark:text-white leading-snug"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {service.name}
                    </h3>
                  </div>

                  {/* Short 2-line Summary */}
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300/90 leading-relaxed line-clamp-2 mb-3.5">
                    {service.summary}
                  </p>
                </div>

                {/* Compact Footer Interaction */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-between gap-3">
                  {service.caseStudyRoute ? (
                    // Stretched link: the whole card opens this service's automation case study.
                    <a
                      href={pathFor(service.caseStudyRoute)}
                      onClick={linkClick(() => navigate(service.caseStudyRoute!))}
                      aria-label={`${service.name}: view case study`}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md after:absolute after:inset-0 after:content-[''] ${theme.linkText}`}
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      <span>Explore Service</span>
                      <LucideIcon name="arrow-right" className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedService({ service, category: activeCategory })}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md ${theme.linkText}`}
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      <span>Explore Service</span>
                      <LucideIcon name="arrow-right" className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  )}

                  {activeCategory.id !== 'ai-automation' && (
                    <a
                      href={pathFor('contact')}
                      onClick={linkClick(() => navigate('contact'))}
                      className="relative z-10 text-[11px] font-mono-tech font-medium text-slate-500 dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white transition-colors"
                    >
                      Request scope →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Quick Category Switcher Footer */}
          <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 text-center sm:text-left">
              Need a combined engagement across multiple categories? We scope integrated web, AI, and cloud roadmaps together.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              {(() => {
                const currentIdx = SERVICE_CATEGORIES.findIndex((c) => c.id === activeCategory.id);
                const nextCategory = SERVICE_CATEGORIES[(currentIdx + 1) % SERVICE_CATEGORIES.length];
                return (
                  <button
                    type="button"
                    onClick={() => onSelectCategory(nextCategory.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono-tech font-semibold text-[#0B192C] dark:text-slate-200 bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                  >
                    <span>Next: {nextCategory.number} · {nextCategory.shortName}</span>
                    <LucideIcon name="chevron-right" className="w-3.5 h-3.5" />
                  </button>
                );
              })()}
            </div>
          </div>
        </div>
        )}
      </div>

      {/* Accessible Service Detail Drawer / Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0E172A] border border-slate-200 dark:border-slate-700/90 shadow-2xl p-6 sm:p-7 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${CATEGORY_THEME_STYLES[selectedService.category.theme].iconBox
                    } ${CATEGORY_THEME_STYLES[selectedService.category.theme].iconText}`}
                >
                  <LucideIcon name={selectedService.service.icon} className="w-6 h-6" />
                </div>
                <div>
                  <span
                    className={`inline-block text-[10px] font-mono-tech uppercase tracking-wider px-2 py-0.5 rounded-full border mb-1.5 ${CATEGORY_THEME_STYLES[selectedService.category.theme].badge
                      }`}
                  >
                    {selectedService.category.number} · {selectedService.category.name}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="text-xl sm:text-2xl font-bold text-[#0B192C] dark:text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {selectedService.service.name}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="p-2 rounded-lg text-slate-500 hover:text-[#0B192C] dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <LucideIcon name="x" className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed mb-5">
              {selectedService.service.summary}
            </p>

            <div className="space-y-4 mb-6">
              <div className="rounded-xl p-4 bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800">
                <div className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-1.5">
                  Business Problem Solved
                </div>
                <p className="text-xs sm:text-sm text-[#0B192C] dark:text-slate-200 leading-relaxed">
                  {selectedService.service.problemSolved}
                </p>
              </div>

              <div>
                <div className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2">
                  Key Benefits
                </div>
                <ul className="space-y-2">
                  {selectedService.service.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] dark:text-slate-300">
                      <LucideIcon
                        name="check-circle"
                        className={`w-4 h-4 mt-0.5 shrink-0 ${CATEGORY_THEME_STYLES[selectedService.category.theme].bullet
                          }`}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2">
                  Typical Deliverables
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedService.service.deliverables.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono-tech bg-slate-100 dark:bg-slate-800/90 text-[#0B192C] dark:text-slate-200 border border-slate-200/80 dark:border-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-[#0B192C] dark:text-slate-200">Best suited for: </span>
                {selectedService.service.idealFor}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <a
                href={pathFor('contact')}
                onClick={linkClick(() => {
                  setSelectedService(null);
                  navigate('contact');
                })}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-[#0B192C] hover:bg-[#162d4f] dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors cursor-pointer"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <span>Discuss This Service</span>
                <LucideIcon name="arrow-right" className="w-4 h-4" />
              </a>
              {selectedService.service.caseStudyRoute && (
                <a
                  href={pathFor(selectedService.service.caseStudyRoute)}
                  onClick={linkClick(() => {
                    const target = selectedService.service.caseStudyRoute!;
                    setSelectedService(null);
                    navigate(target);
                  })}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl font-semibold text-sm text-[#0B192C] dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>{selectedService.service.caseStudyLabel || 'View Case Study'}</span>
                  <LucideIcon name="external-link" className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
