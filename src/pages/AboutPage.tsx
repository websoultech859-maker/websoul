import React from 'react';
import { Reveal } from '../motion';
import { pathFor } from '../lib/links';
import { TECH_BRAND, TECH_STACK, type Page } from '../data/site';
import { ButtonPrimary, ButtonSecondary } from '../components/ui/Buttons';
import { AboutSection } from '../components/sections/AboutSection';

export function AboutPage({ navigate }: { navigate: (page: Page, id?: number) => void }) {
  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 bg-white dark:bg-[#0F172A] transition-colors duration-300">
      <AboutSection navigate={navigate} isStandalonePage={true} />

      <Reveal delay={150}>
        <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-slate-200 dark:border-slate-800">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
              Technology Stack
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Engineered With Modern Standards
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 mt-2">
              We leverage production-tested frameworks and cloud architecture to ensure sub-second loads and rock-solid reliability.
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-2.5 sm:gap-3">
            {TECH_STACK.map((t) => (
              <span
                key={t.name}
                style={{ '--brand': TECH_BRAND[t.name] ?? '#3B82F6' } as React.CSSProperties}
                className="tech-chip rounded-xl px-3.5 py-2 sm:px-4 sm:py-2.5 font-mono-tech text-xs sm:text-sm bg-white dark:bg-[#131C2D] border border-slate-200 dark:border-slate-800 font-medium flex items-center gap-2.5 shadow-2xs cursor-default"
              >
                {t.icon}
                <span className={t.textColorClass}>
                  {t.name}
                </span>
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div className="mt-16 sm:mt-20 text-center bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-3xl p-8 sm:p-12 max-w-4xl mx-auto shadow-xs">
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
            Let's Collaborate
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#0B192C] dark:text-white mb-3 sm:mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Ready to build a stronger digital foundation?
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 max-w-xl mx-auto mb-6 sm:mb-8 leading-relaxed">
            Whether you're starting from scratch or improving an existing platform or process, let's create a digital solution tailored to your goals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <ButtonPrimary href={pathFor('contact')} onClick={() => navigate('contact')} className="w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base">
              Start a Project →
            </ButtonPrimary>
            <ButtonSecondary href={pathFor('work')} onClick={() => navigate('work')} className="w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base">
              View Our Work
            </ButtonSecondary>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
