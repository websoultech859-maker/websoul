import { CATEGORY_THEME_STYLES } from '../../data/servicesData';
import { SERVICE_AUDIT_CONFIGS } from '../../data/servicePageUpgrades';
import { Reveal } from '../../motion';
import { LucideIcon } from './ServiceIcons';
import { MultiStepAuditForm } from '../audit/MultiStepAuditForm';

interface ServiceAuditSectionProps {
  categoryId: string;
}

export function ServiceAuditSection({ categoryId }: ServiceAuditSectionProps) {
  const config = SERVICE_AUDIT_CONFIGS[categoryId] ?? SERVICE_AUDIT_CONFIGS['ai-automation'];
  const theme = CATEGORY_THEME_STYLES[config.theme];

  return (
    <section
      id="free-service-audit"
      className="svc-workforce-band py-16 sm:py-20 lg:py-24 border-t border-slate-200/85 dark:border-slate-800/90 relative overflow-hidden transition-colors duration-300"
      aria-labelledby="free-service-audit-heading"
    >
      <div
        className="pointer-events-none absolute -top-24 left-[12%] w-80 h-80 rounded-full blur-3xl opacity-35 dark:opacity-25 bg-cyan-400/20 dark:bg-cyan-500/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-[8%] w-80 h-80 rounded-full blur-3xl opacity-35 dark:opacity-28 bg-violet-400/25 dark:bg-violet-600/30"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Service-Specific Audit Value & What Happens Next */}
          <Reveal className="lg:col-span-5">
            <div className="space-y-6">
              <div>
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono-tech uppercase tracking-widest font-semibold border mb-3.5 ${theme.badge}`}
                >
                  <LucideIcon name="sparkles" className="w-3.5 h-3.5" />
                  <span>{config.eyebrow}</span>
                </span>

                <h2
                  id="free-service-audit-heading"
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white tracking-tight leading-[1.12]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {config.heading}
                </h2>

                <p className="mt-3.5 text-sm sm:text-base text-[#475569] dark:text-slate-300/90 leading-relaxed">
                  {config.subtitle}
                </p>
              </div>

              {/* 3 Service-Specific Audit Deliverables */}
              <div className="space-y-3">
                {config.benefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="svc-glass rounded-2xl p-4 flex items-start gap-3.5"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${theme.iconBox} ${theme.iconText}`}
                    >
                      <LucideIcon name={benefit.icon} className="w-5 h-5" />
                    </div>
                    <div>
                      <h3
                        className="text-sm font-bold text-[#0B192C] dark:text-white"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {benefit.title}
                      </h3>
                      <p className="text-xs text-[#475569] dark:text-slate-400 mt-1 leading-relaxed">
                        {benefit.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* What Happens After Submitting */}
              <div className="rounded-2xl p-5 bg-white/85 dark:bg-[#0B1224] border border-slate-200/90 dark:border-slate-800 space-y-3">
                <div className="text-[11px] font-mono-tech uppercase tracking-wider font-semibold text-cyan-700 dark:text-cyan-400">
                  What Happens After You Submit
                </div>
                <ol className="space-y-2.5 text-xs text-[#334155] dark:text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-violet-600 text-white font-mono-tech font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <span>Our engineers review your 3-step answers and current workflow within 24 hours.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-violet-600 text-white font-mono-tech font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <span>You receive a clear audit brief with architecture &amp; ROI recommendations.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-violet-600 text-white font-mono-tech font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <span>Optional 20-minute walkthrough — actionable insights with zero pressure.</span>
                  </li>
                </ol>
              </div>

              {/* Trust Strip */}
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tech text-slate-600 dark:text-slate-300">
                {['100% Free Audit', 'About 60 Seconds', 'Reply < 24h', 'No Spam'].map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-800"
                  >
                    <LucideIcon name="check-circle" className="w-3 h-3 text-violet-600 dark:text-cyan-400" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Reusable Service-Specific 3-Step MultiStepAuditForm */}
          <Reveal delay={80} className="lg:col-span-7">
            <MultiStepAuditForm serviceKey={categoryId} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
