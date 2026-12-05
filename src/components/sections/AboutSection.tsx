import { Reveal } from '../../motion';
import { pathFor } from '../../lib/links';
import { ABOUT_HIGHLIGHTS, type Page } from '../../data/site';
import { ButtonPrimary, ButtonSecondary } from '../ui/Buttons';

export function AboutSection({
  navigate,
  isStandalonePage = false,
}: {
  navigate?: (page: Page, id?: number) => void;
  isStandalonePage?: boolean;
}) {
  return (
    <section className={`transition-colors duration-300 relative ${isStandalonePage ? '' : 'py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12'}`}>
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-500/5 dark:bg-blue-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-indigo-500/5 dark:bg-indigo-400/5 rounded-full blur-3xl pointer-events-none" />

      <Reveal>
        <div className="max-w-3xl mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono-tech bg-[#0B192C]/5 dark:bg-blue-950/50 border border-[#0B192C]/15 dark:border-blue-500/30 text-[#0B192C] dark:text-blue-300 font-semibold mb-4 sm:mb-5">
            <span className="w-2 h-2 rounded-full bg-[#0B192C] dark:bg-blue-400 animate-pulse shrink-0" />
            <span>About Websoul</span>
          </div>

          {isStandalonePage ? (
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight text-[#0B192C] dark:text-white mb-4 sm:mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Building Digital Experiences That <span className="gradient-text">Move Businesses Forward.</span>
            </h1>
          ) : (
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight text-[#0B192C] dark:text-white mb-4 sm:mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Building Digital Experiences That <span className="gradient-text">Move Businesses Forward.</span>
            </h2>
          )}

          <p className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed font-normal">
            Websoul is a digital solutions agency helping startups and growing businesses build better ways to attract customers, operate efficiently, and scale. We combine thoughtful design, clean engineering, automation, AI, and strategic thinking to create digital products that work hard for your business.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <Reveal delay={80}>
            <div className="bg-[#F8FAFC] dark:bg-slate-900/60 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-9 border border-slate-200/90 dark:border-slate-800 h-full flex flex-col justify-between shadow-xs">
              <div>
                <h3
                  className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0B192C] dark:text-white mb-4 sm:mb-6 tracking-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  More Than Just a Digital Presence.
                </h3>

                <div className="space-y-4 sm:space-y-4.5 text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
                  <p>
                    Your digital presence and internal systems shape how people discover, trust, and experience your business. That's why we don't believe in generic templates, rushed builds, or unnecessary complexity.
                  </p>
                  <p>
                    At Websoul, every project starts with understanding your business, your audience, and your goals. From strategy and design to development, automation, AI, and integrations, we create digital solutions that are fast, intuitive, and built to support real growth.
                  </p>
                  <p>
                    Whether you're launching a new website, streamlining operations, connecting your tools, or building a more powerful digital product, we create solutions designed around what your business actually needs.
                  </p>
                </div>
              </div>

              {navigate && (
                <div className="pt-6 mt-6 sm:mt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-3">
                  <ButtonPrimary href={pathFor('contact')} onClick={() => navigate('contact')} className="text-xs sm:text-sm py-2.5 px-5">
                    Start a Project →
                  </ButtonPrimary>
                  <ButtonSecondary href={pathFor('work')} onClick={() => navigate('work')} className="text-xs sm:text-sm py-2.5 px-5">
                    View Portfolio
                  </ButtonSecondary>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {ABOUT_HIGHLIGHTS.map((highlight, idx) => (
            <Reveal key={highlight.number} delay={100 + idx * 70} className="h-full">
              <div className="rounded-2xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-800/90 hover:border-[#0B192C]/30 dark:hover:border-blue-500/40 shadow-xs hover:shadow-md card-hover transition-all duration-300 flex flex-col justify-between h-full group relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#0B192C] dark:via-blue-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
                    <span className="text-[11px] sm:text-xs font-mono-tech font-bold text-[#0B192C] dark:text-blue-400 tracking-wider">
                      {highlight.badge}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-[#0B192C]/5 dark:bg-blue-950/60 border border-[#0B192C]/10 dark:border-blue-500/20 flex items-center justify-center text-[#0B192C] dark:text-blue-400 shrink-0 group-hover:scale-110 group-hover:bg-[#0B192C] group-hover:text-white dark:group-hover:bg-blue-600 dark:group-hover:text-white transition-all duration-300">
                      {highlight.icon}
                    </div>
                  </div>

                  <h4
                    className="text-base sm:text-lg font-bold text-[#0B192C] dark:text-white mb-2 group-hover:text-[#1E3A8A] dark:group-hover:text-blue-400 transition-colors"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {highlight.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed font-normal">
                    {highlight.description}
                  </p>
                </div>

                <div className="pt-3.5 mt-3.5 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[11px] font-mono-tech text-slate-400 dark:text-slate-500">
                  <span>Websoul Standard</span>
                  <span className="group-hover:text-[#0B192C] dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all">✓</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={220}>
        <div className="mt-10 sm:mt-14 lg:mt-16 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 dark:border-slate-800 bg-gradient-to-br from-[#F8FAFC] via-white to-slate-100/80 dark:from-slate-900/90 dark:via-slate-800/80 dark:to-slate-900/90 shadow-xs text-center relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/5 dark:bg-blue-400/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-[#0B192C]/5 dark:bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />

          <div className="max-w-3xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono-tech text-[#0B192C] dark:text-blue-300 bg-[#0B192C]/5 dark:bg-blue-950/60 border border-[#0B192C]/10 dark:border-blue-500/30 mb-3.5 sm:mb-4 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse shrink-0" />
              <span>Core Commitment</span>
            </div>
            <p
              className="text-base sm:text-xl md:text-2xl font-bold text-[#0B192C] dark:text-slate-100 leading-snug tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              "We don't just build websites. We build the digital systems and solutions your business can grow on."
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
