import { pathFor, linkClick } from '../../lib/links';
import type { Page } from '../../data/site';
import { Reveal, Magnetic } from '../../motion';
import { LucideIcon } from './ServiceIcons';

interface ServicesHeroProps {
  navigate: (page: Page, id?: number) => void;
  onJumpToCategory?: (categoryId: string) => void;
}

const PILLARS = [
  {
    id: 'web-software',
    label: '01 · Digital Products',
    title: 'Web, SaaS & Mobile',
    desc: 'Custom websites, apps & storefronts',
    icon: 'code-2' as const,
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 border-blue-200/80 dark:bg-blue-500/12 dark:border-blue-400/30',
  },
  {
    id: 'ai-automation',
    label: '02 · AI Workforce',
    title: 'Agents & Automation',
    desc: 'Reception, booking, leads & workflows',
    icon: 'brain-circuit' as const,
    color: 'text-cyan-700 dark:text-cyan-400',
    bg: 'bg-cyan-50 border-cyan-200/80 dark:bg-cyan-500/12 dark:border-cyan-400/30',
  },
  {
    id: 'crm-systems',
    label: '03 · Connected Systems',
    title: 'CRMs, APIs & Cloud',
    desc: 'Portals, dashboards & integrations',
    icon: 'workflow' as const,
    color: 'text-violet-700 dark:text-violet-400',
    bg: 'bg-violet-50 border-violet-200/80 dark:bg-violet-500/12 dark:border-violet-400/30',
  },
];

export function ServicesHero({ navigate, onJumpToCategory }: ServicesHeroProps) {
  const scrollToServices = (categoryId?: string) => {
    if (categoryId && onJumpToCategory) {
      onJumpToCategory(categoryId);
      return;
    }
    if (typeof document !== 'undefined') {
      document.getElementById('service-architecture')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="svc-hero-bg relative overflow-hidden pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300">
      <div className="svc-grid-overlay absolute inset-0 pointer-events-none" aria-hidden="true" />

      {/* Subtle ambient light orbs */}
      <div
        className="pointer-events-none absolute -top-24 right-[8%] w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl opacity-45 dark:opacity-30 bg-cyan-400/20 dark:bg-cyan-500/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[4%] w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-3xl opacity-35 dark:opacity-25 bg-indigo-400/20 dark:bg-violet-600/25"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        {/* Accessible Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
          <ol className="inline-flex items-center gap-2 text-xs font-mono-tech text-slate-500 dark:text-slate-400">
            <li>
              <a
                href={pathFor('home')}
                onClick={linkClick(() => navigate('home'))}
                className="hover:text-[#0B192C] dark:hover:text-white transition-colors"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true" className="text-slate-400 dark:text-slate-600">/</li>
            <li aria-current="page" className="text-[#0B192C] dark:text-cyan-400 font-semibold">
              Services
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-mono-tech font-semibold bg-white/90 dark:bg-cyan-500/10 border border-slate-200 dark:border-cyan-400/25 text-[#0B192C] dark:text-cyan-300 shadow-2xs mb-5 sm:mb-6 max-w-full">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="svc-pulse-ring absolute inline-flex h-full w-full rounded-full bg-cyan-500 dark:bg-cyan-400" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-600 dark:bg-cyan-400" />
                </span>
                <span className="truncate">Digital Engineering · AI Automation · Systems</span>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.08] text-[#0B192C] dark:text-white mb-5 sm:mb-6"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Digital Solutions.{' '}
                <span className="svc-gradient-text">Intelligent Automation.</span>{' '}
                Real Business Growth.
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="text-sm sm:text-base lg:text-lg text-[#475569] dark:text-slate-300/90 leading-relaxed max-w-2xl mb-7 sm:mb-8">
                We engineer modern digital experiences and intelligent business systems that help
                companies automate operations, connect their tools, and scale faster — custom-built
                from the ground up with zero templates.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-9 sm:mb-10">
                <Magnetic className="inline-flex w-full sm:w-auto">
                  <a
                    href="#service-architecture"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToServices();
                    }}
                    className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-[#0B192C] hover:bg-[#162d4f] dark:bg-gradient-to-r dark:from-cyan-500 dark:to-blue-600 dark:text-slate-950 dark:hover:from-cyan-400 dark:hover:to-blue-500 shadow-lg shadow-[#0B192C]/15 dark:shadow-cyan-500/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer w-full sm:w-auto"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    <span>Explore Our Services</span>
                    <LucideIcon name="arrow-right" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </Magnetic>

                <a
                  href={pathFor('contact')}
                  onClick={linkClick(() => navigate('contact'))}
                  className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-[#0B192C] dark:text-white bg-white/90 dark:bg-slate-900/75 border border-slate-300/90 dark:border-slate-700 hover:border-[#0B192C] dark:hover:border-cyan-400/60 hover:bg-slate-50 dark:hover:bg-slate-800/80 shadow-xs transition-all duration-200 cursor-pointer w-full sm:w-auto"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>Discuss Your Project</span>
                  <LucideIcon name="chevron-right" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>

            {/* Three Core Capability Pillars */}
            <Reveal delay={230}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PILLARS.map((pillar) => (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => scrollToServices(pillar.id)}
                    className="svc-glass group text-left rounded-xl p-3.5 hover:border-blue-400/50 dark:hover:border-cyan-400/40 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${pillar.bg} ${pillar.color}`}>
                        <LucideIcon name={pillar.icon} className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[10px] font-mono-tech uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                        {pillar.label}
                      </span>
                    </div>
                    <div
                      className="text-sm font-bold text-[#0B192C] dark:text-white group-hover:text-blue-700 dark:group-hover:text-cyan-300 transition-colors"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {pillar.title}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                      {pillar.desc}
                    </p>
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Original Abstract Systems & Automation Architecture Canvas */}
          <div className="lg:col-span-5">
            <Reveal kind="scale" delay={140}>
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Main Glass Architecture Panel */}
                <div className="svc-glass rounded-2xl p-4 sm:p-6 relative overflow-hidden">
                  <div
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/70 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Top bar */}
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800/90">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 dark:bg-cyan-400" />
                      <span className="text-xs font-mono-tech font-semibold text-[#0B192C] dark:text-slate-200">
                        websoul.architecture
                      </span>
                    </div>
                    <span className="text-[10px] font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-cyan-300 border border-slate-200/80 dark:border-cyan-500/25">
                      6 Service Pillars
                    </span>
                  </div>

                  {/* Visual Node Graph — Abstract Engineering Topology */}
                  <div className="relative py-5 sm:py-6">
                    {/* Connecting vertical/horizontal SVG lines */}
                    <svg
                      className="absolute inset-0 w-full h-full pointer-events-none text-slate-300 dark:text-slate-700"
                      viewBox="0 0 400 230"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M95 56 C155 56, 155 115, 200 115"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      <path
                        d="M95 174 C155 174, 155 115, 200 115"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      <path
                        d="M200 115 C245 115, 245 56, 305 56"
                        stroke="url(#svcHeroGrad1)"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M200 115 C245 115, 245 174, 305 174"
                        stroke="url(#svcHeroGrad2)"
                        strokeWidth="1.8"
                      />
                      <defs>
                        <linearGradient id="svcHeroGrad1" x1="200" y1="115" x2="305" y2="56" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#06B6D4" />
                          <stop offset="1" stopColor="#3B82F6" />
                        </linearGradient>
                        <linearGradient id="svcHeroGrad2" x1="200" y1="115" x2="305" y2="174" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#06B6D4" />
                          <stop offset="1" stopColor="#8B5CF6" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <div className="relative z-10 grid grid-cols-3 gap-2.5 sm:gap-3 items-center">
                      {/* Left Inputs */}
                      <div className="space-y-3">
                        <div className="svc-float-slow rounded-xl p-2.5 sm:p-3 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 shadow-xs">
                          <div className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-1.5">
                            <LucideIcon name="globe" className="w-4 h-4" />
                          </div>
                          <div className="text-[11px] font-bold text-[#0B192C] dark:text-white leading-tight">Web & SaaS</div>
                          <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400 mt-0.5">React · Next.js</div>
                        </div>

                        <div className="svc-float-alt rounded-xl p-2.5 sm:p-3 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 shadow-xs">
                          <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-1.5">
                            <LucideIcon name="message-square" className="w-4 h-4" />
                          </div>
                          <div className="text-[11px] font-bold text-[#0B192C] dark:text-white leading-tight">Channels</div>
                          <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400 mt-0.5">Forms · Chat</div>
                        </div>
                      </div>

                      {/* Center Orchestration Core */}
                      <div className="flex flex-col items-center justify-center">
                        <div className="relative">
                          <div
                            className="svc-pulse-ring absolute -inset-2 rounded-2xl border border-cyan-500/40 dark:border-cyan-400/50"
                            aria-hidden="true"
                          />
                          <div className="relative rounded-2xl p-3.5 sm:p-4 bg-gradient-to-br from-[#0B192C] to-[#1E3A8A] dark:from-cyan-500/20 dark:to-violet-600/25 border border-[#0B192C] dark:border-cyan-400/50 text-white shadow-xl text-center">
                            <div className="w-9 h-9 mx-auto rounded-xl bg-white/10 dark:bg-cyan-400/20 flex items-center justify-center text-cyan-300 mb-2">
                              <LucideIcon name="cpu" className="w-5 h-5" />
                            </div>
                            <div className="text-[11px] font-bold tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                              AI & API Core
                            </div>
                            <div className="text-[9px] font-mono-tech text-cyan-200/90 mt-0.5">
                              Agents · Rules
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Outputs */}
                      <div className="space-y-3">
                        <div className="svc-float-alt rounded-xl p-2.5 sm:p-3 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 shadow-xs">
                          <div className="w-7 h-7 rounded-lg bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-400 flex items-center justify-center mb-1.5">
                            <LucideIcon name="database" className="w-4 h-4" />
                          </div>
                          <div className="text-[11px] font-bold text-[#0B192C] dark:text-white leading-tight">CRM & Cloud</div>
                          <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400 mt-0.5">Synced Data</div>
                        </div>

                        <div className="svc-float-slow rounded-xl p-2.5 sm:p-3 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 shadow-xs">
                          <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400 flex items-center justify-center mb-1.5">
                            <LucideIcon name="calendar-check" className="w-4 h-4" />
                          </div>
                          <div className="text-[11px] font-bold text-[#0B192C] dark:text-white leading-tight">Actions</div>
                          <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400 mt-0.5">Booking · Ops</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Engineering Standards Strip */}
                  <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/90 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-slate-50 dark:bg-slate-900/70 px-2 py-2 border border-slate-200/70 dark:border-slate-800">
                      <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">Build Style</div>
                      <div className="text-xs font-bold text-[#0B192C] dark:text-white mt-0.5">100% Custom</div>
                    </div>
                    <div className="rounded-lg bg-slate-50 dark:bg-slate-900/70 px-2 py-2 border border-slate-200/70 dark:border-slate-800">
                      <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">Proposal</div>
                      <div className="text-xs font-bold text-[#0B192C] dark:text-white mt-0.5">&lt; 24 Hours</div>
                    </div>
                    <div className="rounded-lg bg-slate-50 dark:bg-slate-900/70 px-2 py-2 border border-slate-200/70 dark:border-slate-800">
                      <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">Coverage</div>
                      <div className="text-xs font-bold text-[#0B192C] dark:text-white mt-0.5">End-to-End</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
