import React, { useState, useEffect } from 'react';
import { pathFor, linkClick } from '../../lib/links';
import type { Page } from '../../data/site';
import {
  SERVICE_CATEGORIES,
  CATEGORY_THEME_STYLES,
  type DetailedServiceItem,
  type ServiceCategory,
} from '../../data/servicesData';
import { Reveal } from '../../motion';
import { LucideIcon } from './ServiceIcons';

interface ServicesExplorerProps {
  navigate: (page: Page, id?: number) => void;
  activeCategoryId: string;
  onSelectCategory: (id: string) => void;
}

export function ServicesExplorer({
  navigate,
  activeCategoryId,
  onSelectCategory,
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
      className="py-16 sm:py-20 lg:py-24 scroll-mt-20 bg-white dark:bg-[#0B1120] transition-colors duration-300"
      aria-labelledby="services-explorer-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-700 dark:text-cyan-400 font-semibold block mb-2.5">
                Service Architecture · 01 — 06
              </span>
              <h2
                id="services-explorer-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Six Engineering Disciplines. One Unified Team.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-slate-400 leading-relaxed">
                Explore each practice area below. Select any service card to inspect the business
                problem it solves, expected deliverables, and how we implement it.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono-tech text-slate-500 dark:text-slate-400 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                {SERVICE_CATEGORIES.reduce((acc, c) => acc + c.services.length, 0)} Specialized Capabilities
              </span>
            </div>
          </div>
        </Reveal>

        {/* Category Tabs Bar */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="svc-no-scrollbar flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-2 mb-8 sm:mb-10 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory.id;
            const catTheme = CATEGORY_THEME_STYLES[category.theme];
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${category.id}`}
                onClick={() => onSelectCategory(category.id)}
                className={`group shrink-0 inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                  isActive
                    ? `${catTheme.tabActive} shadow-md`
                    : 'bg-slate-50/90 dark:bg-slate-900/80 text-[#334155] dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-white dark:hover:bg-slate-800/80'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <span
                  className={`font-mono-tech text-[11px] ${
                    isActive ? 'opacity-90' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {category.number}
                </span>
                <LucideIcon
                  name={category.icon}
                  className={`w-4 h-4 shrink-0 ${isActive ? '' : catTheme.iconText}`}
                />
                <span>{category.shortName}</span>
                {category.featured && (
                  <span
                    className={`text-[10px] font-mono-tech uppercase px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? 'bg-white/20 text-current'
                        : 'bg-cyan-500/12 text-cyan-700 dark:text-cyan-300'
                    }`}
                  >
                    Featured
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Category Banner */}
        <div
          id={`panel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory.id}`}
        >
          <div
            className={`rounded-2xl p-5 sm:p-7 mb-7 sm:mb-9 border border-slate-200/90 dark:border-slate-800 bg-gradient-to-br ${theme.glowBg} bg-slate-50/60 dark:bg-slate-900/65 relative overflow-hidden`}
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
                  <h3
                    className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0B192C] dark:text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {activeCategory.name}
                  </h3>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {activeCategory.services.map((service) => (
              <article
                key={service.id}
                style={
                  {
                    '--card-accent': activeCategory.accentHex,
                    '--card-accent-2': activeCategory.accentSecondaryHex,
                  } as React.CSSProperties
                }
                className="svc-card p-5 sm:p-6 flex flex-col justify-between h-full group"
              >
                <div>
                  {/* Icon + category tag */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 ${theme.iconBox} ${theme.iconText}`}
                    >
                      <LucideIcon name={service.icon} className="w-5 h-5" />
                    </div>
                    {service.caseStudyRoute && (
                      <a
                        href={pathFor(service.caseStudyRoute)}
                        onClick={linkClick(() => navigate(service.caseStudyRoute!))}
                        className="inline-flex items-center gap-1 text-[11px] font-mono-tech font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 hover:text-[#0B192C] dark:hover:text-cyan-300 border border-slate-200/80 dark:border-slate-700 transition-colors"
                      >
                        <span>Proven build</span>
                        <LucideIcon name="external-link" className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  {/* Title & What it does */}
                  <h4
                    className="text-lg font-bold text-[#0B192C] dark:text-white mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {service.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300/90 leading-relaxed mb-4">
                    {service.summary}
                  </p>

                  {/* Business Problem Solved */}
                  <div className="rounded-xl p-3 bg-slate-50/90 dark:bg-slate-900/75 border border-slate-200/70 dark:border-slate-800/90 mb-4">
                    <div className="text-[10px] font-mono-tech uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-1">
                      Problem Solved
                    </div>
                    <p className="text-xs text-[#334155] dark:text-slate-300 leading-relaxed">
                      {service.problemSolved}
                    </p>
                  </div>

                  {/* Key Benefits */}
                  <ul className="space-y-2 mb-5">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#334155] dark:text-slate-300">
                        <LucideIcon
                          name="check-circle"
                          className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${theme.bullet}`}
                        />
                        <span className="leading-snug">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer Interaction */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedService({ service, category: activeCategory })}
                    className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md ${theme.linkText}`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    <span>Explore Service</span>
                    <LucideIcon name="arrow-right" className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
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
            ))}
          </div>

          {/* Quick Category Switcher Footer */}
          <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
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
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${
                    CATEGORY_THEME_STYLES[selectedService.category.theme].iconBox
                  } ${CATEGORY_THEME_STYLES[selectedService.category.theme].iconText}`}
                >
                  <LucideIcon name={selectedService.service.icon} className="w-6 h-6" />
                </div>
                <div>
                  <span
                    className={`inline-block text-[10px] font-mono-tech uppercase tracking-wider px-2 py-0.5 rounded-full border mb-1.5 ${
                      CATEGORY_THEME_STYLES[selectedService.category.theme].badge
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
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          CATEGORY_THEME_STYLES[selectedService.category.theme].bullet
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
