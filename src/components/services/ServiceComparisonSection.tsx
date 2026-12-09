import { pathFor, linkClick } from '../../lib/links';
import type { Page } from '../../data/site';
import { CATEGORY_THEME_STYLES } from '../../data/servicesData';
import { SERVICE_COMPARISONS } from '../../data/servicePageUpgrades';
import { Reveal } from '../../motion';
import { LucideIcon } from './ServiceIcons';

interface ServiceComparisonSectionProps {
  categoryId: string;
  navigate: (page: Page, id?: number) => void;
}

export function ServiceComparisonSection({
  categoryId,
  navigate,
}: ServiceComparisonSectionProps) {
  const config = SERVICE_COMPARISONS[categoryId] ?? SERVICE_COMPARISONS['ai-automation'];
  const theme = CATEGORY_THEME_STYLES[config.theme];

  return (
    <section
      id="service-comparison"
      className="py-10 sm:py-12 lg:py-14 bg-white dark:bg-[#0B1120] transition-colors duration-300"
      aria-labelledby="service-comparison-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal>
          <div className="max-w-2xl mx-auto text-center mb-6 sm:mb-8">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech uppercase tracking-widest font-semibold border mb-2 ${theme.badge}`}
            >
              <LucideIcon name="shield-check" className="w-3 h-3" />
              <span>{config.eyebrow}</span>
            </span>
            <h2
              id="service-comparison-heading"
              className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0B192C] dark:text-white tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {config.heading}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
              {config.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Desktop & Tablet 3-Column Comparison Matrix */}
        <Reveal>
          <div className="hidden md:block rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0E1629] shadow-lg">
            {/* Table Column Headers */}
            <div className="grid grid-cols-12 border-b border-slate-200/90 dark:border-slate-800">
              <div className="col-span-3 p-3.5 lg:p-4 bg-slate-50/80 dark:bg-slate-900/60 flex items-end">
                <span className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                  Capability
                </span>
              </div>

              <div className="col-span-3 p-3.5 lg:p-4 border-l border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/35">
                <span className="inline-block text-[10px] font-mono-tech uppercase tracking-wider text-rose-700 dark:text-rose-400 font-semibold mb-0.5">
                  Manual / Legacy
                </span>
                <h3
                  className="text-xs lg:text-sm font-bold text-[#0B192C] dark:text-slate-200"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {config.columns.traditional.title}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                  {config.columns.traditional.subtitle}
                </p>
              </div>

              <div className="col-span-3 p-3.5 lg:p-4 border-l border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/35">
                <span className="inline-block text-[10px] font-mono-tech uppercase tracking-wider text-amber-700 dark:text-amber-400 font-semibold mb-0.5">
                  Compromise
                </span>
                <h3
                  className="text-xs lg:text-sm font-bold text-[#0B192C] dark:text-slate-200"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {config.columns.compromise.title}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                  {config.columns.compromise.subtitle}
                </p>
              </div>

              {/* Highlighted WebSoul Column Header */}
              <div className="col-span-3 p-3.5 lg:p-4 border-l-2 border-cyan-500/70 dark:border-cyan-400/70 bg-gradient-to-br from-[#0B192C] to-[#13294B] dark:from-cyan-500/15 dark:to-violet-500/15 text-white relative">
                <span className="inline-flex items-center gap-1 text-[9px] font-mono-tech uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 border border-cyan-400/35 font-semibold mb-1">
                  ★ {config.columns.websoul.badge}
                </span>
                <h3
                  className="text-xs lg:text-sm font-bold !text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {config.columns.websoul.title}
                </h3>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                  {config.columns.websoul.subtitle}
                </p>
              </div>
            </div>

            {/* Comparison Feature Rows */}
            <div className="divide-y divide-slate-200/80 dark:divide-slate-800/90">
              {config.rows.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-12 group hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors"
                >
                  <div className="col-span-3 px-3.5 py-2.5 lg:px-4 lg:py-3 flex items-center gap-2.5">
                    <span
                      className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${theme.iconBox} ${theme.iconText}`}
                    >
                      <LucideIcon name={row.icon} className="w-3.5 h-3.5" />
                    </span>
                    <span
                      className="text-xs font-bold text-[#0B192C] dark:text-white leading-snug"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {row.feature}
                    </span>
                  </div>

                  <div className="col-span-3 px-3.5 py-2.5 lg:px-4 lg:py-3 border-l border-slate-200/80 dark:border-slate-800 flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 rounded-full bg-rose-50 dark:bg-rose-500/12 text-rose-600 dark:text-rose-400 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                    >
                      ✕
                    </span>
                    <span className="text-[11px] lg:text-xs text-slate-600 dark:text-slate-400 leading-snug">
                      {row.traditional}
                    </span>
                  </div>

                  <div className="col-span-3 px-3.5 py-2.5 lg:px-4 lg:py-3 border-l border-slate-200/80 dark:border-slate-800 flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 rounded-full bg-amber-50 dark:bg-amber-500/12 text-amber-700 dark:text-amber-400 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                    >
                      ~
                    </span>
                    <span className="text-[11px] lg:text-xs text-slate-600 dark:text-slate-400 leading-snug">
                      {row.compromise}
                    </span>
                  </div>

                  <div className="col-span-3 px-3.5 py-2.5 lg:px-4 lg:py-3 border-l-2 border-cyan-500/70 dark:border-cyan-400/70 bg-cyan-50/55 dark:bg-cyan-500/[0.06] flex items-start gap-2">
                    <LucideIcon
                      name="check-circle"
                      className="w-3.5 h-3.5 text-emerald-600 dark:text-cyan-400 shrink-0 mt-0.5"
                    />
                    <span className="text-[11px] lg:text-xs font-semibold text-[#0B192C] dark:text-slate-100 leading-snug">
                      {row.websoul}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Mobile Responsive Comparison Cards (Zero Horizontal Overflow) */}
        <div className="md:hidden space-y-3">
          {config.rows.map((row) => (
            <div
              key={row.feature}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1629] p-3.5 shadow-xs space-y-2.5"
            >
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                <span
                  className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${theme.iconBox} ${theme.iconText}`}
                >
                  <LucideIcon name={row.icon} className="w-3.5 h-3.5" />
                </span>
                <h3
                  className="text-xs font-bold text-[#0B192C] dark:text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {row.feature}
                </h3>
              </div>

              <div className="space-y-1.5 text-[11px]">
                <div className="flex items-start gap-2">
                  <span className="text-rose-600 dark:text-rose-400 font-bold shrink-0">✕</span>
                  <div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {config.columns.traditional.title}:{' '}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">{row.traditional}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <span className="text-amber-600 dark:text-amber-400 font-bold shrink-0">~</span>
                  <div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {config.columns.compromise.title}:{' '}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">{row.compromise}</span>
                  </div>
                </div>

                <div className="rounded-lg p-2.5 bg-cyan-50/75 dark:bg-cyan-500/10 border border-cyan-200/80 dark:border-cyan-400/30 flex items-start gap-2">
                  <LucideIcon name="check-circle" className="w-3.5 h-3.5 text-emerald-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#0B192C] dark:text-cyan-300 block mb-0.5">
                      {config.columns.websoul.title}
                    </span>
                    <span className="text-[#0B192C] dark:text-slate-100 font-medium leading-snug">
                      {row.websoul}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Conversion Strip */}
        <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl p-4 sm:px-5 sm:py-3.5 bg-slate-50 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-800">
          <div className="text-center sm:text-left">
            <div
              className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Ready to move past manual workarounds?
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Tell us what you are currently using and we will outline a clean, practical transition plan within 24 hours.
            </p>
          </div>
          <a
            href={pathFor('contact')}
            onClick={linkClick(() => navigate('contact'))}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-white bg-[#0B192C] hover:bg-[#162d4f] dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300 shadow-sm transition-all cursor-pointer w-full sm:w-auto"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <span>{config.ctaLabel}</span>
            <LucideIcon name="arrow-right" className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
