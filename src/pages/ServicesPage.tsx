import { Reveal } from '../motion';
import { pathFor } from '../lib/links';
import { PROCESS_STEPS, SERVICES, type Page } from '../data/site';
import { ButtonPrimary } from '../components/ui/Buttons';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { FAQSection } from '../components/sections/FAQSection';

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
