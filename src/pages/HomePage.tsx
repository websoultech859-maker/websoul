import React, { useState, useEffect } from 'react';
import { LatestBlogsSection } from '../components/blog/LatestBlogsSection';
import { Reveal, DrawLine, Magnetic, Marquee } from '../motion';
import { pathFor, linkClick } from '../lib/links';
import { CODE_SNIPPETS, PROCESS_STEPS, PROJECTS, SERVICES, TECH_BRAND, TECH_STACK, type Page } from '../data/site';
import { ButtonPrimary, ButtonSecondary } from '../components/ui/Buttons';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { AboutSection } from '../components/sections/AboutSection';
import { FAQSection } from '../components/sections/FAQSection';

export function HomePage({ navigate }: { navigate: (page: Page, id?: number) => void }) {
  const [snippetIndex, setSnippetIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSnippetIndex((prev) => (prev + 1) % CODE_SNIPPETS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentSnippet = CODE_SNIPPETS[snippetIndex];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0F172A] transition-colors duration-300">
      {/* HERO SECTION */}
      <section className="min-h-[calc(100vh-4rem)] flex items-center overflow-hidden relative pt-16">
        <div className="hero-mesh absolute inset-0 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(11, 25, 44, 0.04) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none dark:hidden"
          style={{
            backgroundImage:
              'linear-gradient(rgba(11, 25, 44, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(11, 25, 44, 0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none hidden dark:block"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <Reveal>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono-tech bg-[#0B192C]/5 dark:bg-blue-950/50 border border-[#0B192C]/15 dark:border-blue-500/30 text-[#0B192C] dark:text-blue-300 font-semibold mb-5 sm:mb-6 max-w-full">
                <span className="w-2 h-2 rounded-full bg-[#0B192C] dark:bg-blue-400 animate-pulse shrink-0" />
                <span className="truncate">Available for new projects</span>
              </div>
              </Reveal>

              <Reveal delay={70}>
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] sm:leading-[1.05] tracking-tight mb-4 sm:mb-6 text-[#0B192C] dark:text-slate-100"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                We build digital solutions that{' '}
                <span className="gradient-text">move businesses forward.</span>
              </h1>
              </Reveal>

              <Reveal delay={140}>
              <p className="text-base sm:text-lg text-[#475569] dark:text-slate-400 max-w-lg mb-6 sm:mb-8 leading-relaxed font-normal">
                Web development, AI automation, and digital solutions for startups and businesses that want to grow. No templates, no shortcuts — just thoughtful systems that perform.
              </p>
              </Reveal>

              <Reveal delay={210}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto flex-wrap">
                <Magnetic className="inline-flex w-full sm:w-auto">
                <a
                  href="https://websoul.trafft.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-[#0B192C] dark:bg-blue-600 hover:bg-[#152a4a] dark:hover:bg-blue-500 shadow-md hover:shadow-xl hover:shadow-[#0B192C]/20 dark:hover:shadow-blue-900/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer w-full sm:w-auto text-center border border-[#0B192C] dark:border-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0B192C] dark:focus:ring-blue-400"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>Book a Free Meeting</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
                </a>
                </Magnetic>
                <a
                  href={pathFor('work')}
                  onClick={linkClick(() => navigate('work'))}
                  className="group inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base text-[#475569] dark:text-slate-300 hover:text-[#0B192C] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all duration-200 cursor-pointer w-full sm:w-auto text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>Explore Portfolio</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
                </a>
              </div>
              </Reveal>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mt-8 lg:hidden">
                <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-xs rounded-xl p-2.5 sm:p-3 text-center">
                  <div className="text-[10px] sm:text-xs text-[#64748B] dark:text-slate-400 mb-0.5 font-mono-tech">Templates</div>
                  <div className="text-base sm:text-xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>None</div>
                </div>
                <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-xs rounded-xl p-2.5 sm:p-3 text-center">
                  <div className="text-[10px] sm:text-xs text-[#64748B] dark:text-slate-400 mb-0.5 font-mono-tech">Reply time</div>
                  <div className="text-base sm:text-xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>&lt; 24h</div>
                </div>
                <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-xs rounded-xl p-2.5 sm:p-3 text-center">
                  <div className="text-[10px] sm:text-xs text-[#64748B] dark:text-slate-400 mb-0.5 font-mono-tech">Core stack</div>
                  <div className="text-base sm:text-xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>React · n8n</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 hidden lg:block">
              <div className="bg-[#0B192C] dark:bg-[#09101E] rounded-xl border border-[#0B192C]/20 dark:border-slate-800 shadow-2xl overflow-hidden">
                <div className="px-4 py-3 bg-white/5 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="text-xs font-mono-tech text-slate-300">
                    {currentSnippet.filename}
                  </span>
                </div>

                <div className="p-5 min-h-[220px] font-mono-tech text-xs leading-relaxed overflow-x-auto bg-[#07111E]">
                  {currentSnippet.lines.map((line, lIdx) => (
                    <div key={lIdx} className="whitespace-pre">
                      {line.map((token, tIdx) => {
                        let colorClass = 'text-slate-200';
                        if (token.type === 'keyword') colorClass = 'text-[#60A5FA] font-semibold';
                        if (token.type === 'string') colorClass = 'text-[#38BDF8]';
                        if (token.type === 'comment') colorClass = 'text-slate-400 italic';
                        return (
                          <span key={tIdx} className={colorClass}>
                            {token.text}
                          </span>
                        );
                      })}
                    </div>
                  ))}
                </div>

                <div className="px-4 py-2.5 border-t border-white/10 flex items-center justify-center gap-2 bg-[#0B192C] dark:bg-[#09101E]">
                  {CODE_SNIPPETS.map((_, i) => (
                    <span
                      key={i}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${i === snippetIndex ? 'bg-[#38BDF8] w-5' : 'bg-slate-400 opacity-40'
                        }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 mt-6">
                <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm rounded-xl p-3 flex-1 text-center">
                  <div className="text-xs text-[#64748B] dark:text-slate-400 mb-1 font-mono-tech">Templates used</div>
                  <div className="text-xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>None</div>
                </div>
                <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm rounded-xl p-3 flex-1 text-center">
                  <div className="text-xs text-[#64748B] dark:text-slate-400 mb-1 font-mono-tech">Reply time</div>
                  <div className="text-xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>&lt; 24h</div>
                </div>
                <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm rounded-xl p-3 flex-1 text-center">
                  <div className="text-xs text-[#64748B] dark:text-slate-400 mb-1 font-mono-tech">Core stack</div>
                  <div className="text-xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>React · n8n</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR / TECH STACK */}
      <section className="py-8 sm:py-12 border-y border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/60 transition-colors duration-300 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <Reveal>
            <h3 className="text-xs uppercase tracking-widest mb-5 sm:mb-7 font-mono-tech text-[#0B192C] dark:text-slate-300 font-semibold text-center">
              Tech stack we work with
            </h3>
          </Reveal>
          <Reveal kind="fade">
            <Marquee>
              {TECH_STACK.map((tech) => (
                <div
                  key={tech.name}
                  style={{ '--brand': TECH_BRAND[tech.name] ?? '#3B82F6' } as React.CSSProperties}
                  className="tech-chip px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl border border-slate-200/90 dark:border-slate-800/90 text-xs sm:text-sm font-mono-tech bg-white/90 dark:bg-[#131C2D] shadow-xs flex items-center gap-2 sm:gap-2.5 group shrink-0"
                >
                  <span className="transition-transform duration-300 group-hover:scale-110 shrink-0" aria-hidden="true">
                    {tech.icon}
                  </span>
                  <span className={`font-medium whitespace-nowrap ${tech.textColorClass}`}>{tech.name}</span>
                </div>
              ))}
            </Marquee>
          </Reveal>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <AboutSection navigate={navigate} />

      {/* FEATURED WORK */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
                Selected Work
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Projects that moved the needle.
              </h2>
            </div>
            <a
              href={pathFor('work')}
              onClick={linkClick(() => navigate('work'))}
              className="hidden sm:inline-flex items-center gap-2 text-sm text-[#0B192C] dark:text-blue-400 hover:underline font-mono-tech font-semibold link-underline cursor-pointer shrink-0"
            >
              View all work →
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PROJECTS.slice(0, 3).map((project, idx) => (
            <Reveal key={project.id} delay={idx * 100}>
              <div
                className="relative focus-within:ring-2 focus-within:ring-blue-500/60 card-hover glimmer rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm cursor-pointer flex flex-col justify-between group h-full"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={`${project.title} - Custom ${project.category} Digital Solutions Case Study`}
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="500"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#0B192C]/80 dark:bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 p-3">
                    <span className="text-xs font-bold font-mono-tech text-white bg-white/20 dark:bg-slate-800/40 px-3.5 py-1.5 rounded-full border border-white/30 backdrop-blur-xs">
                      Case Study →
                    </span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="relative z-10 text-xs font-bold font-mono-tech text-white bg-blue-600 hover:bg-blue-500 px-3.5 py-1.5 rounded-full border border-blue-400 backdrop-blur-xs inline-flex items-center gap-1 shadow-md transition-all"
                      >
                        Live Demo ↗
                      </a>
                    )}
                  </div>
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono-tech text-[#0B192C] dark:text-blue-400 font-semibold uppercase tracking-wider">
                        {project.category}
                      </span>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="relative z-10 inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono-tech font-semibold text-[#0B192C] dark:text-blue-300 bg-[#0B192C]/5 dark:bg-blue-950/50 border border-[#0B192C]/15 dark:border-blue-500/30 hover:bg-[#0B192C] hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all shrink-0"
                        >
                          Visit Site ↗
                        </a>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0B192C] dark:text-white group-hover:text-[#1E3A8A] dark:group-hover:text-blue-400 transition-colors mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      <a href={pathFor('project', project.id)} onClick={linkClick(() => navigate('project', project.id))} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{project.title}</a>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 mb-4 leading-relaxed">
                      {project.result}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-auto">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] sm:text-xs font-mono-tech px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-[#475569] dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <ButtonSecondary href={pathFor('work')} onClick={() => navigate('work')} className="w-full justify-center text-center">
            View All Work →
          </ButtonSecondary>
        </div>
      </section>

      {/* SERVICES SNAPSHOT */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
              <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
                Services
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white mb-3 sm:mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                End-to-end digital solutions.
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
                From websites and web apps to AI automation, integrations, and ongoing support, we build the digital systems your business needs to launch and grow.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {SERVICES.slice(0, 4).map((service, idx) => (
              <Reveal key={service.id} delay={idx * 80}>
                <div className="card-hover rounded-xl p-5 sm:p-6 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xs flex flex-col justify-between h-full">
                  <div>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-[#0B192C]/5 dark:bg-blue-950/40 border border-[#0B192C]/10 dark:border-blue-500/20 flex items-center justify-center mb-4 sm:mb-5">
                      <ServiceIcon type={service.icon} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0B192C] dark:text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <a
              href={pathFor('services')}
              onClick={linkClick(() => navigate('services'))}
              className="text-xs sm:text-sm text-[#0B192C] dark:text-blue-400 hover:underline font-mono-tech font-semibold link-underline cursor-pointer"
            >
              See all services →
            </a>
          </div>
        </div>
      </section>

      {/* PROCESS PREVIEW */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
              Process
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              From idea to live site.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 relative z-10">
          <DrawLine className="hidden md:block absolute process-line opacity-40 top-8 left-[10%] right-[10%] h-px z-0 pointer-events-none" />

          {PROCESS_STEPS.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 80} className="group relative z-10 text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-[#0B192C] dark:border-blue-400 bg-white dark:bg-slate-800 flex items-center justify-center text-base sm:text-lg font-bold font-mono-tech text-[#0B192C] dark:text-slate-100 mx-auto mb-3 sm:mb-4 shadow-sm transition-[transform,background-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:bg-[#0B192C] group-hover:text-white dark:group-hover:bg-blue-500 group-hover:shadow-lg">
                {step.number}
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#0B192C] dark:text-white mb-1.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {step.title}
              </h3>
              <p className="text-xs text-[#475569] dark:text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LATEST 3 BLOGS SECTION */}
      <LatestBlogsSection onNavigate={(p, param) => navigate(p as Page, param as any)} />

      {/* FAQ SECTION */}
      <FAQSection />


      {/* FINAL CTA */}
      <section className="py-20 sm:py-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <Reveal>
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-3 sm:mb-4">
            Ready to build?
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#0B192C] dark:text-white mb-4 sm:mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Have a project in mind? <span className="gradient-text">Let's talk.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-slate-400 max-w-xl mb-6 sm:mb-8 leading-relaxed">
            Get in touch to discuss your goals, timeline, and budget. No pressure, just a friendly chat about how we can help.
          </p>
          <ButtonPrimary href={pathFor('contact')} onClick={() => navigate('contact')} className="px-8 py-4 text-base">
            Contact Us →
          </ButtonPrimary>
        </Reveal>
      </section>
    </div>
  );
}
