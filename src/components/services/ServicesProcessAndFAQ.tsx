import { useState } from 'react';
import { pathFor, linkClick } from '../../lib/links';
import { PROCESS_STEPS, type Page } from '../../data/site';
import { SERVICES_FAQS } from '../../data/servicesData';
import { Reveal, DrawLine, Magnetic } from '../../motion';
import { LucideIcon } from './ServiceIcons';

interface ServicesProcessAndFAQProps {
  navigate: (page: Page, id?: number) => void;
}

export function ServicesExecutionMethod() {
  return (
    <div className="bg-white dark:bg-[#0B1120] transition-colors duration-300">
      {/* 5-Step Execution Method */}
      <section
        className="py-16 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12"
        aria-labelledby="execution-method-heading"
      >
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-700 dark:text-cyan-400 font-semibold block mb-2.5">
              How We Deliver
            </span>
            <h2
              id="execution-method-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Our 5-Step Execution Method
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-slate-400">
              A clear, predictable delivery process from initial architecture brief through launch
              and ongoing improvement.
            </p>
          </div>
        </Reveal>

        <div className="relative">
          <DrawLine className="hidden lg:block absolute process-line opacity-40 top-7 left-[10%] right-[10%] h-px z-0 pointer-events-none" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6 relative z-10">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 65}>
                <div className="svc-card p-5 sm:p-6 h-full flex flex-col justify-between group text-left lg:text-center">
                  <div>
                    <div className="w-12 h-12 rounded-2xl border-2 border-[#0B192C] dark:border-cyan-400/80 bg-white dark:bg-slate-900 text-[#0B192C] dark:text-cyan-300 font-mono-tech font-bold text-sm flex items-center justify-center lg:mx-auto mb-4 shadow-xs transition-all duration-300 group-hover:bg-[#0B192C] group-hover:text-white dark:group-hover:bg-cyan-400 dark:group-hover:text-slate-950">
                      {step.number}
                    </div>
                    <h3
                      className="text-base sm:text-lg font-bold text-[#0B192C] dark:text-white mb-2"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function ServicesFaqAndCta({ navigate }: ServicesProcessAndFAQProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="bg-white dark:bg-[#0B1120] transition-colors duration-300">
      {/* Accessible Services FAQ Accordion */}
      <section
        className="py-14 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 dark:border-slate-800/80"
        aria-labelledby="services-faq-heading"
      >
        <Reveal>
          <div className="text-center mb-10 sm:mb-12">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-700 dark:text-cyan-400 font-semibold block mb-2.5">
              Common Questions
            </span>
            <h2
              id="services-faq-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Services &amp; AI Automation FAQs
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569] dark:text-slate-400">
              Clear answers about scope, integrations, timelines, and ongoing engineering support.
            </p>
          </div>
        </Reveal>

        <div className="space-y-3.5">
          {SERVICES_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <Reveal key={faq.question} delay={idx * 40}>
                <div
                  className={`rounded-2xl border bg-white dark:bg-[#0E172A] overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? 'border-blue-500/40 dark:border-cyan-400/45 shadow-md dark:shadow-cyan-950/30'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    id={`svc-faq-q-${idx}`}
                    aria-controls={`svc-faq-a-${idx}`}
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  >
                    <h3
                      className="text-sm sm:text-base font-bold text-[#0B192C] dark:text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {faq.question}
                    </h3>
                    <span
                      aria-hidden="true"
                      className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono-tech font-bold text-base shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#0B192C] text-white dark:bg-cyan-400 dark:text-slate-950 rotate-45'
                          : 'bg-slate-100 dark:bg-slate-800 text-[#0B192C] dark:text-cyan-400'
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    id={`svc-faq-a-${idx}`}
                    role="region"
                    aria-labelledby={`svc-faq-q-${idx}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3.5 text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/90">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Final Conversion CTA Section */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <Reveal>
          <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-cyan-500/25 bg-gradient-to-br from-[#0B192C] via-[#102542] to-[#0B192C] dark:from-[#0C172E] dark:via-[#0F1F3E] dark:to-[#081020] p-7 sm:p-12 lg:p-14 text-center shadow-2xl">
            {/* Subtle top neon hairline */}
            <div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-56 rounded-full bg-cyan-500/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono-tech uppercase tracking-widest text-cyan-300 bg-cyan-400/10 border border-cyan-400/25 font-semibold mb-4">
                Free Technical Consultation · Reply Within 24h
              </span>

              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-bold !text-white tracking-tight mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Ready to Build Your Digital System or AI Workforce?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
                Share your goals, current tools, or manual bottlenecks. We will map out a clear
                technical architecture, timeline, and fixed proposal with zero obligation.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                <Magnetic className="inline-flex w-full sm:w-auto">
                  <a
                    href={pathFor('contact')}
                    onClick={linkClick(() => navigate('contact'))}
                    className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-lg shadow-cyan-500/25 transition-all duration-200 cursor-pointer w-full sm:w-auto"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    <span>Get a Free Consultation</span>
                    <LucideIcon name="arrow-right" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </Magnetic>

                <a
                  href="https://websoul.trafft.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-all duration-200 cursor-pointer w-full sm:w-auto"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>Book a Free Meeting</span>
                  <LucideIcon name="external-link" className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
