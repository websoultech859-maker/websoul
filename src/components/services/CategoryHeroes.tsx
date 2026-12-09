import React from 'react';
import { pathFor, linkClick } from '../../lib/links';
import type { Page } from '../../data/site';
import { SERVICE_CATEGORIES } from '../../data/servicesData';
import { Magnetic } from '../../motion';
import { LucideIcon } from './ServiceIcons';
import { renderUpgradedCategoryVisual } from './CategoryHeroVisuals';

interface CategoryHeroProps {
  categoryId: string;
  navigate: (page: Page, id?: number) => void;
  onResetOverview: () => void;
  onExploreClick: () => void;
}

interface HeroConfig {
  id: string;
  number: string;
  crumbLabel: string;
  badge: string;
  headlineStart: string;
  headlineHighlight: string;
  headlineEnd?: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  bgClass: string;
  badgeClass: string;
  highlightClass: string;
  primaryBtnClass: string;
  orb1Class: string;
  orb2Class: string;
  highlights: string[];
}

const HERO_CONFIGS: Record<string, HeroConfig> = {
  'web-software': {
    id: 'web-software',
    number: '01',
    crumbLabel: 'Web & Software',
    badge: '01 · Web & Software Engineering',
    headlineStart: 'Engineering Digital Products ',
    headlineHighlight: 'That Move Businesses Forward.',
    description:
      'From high-performance websites to complex SaaS platforms, we build scalable digital products designed around your business goals.',
    primaryCta: 'Explore Web Solutions',
    secondaryCta: 'Discuss Your Project',
    bgClass: 'svc-hero-web',
    badgeClass:
      'bg-blue-50 text-blue-800 border-blue-200/90 dark:bg-blue-500/12 dark:text-blue-300 dark:border-blue-400/30',
    highlightClass:
      'bg-gradient-to-r from-blue-700 via-sky-600 to-cyan-600 dark:from-sky-300 dark:via-blue-400 dark:to-cyan-300 bg-clip-text text-transparent',
    primaryBtnClass:
      'text-white bg-blue-700 hover:bg-blue-800 dark:bg-gradient-to-r dark:from-blue-500 dark:to-cyan-500 dark:text-slate-950 dark:hover:from-blue-400 dark:hover:to-cyan-400 shadow-lg shadow-blue-600/20',
    orb1Class: 'bg-blue-500/20 dark:bg-blue-500/25',
    orb2Class: 'bg-cyan-400/20 dark:bg-cyan-400/20',
    highlights: ['React · Next.js · TypeScript', 'Custom SaaS & Dashboards', 'Zero Bloat Templates'],
  },
  'ai-automation': {
    id: 'ai-automation',
    number: '02',
    crumbLabel: 'AI & Automation',
    badge: '02 · AI Agents & Intelligent Workflows',
    headlineStart: 'Turn Repetitive Work Into ',
    headlineHighlight: 'Intelligent Automation.',
    description:
      'We build AI-powered agents and connected workflows that help businesses automate operations, manage leads and deliver smarter customer experiences.',
    primaryCta: 'Explore AI Solutions',
    secondaryCta: 'Automate Your Business',
    bgClass: 'svc-hero-ai',
    badgeClass:
      'bg-cyan-50 text-cyan-800 border-cyan-200/90 dark:bg-cyan-500/12 dark:text-cyan-300 dark:border-cyan-400/30',
    highlightClass:
      'bg-gradient-to-r from-cyan-700 via-blue-600 to-violet-600 dark:from-cyan-300 dark:via-sky-400 dark:to-violet-400 bg-clip-text text-transparent',
    primaryBtnClass:
      'text-white bg-[#0B192C] hover:bg-[#162d4f] dark:bg-gradient-to-r dark:from-cyan-400 dark:to-violet-500 dark:text-slate-950 dark:hover:from-cyan-300 dark:hover:to-violet-400 shadow-lg shadow-cyan-500/20',
    orb1Class: 'bg-cyan-400/22 dark:bg-cyan-400/25',
    orb2Class: 'bg-violet-500/20 dark:bg-violet-500/28',
    highlights: ['Custom AI Agents', 'n8n · Make · Webhooks', 'Human-in-the-Loop Guardrails'],
  },
  'crm-systems': {
    id: 'crm-systems',
    number: '03',
    crumbLabel: 'CRM & Systems',
    badge: '03 · CRM & Business Systems',
    headlineStart: 'One Connected System. ',
    headlineHighlight: 'Complete Business Control.',
    description:
      'Build smarter business operations with custom CRM platforms, management dashboards and connected customer systems.',
    primaryCta: 'Explore Business Systems',
    secondaryCta: 'Build Your System',
    bgClass: 'svc-hero-crm',
    badgeClass:
      'bg-violet-50 text-violet-800 border-violet-200/90 dark:bg-violet-500/12 dark:text-violet-300 dark:border-violet-400/30',
    highlightClass:
      'bg-gradient-to-r from-violet-700 via-purple-600 to-indigo-600 dark:from-violet-300 dark:via-purple-400 dark:to-indigo-300 bg-clip-text text-transparent',
    primaryBtnClass:
      'text-white bg-violet-700 hover:bg-violet-800 dark:bg-gradient-to-r dark:from-violet-500 dark:to-indigo-500 dark:text-white dark:hover:from-violet-400 dark:hover:to-indigo-400 shadow-lg shadow-violet-600/20',
    orb1Class: 'bg-violet-500/20 dark:bg-violet-500/25',
    orb2Class: 'bg-indigo-500/20 dark:bg-indigo-500/25',
    highlights: ['Tailored Pipelines', 'Customer Portals', 'Role-Scoped Security'],
  },
  'digital-growth': {
    id: 'digital-growth',
    number: '04',
    crumbLabel: 'Growth & SEO',
    badge: '04 · Digital Growth & Technical SEO',
    headlineStart: 'Get Found. Convert More. ',
    headlineHighlight: 'Grow Faster.',
    description:
      'We create optimized digital experiences that improve search visibility, strengthen conversion journeys and generate business opportunities.',
    primaryCta: 'Explore Growth Solutions',
    secondaryCta: 'Grow Your Business',
    bgClass: 'svc-hero-growth',
    badgeClass:
      'bg-emerald-50 text-emerald-800 border-emerald-200/90 dark:bg-emerald-500/12 dark:text-emerald-300 dark:border-emerald-400/30',
    highlightClass:
      'bg-gradient-to-r from-emerald-700 via-teal-600 to-cyan-600 dark:from-emerald-300 dark:via-teal-300 dark:to-cyan-300 bg-clip-text text-transparent',
    primaryBtnClass:
      'text-white bg-emerald-700 hover:bg-emerald-800 dark:bg-gradient-to-r dark:from-emerald-400 dark:to-cyan-400 dark:text-slate-950 dark:hover:from-emerald-300 dark:hover:to-cyan-300 shadow-lg shadow-emerald-600/20',
    orb1Class: 'bg-emerald-400/22 dark:bg-emerald-500/25',
    orb2Class: 'bg-cyan-400/20 dark:bg-cyan-400/22',
    highlights: ['Technical SEO & Schema', 'High-Converting Landing Pages', 'Clean Analytics Setup'],
  },
  'mobile-apps': {
    id: 'mobile-apps',
    number: '05',
    crumbLabel: 'Mobile Apps',
    badge: '05 · Mobile App Development',
    headlineStart: 'Powerful Mobile Experiences ',
    headlineHighlight: 'Built for Your Users.',
    description:
      'From cross-platform applications to custom mobile ecosystems, we transform ideas into intuitive mobile products.',
    primaryCta: 'Explore Mobile Solutions',
    secondaryCta: 'Start Your App Project',
    bgClass: 'svc-hero-mobile',
    badgeClass:
      'bg-indigo-50 text-indigo-800 border-indigo-200/90 dark:bg-indigo-500/12 dark:text-indigo-300 dark:border-indigo-400/30',
    highlightClass:
      'bg-gradient-to-r from-blue-700 via-indigo-600 to-violet-600 dark:from-blue-300 dark:via-indigo-300 dark:to-violet-400 bg-clip-text text-transparent',
    primaryBtnClass:
      'text-white bg-indigo-700 hover:bg-indigo-800 dark:bg-gradient-to-r dark:from-blue-500 dark:to-violet-500 dark:text-white dark:hover:from-blue-400 dark:hover:to-violet-400 shadow-lg shadow-indigo-600/20',
    orb1Class: 'bg-blue-500/20 dark:bg-blue-500/25',
    orb2Class: 'bg-violet-500/20 dark:bg-violet-500/25',
    highlights: ['iOS & Android', 'React Native & PWAs', 'Connected Mobile Backends'],
  },
  'cloud-maintenance': {
    id: 'cloud-maintenance',
    number: '06',
    crumbLabel: 'Cloud & Support',
    badge: '06 · Cloud, APIs & Maintenance',
    headlineStart: 'Reliable Infrastructure. Seamless Integrations. ',
    headlineHighlight: 'Continuous Growth.',
    description:
      'We connect your technology ecosystem through cloud deployment, database architecture, API integrations and ongoing technical support.',
    primaryCta: 'Explore Cloud Solutions',
    secondaryCta: 'Discuss Infrastructure',
    bgClass: 'svc-hero-cloud',
    badgeClass:
      'bg-amber-50 text-amber-800 border-amber-200/90 dark:bg-amber-500/12 dark:text-amber-300 dark:border-amber-400/30',
    highlightClass:
      'bg-gradient-to-r from-amber-600 via-orange-600 to-cyan-600 dark:from-amber-300 dark:via-orange-400 dark:to-cyan-300 bg-clip-text text-transparent',
    primaryBtnClass:
      'text-white bg-[#0B192C] hover:bg-[#162d4f] dark:bg-gradient-to-r dark:from-amber-400 dark:to-cyan-400 dark:text-slate-950 dark:hover:from-amber-300 dark:hover:to-cyan-300 shadow-lg shadow-amber-500/20',
    orb1Class: 'bg-amber-400/22 dark:bg-amber-500/22',
    orb2Class: 'bg-cyan-400/20 dark:bg-cyan-400/22',
    highlights: ['Firebase & PostgreSQL', 'CI/CD & Cloud Hosting', 'Security & Ongoing Care'],
  },
};

const SERVICE_NAMES_BY_CATEGORY: Record<string, string[]> = Object.fromEntries(
  SERVICE_CATEGORIES.map((cat) => [cat.id, cat.services.map((s) => s.name)])
);

interface MarqueeTheme {
  stripClass: string;
  itemClass: string;
  dotClass: string;
}

const MARQUEE_THEMES: Record<string, MarqueeTheme> = {
  'web-software': {
    stripClass:
      'border-blue-200/70 dark:border-blue-400/15 bg-white/55 dark:bg-[#071124]/60',
    itemClass:
      'text-[#1e3a5f]/85 hover:text-blue-700 dark:text-slate-200/85 dark:hover:text-cyan-300',
    dotClass: 'text-blue-500/55 dark:text-cyan-400/55',
  },
  'ai-automation': {
    stripClass:
      'border-cyan-200/70 dark:border-cyan-400/15 bg-white/55 dark:bg-[#070f22]/60',
    itemClass:
      'text-[#153c4f]/85 hover:text-cyan-700 dark:text-slate-200/85 dark:hover:text-cyan-300',
    dotClass: 'text-cyan-500/55 dark:text-violet-400/60',
  },
  'crm-systems': {
    stripClass:
      'border-violet-200/70 dark:border-violet-400/15 bg-white/55 dark:bg-[#0c0e24]/60',
    itemClass:
      'text-[#2c1e54]/85 hover:text-violet-700 dark:text-slate-200/85 dark:hover:text-violet-300',
    dotClass: 'text-violet-500/55 dark:text-violet-400/55',
  },
  'digital-growth': {
    stripClass:
      'border-emerald-200/70 dark:border-emerald-400/15 bg-white/55 dark:bg-[#061520]/60',
    itemClass:
      'text-[#134234]/85 hover:text-emerald-700 dark:text-slate-200/85 dark:hover:text-emerald-300',
    dotClass: 'text-emerald-500/55 dark:text-emerald-400/55',
  },
  'mobile-apps': {
    stripClass:
      'border-indigo-200/70 dark:border-indigo-400/15 bg-white/55 dark:bg-[#0a0f25]/60',
    itemClass:
      'text-[#1f2957]/85 hover:text-indigo-700 dark:text-slate-200/85 dark:hover:text-indigo-300',
    dotClass: 'text-indigo-500/55 dark:text-indigo-400/55',
  },
  'cloud-maintenance': {
    stripClass:
      'border-amber-200/70 dark:border-amber-400/15 bg-white/55 dark:bg-[#0b1020]/60',
    itemClass:
      'text-[#4a2e0b]/85 hover:text-amber-700 dark:text-slate-200/85 dark:hover:text-amber-300',
    dotClass: 'text-amber-500/60 dark:text-amber-400/55',
  },
};

interface HeroServiceMarqueeProps {
  categoryId: string;
  label: string;
  serviceNames: string[];
}

function HeroServiceMarquee({ categoryId, label, serviceNames }: HeroServiceMarqueeProps) {
  const theme = MARQUEE_THEMES[categoryId] ?? MARQUEE_THEMES['web-software'];
  const durationSeconds =
    categoryId === 'web-software' ? 34 : Math.max(26, Math.round(serviceNames.length * 4.8));

  return (
    <div
      aria-label={`${label} services`}
      className={`relative z-10 border-t backdrop-blur-xs py-3.5 sm:py-4 ${theme.stripClass}`}
    >
      <div className="svc-hero-marquee">
        <div
          className="svc-hero-marquee-track"
          style={{ '--marquee-duration': `${durationSeconds}s` } as React.CSSProperties}
        >
          {[0, 1, 2].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex > 0 ? 'true' : undefined}
              className="svc-hero-marquee-group"
            >
              {serviceNames.map((serviceName) => (
                <span
                  key={`${dupIndex}-${serviceName}`}
                  className="inline-flex items-center shrink-0"
                >
                  <span
                    className={`svc-hero-marquee-item px-4 sm:px-6 text-xs sm:text-[13px] md:text-sm font-medium tracking-[0.02em] whitespace-nowrap select-none cursor-default ${theme.itemClass}`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {serviceName}
                  </span>
                  <span aria-hidden="true" className={`text-xs select-none ${theme.dotClass}`}>
                    •
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CategoryHero({
  categoryId,
  navigate,
  onResetOverview,
  onExploreClick,
}: CategoryHeroProps) {
  const config = HERO_CONFIGS[categoryId] ?? HERO_CONFIGS['ai-automation'];
  const categoryServiceNames = SERVICE_NAMES_BY_CATEGORY[config.id] ?? [];
  const showServiceMarquee = categoryServiceNames.length > 0;

  return (
    <section
      key={config.id}
      className={`${config.bgClass} relative overflow-hidden pt-24 sm:pt-28 lg:pt-32 ${
        showServiceMarquee ? 'pb-0' : 'pb-14 sm:pb-18 lg:pb-20'
      } border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300`}
    >
      <div className="svc-grid-overlay absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div
        className={`pointer-events-none absolute -top-24 right-[8%] w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl opacity-50 dark:opacity-35 ${config.orb1Class}`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute bottom-0 left-[4%] w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-3xl opacity-40 dark:opacity-30 ${config.orb2Class}`}
        aria-hidden="true"
      />

      <div
        className={`svc-hero-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10 ${
          showServiceMarquee ? 'pb-12 sm:pb-14 lg:pb-16' : ''
        }`}
      >
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
          <ol className="inline-flex flex-wrap items-center gap-2 text-xs font-mono-tech text-slate-500 dark:text-slate-400">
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
            <li>
              <button
                type="button"
                onClick={onResetOverview}
                className="hover:text-[#0B192C] dark:hover:text-white transition-colors cursor-pointer"
              >
                Services
              </button>
            </li>
            <li aria-hidden="true" className="text-slate-400 dark:text-slate-600">/</li>
            <li aria-current="page" className="text-[#0B192C] dark:text-cyan-400 font-semibold">
              {config.crumbLabel}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 xl:col-span-7">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono-tech font-semibold border shadow-2xs mb-5 ${config.badgeClass}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              <span>{config.badge}</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.08] text-[#0B192C] dark:text-white mb-5"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {config.headlineStart}
              <span className={config.highlightClass}>{config.headlineHighlight}</span>
              {config.headlineEnd ?? ''}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#475569] dark:text-slate-300/90 leading-relaxed max-w-xl mb-7 sm:mb-8">
              {config.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-7">
              <Magnetic className="inline-flex w-full sm:w-auto">
                <a
                  href="#service-architecture"
                  onClick={(e) => {
                    e.preventDefault();
                    onExploreClick();
                  }}
                  className={`group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer w-full sm:w-auto ${config.primaryBtnClass}`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>{config.primaryCta}</span>
                  <LucideIcon name="arrow-right" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </Magnetic>

              <a
                href={pathFor('contact')}
                onClick={linkClick(() => navigate('contact'))}
                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-[#0B192C] dark:text-white bg-white/90 dark:bg-slate-900/75 border border-slate-300/90 dark:border-slate-700 hover:border-[#0B192C] dark:hover:border-cyan-400/60 hover:bg-slate-50 dark:hover:bg-slate-800/80 shadow-xs transition-all duration-200 cursor-pointer w-full sm:w-auto"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <span>{config.secondaryCta}</span>
                <LucideIcon name="chevron-right" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Key Capability Highlights */}
            <div className="flex flex-wrap items-center gap-2">
              {config.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono-tech bg-white/85 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-800 text-[#334155] dark:text-slate-300"
                >
                  <LucideIcon name="check-circle" className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right Bespoke Interactive Visual Column */}
          <div className="lg:col-span-6 xl:col-span-5">
            {renderUpgradedCategoryVisual(config.id)}
          </div>
        </div>
      </div>

      {/* Bottom Infinite Service Names Marquee — Inside Category Hero Box */}
      {showServiceMarquee && (
        <HeroServiceMarquee
          categoryId={config.id}
          label={config.crumbLabel}
          serviceNames={categoryServiceNames}
        />
      )}
    </section>
  );
}
