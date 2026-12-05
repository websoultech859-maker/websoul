import React from 'react';
import { pathFor, linkClick } from '../../lib/links';
import type { Page } from '../../data/site';
import { SERVICE_CATEGORIES, CATEGORY_THEME_STYLES } from '../../data/servicesData';
import { Magnetic } from '../../motion';
import { LucideIcon } from './ServiceIcons';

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

/* ==========================================================================
   BESPOKE VISUAL COMPOSITIONS (6 COMPLETELY DIFFERENT HERO VISUALS)
   ========================================================================== */

/** HERO 01 VISUAL: Browser Window + SaaS Dashboard UI + Floating Code Card */
function WebSoftwareVisual() {
  return (
    <div className="relative mx-auto max-w-xl lg:max-w-none pt-2 pb-6 sm:pb-8">
      {/* Main Browser Mockup */}
      <div className="svc-glass rounded-2xl overflow-hidden border border-blue-200/80 dark:border-blue-500/25 shadow-xl">
        {/* Browser Chrome */}
        <div className="px-4 py-2.5 bg-slate-100/90 dark:bg-slate-900/95 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="px-3 py-1 rounded-md bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 text-[10px] font-mono-tech text-slate-500 dark:text-slate-300 truncate">
            https://app.yourproduct.com/workspace
          </div>
          <span className="text-[10px] font-mono-tech font-semibold text-blue-700 dark:text-cyan-400 shrink-0">
            SSR Ready
          </span>
        </div>

        {/* Rendered App Shell Preview */}
        <div className="p-4 sm:p-5 bg-white/90 dark:bg-[#0A1222]">
          <div className="grid grid-cols-12 gap-3">
            {/* Mini Sidebar */}
            <div className="col-span-3 space-y-2 border-r border-slate-100 dark:border-slate-800/90 pr-2.5">
              <div className="h-2.5 w-14 rounded-full bg-blue-600/80 dark:bg-cyan-400/80" />
              <div className="space-y-1.5 pt-2">
                <div className="h-6 rounded-md bg-blue-50 dark:bg-blue-500/15 border border-blue-200/80 dark:border-blue-400/30 flex items-center px-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-cyan-400" />
                </div>
                <div className="h-5 rounded-md bg-slate-100 dark:bg-slate-800/70" />
                <div className="h-5 rounded-md bg-slate-100 dark:bg-slate-800/70" />
                <div className="h-5 rounded-md bg-slate-100 dark:bg-slate-800/70" />
              </div>
            </div>

            {/* Dashboard Canvas */}
            <div className="col-span-9 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Custom SaaS Workspace
                  </div>
                  <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">
                    Component System · Typed API Layer
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono-tech bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-400/25">
                  Clean Build
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Frontend', val: 'React 19' },
                  { label: 'Backend', val: 'Node / API' },
                  { label: 'Checkout', val: 'Stripe' },
                ].map((tile) => (
                  <div
                    key={tile.label}
                    className="rounded-lg p-2 bg-slate-50 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800"
                  >
                    <div className="text-[9px] font-mono-tech text-slate-500 dark:text-slate-400">{tile.label}</div>
                    <div className="text-[11px] font-bold text-[#0B192C] dark:text-slate-100 mt-0.5">{tile.val}</div>
                  </div>
                ))}
              </div>

              {/* UI Wireframe Grid */}
              <div className="rounded-xl p-3 bg-gradient-to-br from-blue-50/80 to-cyan-50/50 dark:from-blue-500/10 dark:to-cyan-500/5 border border-blue-200/70 dark:border-blue-400/20">
                <div className="flex items-center justify-between text-[10px] font-mono-tech text-blue-800 dark:text-cyan-300 mb-2">
                  <span>Responsive Layout Matrix</span>
                  <span>Desktop · Tablet · Mobile</span>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  <div className="col-span-4 h-10 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-blue-200/60 dark:border-slate-700" />
                  <div className="col-span-2 h-10 rounded-lg bg-blue-600/15 dark:bg-cyan-400/15 border border-blue-300/60 dark:border-cyan-400/30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Code Snippet Card */}
      <div className="svc-float-slow mt-3 sm:mt-0 sm:absolute sm:-bottom-2 sm:-left-4 w-full sm:w-64 rounded-xl bg-[#0B192C] dark:bg-[#050A14] border border-blue-500/35 p-3.5 shadow-2xl">
        <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-400 mb-2">
          <span className="text-cyan-400">api/workspace.ts</span>
          <span>TS</span>
        </div>
        <pre className="text-[10px] font-mono-tech leading-relaxed text-slate-200 overflow-x-auto">
          <code>
            <span className="text-blue-400">export async function</span> buildApp() {'{\n'}
            {'  '}return <span className="text-cyan-300">{'{ fast: true, typed: true }'}</span>;{'\n}'}
          </code>
        </pre>
      </div>
    </div>
  );
}

/** HERO 02 VISUAL: AI Assistant Interface + Orbiting Connected Agent Nodes */
function AiAutomationVisual() {
  return (
    <div className="relative mx-auto max-w-xl lg:max-w-none">
      <div className="svc-glass rounded-2xl p-4 sm:p-5 border border-cyan-200/80 dark:border-cyan-400/30 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500" aria-hidden="true" />

        {/* Assistant Prompt Header */}
        <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 text-white flex items-center justify-center shadow-md">
              <LucideIcon name="brain-circuit" className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Agent Orchestration Hub
              </div>
              <div className="text-[10px] font-mono-tech text-slate-500 dark:text-cyan-300/90">
                Illustrative workflow architecture
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono-tech px-2.5 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-400/30">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400" />
            Guardrails On
          </span>
        </div>

        {/* Simulated Assistant Command Bubble */}
        <div className="my-4 rounded-xl p-3.5 bg-slate-50 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800">
          <div className="text-[10px] font-mono-tech uppercase tracking-wider text-violet-700 dark:text-violet-400 font-semibold mb-1">
            Trigger · Incoming Channel Event
          </div>
          <p className="text-xs text-[#0B192C] dark:text-slate-200 leading-relaxed">
            &ldquo;New enquiry received → Extract intent &amp; contact details → Check live schedule → Sync CRM &amp; escalate edge cases to staff.&rdquo;
          </p>
        </div>

        {/* Animated Signal Track */}
        <div className="relative h-1.5 rounded-full bg-slate-200/90 dark:bg-slate-800 overflow-hidden mb-4" aria-hidden="true">
          <div className="svc-flow-beam absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-violet-500 rounded-full" />
        </div>

        {/* Connected Specialized Agent Nodes */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { name: 'AI Receptionist', sub: 'Chat · WhatsApp', icon: 'phone-call' as const, color: 'text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/12 border-cyan-200/80 dark:border-cyan-400/30' },
            { name: 'Booking Agent', sub: 'Live Calendar', icon: 'calendar-check' as const, color: 'text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/12 border-blue-200/80 dark:border-blue-400/30' },
            { name: 'Lead Router', sub: 'CRM · n8n', icon: 'workflow' as const, color: 'text-violet-700 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/12 border-violet-200/80 dark:border-violet-400/30' },
          ].map((node, i) => (
            <div
              key={node.name}
              className={`${i === 1 ? 'svc-float-slow' : 'svc-float-alt'} rounded-xl p-3 bg-white dark:bg-[#0D1528] border border-slate-200/90 dark:border-slate-700/80 shadow-xs`}
            >
              <div className={`w-7 h-7 rounded-lg border flex items-center justify-center mb-2 ${node.color}`}>
                <LucideIcon name={node.icon} className="w-3.5 h-3.5" />
              </div>
              <div className="text-[11px] font-bold text-[#0B192C] dark:text-white leading-tight">{node.name}</div>
              <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400 mt-0.5">{node.sub}</div>
            </div>
          ))}
        </div>

        {/* Human Handoff Footer */}
        <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">
          <span>Deterministic Rules + LLM Reasoning</span>
          <span className="text-cyan-700 dark:text-cyan-400 font-semibold">Human Handoff Ready</span>
        </div>
      </div>
    </div>
  );
}

/** HERO 03 VISUAL: Custom CRM Sales Pipeline + Connected Database Panel */
function CrmSystemsVisual() {
  const columns = [
    {
      stage: 'New Enquiry',
      badge: 'bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-300',
      cards: ['Website Form Lead', 'WhatsApp Booking'],
    },
    {
      stage: 'Qualified',
      badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300',
      cards: ['Portal Scope Sent', 'API Spec Reviewed'],
    },
    {
      stage: 'Active Ops',
      badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
      cards: ['Client Portal Live', 'Auto-Invoicing'],
    },
  ];

  return (
    <div className="relative mx-auto max-w-xl lg:max-w-none">
      <div className="svc-glass rounded-2xl p-4 sm:p-5 border border-violet-200/80 dark:border-violet-500/30 shadow-xl">
        {/* CRM Top Bar */}
        <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-500/15 border border-violet-200 dark:border-violet-400/30 text-violet-700 dark:text-violet-300 flex items-center justify-center">
              <LucideIcon name="briefcase" className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Unified CRM &amp; Ops Pipeline
              </div>
              <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">
                Single Source of Truth · Role Access
              </div>
            </div>
          </div>
          <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-400/30">
            Synced DB
          </span>
        </div>

        {/* 3-Column Kanban Board Mockup */}
        <div className="grid grid-cols-3 gap-2.5 my-4">
          {columns.map((col) => (
            <div
              key={col.stage}
              className="rounded-xl p-2.5 bg-slate-50/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2"
            >
              <span className={`inline-block text-[9px] font-mono-tech font-semibold uppercase px-1.5 py-0.5 rounded ${col.badge}`}>
                {col.stage}
              </span>
              {col.cards.map((title) => (
                <div
                  key={title}
                  className="rounded-lg p-2 bg-white dark:bg-[#0F182D] border border-slate-200/80 dark:border-slate-700/80 shadow-2xs"
                >
                  <div className="text-[10px] font-semibold text-[#0B192C] dark:text-slate-100 leading-snug">
                    {title}
                  </div>
                  <div className="mt-1.5 h-1 w-2/3 rounded-full bg-violet-500/30 dark:bg-violet-400/35" />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Connected Modules Row */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-200/80 dark:border-slate-800">
          {[
            { label: 'Client Portal', icon: 'door-open' as const },
            { label: 'Booking Engine', icon: 'calendar-clock' as const },
            { label: 'Inventory & Logs', icon: 'boxes' as const },
          ].map((mod) => (
            <div
              key={mod.label}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-violet-50/70 dark:bg-violet-500/10 border border-violet-200/70 dark:border-violet-400/20 text-[10px] font-semibold text-violet-900 dark:text-violet-200"
            >
              <LucideIcon name={mod.icon} className="w-3.5 h-3.5 shrink-0 text-violet-600 dark:text-violet-400" />
              <span className="truncate">{mod.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** HERO 04 VISUAL: Search Visibility, Schema Validation & Conversion Funnel */
function GrowthSeoVisual() {
  return (
    <div className="relative mx-auto max-w-xl lg:max-w-none">
      <div className="svc-glass rounded-2xl p-4 sm:p-5 border border-emerald-200/80 dark:border-emerald-500/30 shadow-xl space-y-4">
        {/* Search & Technical SEO Card */}
        <div className="rounded-xl p-3.5 bg-white dark:bg-[#0A1621] border border-slate-200/85 dark:border-slate-800">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <LucideIcon name="search-code" className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-[11px] font-mono-tech font-semibold text-[#0B192C] dark:text-slate-200">
                Search &amp; Structured Data
              </span>
            </div>
            <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-400/30">
              JSON-LD Valid
            </span>
          </div>
          <div className="text-xs font-bold text-blue-700 dark:text-cyan-300">
            yoursite.com/solutions — Clean Semantic HTML
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {['Prerendered HTML', 'Canonical URLs', 'Sitemap XML', 'Core Web Vitals'].map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300"
              >
                ✓ {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Illustrative Growth Trajectory Curve (SVG — no fake stats) */}
        <div className="rounded-xl p-3.5 bg-slate-50/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-500 dark:text-slate-400 mb-2">
            <span>Illustrative Visibility &amp; Conversion Curve</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">SEO + CRO</span>
          </div>
          <svg viewBox="0 0 360 92" className="w-full h-20" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="growthArea" x1="0" y1="0" x2="0" y2="92" gradientUnits="userSpaceOnUse">
                <stop stopColor="#10B981" stopOpacity="0.28" />
                <stop offset="1" stopColor="#06B6D4" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="growthStroke" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#10B981" />
                <stop offset="1" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
            <path
              d="M8 78 C68 74, 110 62, 162 48 C215 34, 268 24, 352 10 L352 90 L8 90 Z"
              fill="url(#growthArea)"
            />
            <path
              d="M8 78 C68 74, 110 62, 162 48 C215 34, 268 24, 352 10"
              stroke="url(#growthStroke)"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle cx="162" cy="48" r="4" fill="#10B981" />
            <circle cx="352" cy="10" r="4.5" fill="#22D3EE" />
          </svg>
        </div>

        {/* Conversion Journey Strip */}
        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            { step: '01', label: 'Search Intent' },
            { step: '02', label: 'Fast Landing UX' },
            { step: '03', label: 'CRM Lead Sync' },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-lg p-2 bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-200/70 dark:border-emerald-400/20"
            >
              <div className="text-[9px] font-mono-tech text-emerald-700 dark:text-emerald-400 font-bold">{item.step}</div>
              <div className="text-[11px] font-bold text-[#0B192C] dark:text-white mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** HERO 05 VISUAL: Premium Smartphone Frame + Floating Cross-Platform Cards */
function MobileAppsVisual() {
  return (
    <div className="relative mx-auto max-w-md lg:max-w-none flex items-center justify-center py-2">
      {/* Left Floating Chip */}
      <div className="hidden sm:block svc-float-slow absolute left-0 top-8 z-20 w-44 rounded-xl p-3 svc-glass border border-blue-200/80 dark:border-blue-400/30 shadow-lg">
        <div className="flex items-center gap-2 mb-1">
          <LucideIcon name="atom" className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0" />
          <span className="text-[11px] font-bold text-[#0B192C] dark:text-white">Shared Codebase</span>
        </div>
        <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">
          iOS · Android · React Native
        </div>
      </div>

      {/* Smartphone Mockup */}
      <div className="relative z-10 w-[250px] sm:w-[268px] rounded-[2.2rem] p-2.5 bg-[#0B192C] dark:bg-slate-800 border-2 border-slate-700 dark:border-indigo-400/40 shadow-2xl">
        {/* Dynamic Notch */}
        <div className="w-20 h-4 mx-auto rounded-full bg-slate-950 mb-2" aria-hidden="true" />

        {/* App Screen */}
        <div className="rounded-[1.6rem] bg-white dark:bg-[#0B1326] p-3.5 space-y-3 border border-slate-200/60 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] font-mono-tech text-indigo-600 dark:text-indigo-400 font-semibold">
                Mobile Workspace
              </div>
              <div className="text-xs font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Native-Feel UX
              </div>
            </div>
            <span className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-white flex items-center justify-center">
              <LucideIcon name="smartphone" className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Highlight Card inside phone */}
          <div className="rounded-xl p-3 bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-md">
            <div className="text-[9px] font-mono-tech uppercase tracking-wider text-blue-100">
              Live Sync Active
            </div>
            <div className="text-xs font-bold mt-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Instant API &amp; Push Flows
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-[9px] font-mono-tech">Auth</span>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-[9px] font-mono-tech">Offline UI</span>
            </div>
          </div>

          {/* Quick Action Tiles */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Bookings', icon: 'calendar-check' as const },
              { label: 'Tracking', icon: 'compass' as const },
              { label: 'Alerts', icon: 'zap' as const },
              { label: 'Account', icon: 'users' as const },
            ].map((tile) => (
              <div
                key={tile.label}
                className="rounded-lg p-2 bg-slate-50 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 flex items-center gap-1.5"
              >
                <LucideIcon name={tile.icon} className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span className="text-[10px] font-semibold text-[#0B192C] dark:text-slate-200">{tile.label}</span>
              </div>
            ))}
          </div>

          {/* Bottom Tab Bar */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-around text-slate-400">
            <span className="w-6 h-1 rounded-full bg-indigo-600 dark:bg-indigo-400" />
            <span className="w-4 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="w-4 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>
        </div>
      </div>

      {/* Right Floating Chip */}
      <div className="hidden sm:block svc-float-alt absolute right-0 bottom-8 z-20 w-44 rounded-xl p-3 svc-glass border border-violet-200/80 dark:border-violet-400/30 shadow-lg">
        <div className="flex items-center gap-2 mb-1">
          <LucideIcon name="server-cog" className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
          <span className="text-[11px] font-bold text-[#0B192C] dark:text-white">Cloud Backend</span>
        </div>
        <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">
          Firebase · REST · Media
        </div>
      </div>
    </div>
  );
}

/** HERO 06 VISUAL: Deployment Pipeline + Database & Security Cluster */
function CloudSupportVisual() {
  const stages = [
    { label: 'Typecheck', status: 'Pass' },
    { label: 'Build', status: 'Ready' },
    { label: 'Deploy', status: 'Edge' },
    { label: 'Monitor', status: 'Active' },
  ];

  return (
    <div className="relative mx-auto max-w-xl lg:max-w-none">
      <div className="svc-glass rounded-2xl p-4 sm:p-5 border border-amber-200/80 dark:border-amber-400/30 shadow-xl space-y-4">
        {/* Deployment Pipeline Bar */}
        <div className="rounded-xl p-3.5 bg-[#0B192C] dark:bg-[#060B16] border border-slate-800 text-white">
          <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-400 mb-3">
            <span className="flex items-center gap-1.5 text-amber-300 font-semibold">
              <LucideIcon name="cloud-upload" className="w-3.5 h-3.5" />
              CI/CD Deployment Pipeline
            </span>
            <span className="text-cyan-400">Zero-Downtime</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {stages.map((st, idx) => (
              <div
                key={st.label}
                className="rounded-lg p-2 bg-white/5 border border-white/10 text-center"
              >
                <div className="text-[9px] font-mono-tech text-amber-300">0{idx + 1}</div>
                <div className="text-[11px] font-bold text-white mt-0.5">{st.label}</div>
                <div className="text-[9px] font-mono-tech text-cyan-300 mt-0.5">{st.status}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Connected Cloud & Database Nodes */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { name: 'Firestore / DB', sub: 'Indexed Rules', icon: 'database' as const },
            { name: 'Signed APIs', sub: 'Webhooks · Auth', icon: 'plug-zap' as const },
            { name: 'Security', sub: 'Rate Limiting', icon: 'shield-check' as const },
          ].map((node) => (
            <div
              key={node.name}
              className="rounded-xl p-3 bg-white dark:bg-[#0D1528] border border-slate-200/85 dark:border-slate-800 shadow-2xs"
            >
              <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-500/15 border border-amber-200/80 dark:border-amber-400/30 text-amber-700 dark:text-amber-400 flex items-center justify-center mb-2">
                <LucideIcon name={node.icon} className="w-3.5 h-3.5" />
              </div>
              <div className="text-[11px] font-bold text-[#0B192C] dark:text-white leading-tight">{node.name}</div>
              <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400 mt-0.5">{node.sub}</div>
            </div>
          ))}
        </div>

        {/* Ongoing Support Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-800 text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">
          <span>PostgreSQL · MongoDB · Firebase · Cloudinary</span>
          <span className="text-amber-700 dark:text-amber-400 font-semibold">Ongoing Support</span>
        </div>
      </div>
    </div>
  );
}

function renderCategoryVisual(categoryId: string) {
  switch (categoryId) {
    case 'web-software':
      return <WebSoftwareVisual />;
    case 'ai-automation':
      return <AiAutomationVisual />;
    case 'crm-systems':
      return <CrmSystemsVisual />;
    case 'digital-growth':
      return <GrowthSeoVisual />;
    case 'mobile-apps':
      return <MobileAppsVisual />;
    case 'cloud-maintenance':
      return <CloudSupportVisual />;
    default:
      return <AiAutomationVisual />;
  }
}

export function CategoryHero({
  categoryId,
  navigate,
  onResetOverview,
  onExploreClick,
}: CategoryHeroProps) {
  const config = HERO_CONFIGS[categoryId] ?? HERO_CONFIGS['ai-automation'];

  return (
    <section
      key={config.id}
      className={`${config.bgClass} relative overflow-hidden pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-18 lg:pb-20 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300`}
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

      <div className="svc-hero-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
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

          {/* Right Bespoke Visual Column */}
          <div className="lg:col-span-6 xl:col-span-5">
            {renderCategoryVisual(config.id)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   POLISHED CATEGORY NAVIGATION BAR DIRECTLY BELOW THE HERO
   ========================================================================== */

interface HeroCategoryNavBarProps {
  selectedHeroCategory: string | null;
  onSelectCategory: (categoryId: string | null) => void;
}

export function HeroCategoryNavBar({
  selectedHeroCategory,
  onSelectCategory,
}: HeroCategoryNavBarProps) {
  return (
    <div
      className="bg-slate-50/90 dark:bg-[#080E1C] border-b border-slate-200/80 dark:border-slate-800/90 transition-colors duration-300"
      aria-label="Service category hero switcher"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-3.5">
        <div className="svc-no-scrollbar flex items-center gap-2 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 lg:justify-between">
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            aria-pressed={selectedHeroCategory === null}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
              selectedHeroCategory === null
                ? 'bg-[#0B192C] text-white border-[#0B192C] dark:bg-white dark:text-slate-950 dark:border-white shadow-sm'
                : 'bg-white dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
            }`}
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <span>Overview</span>
          </button>

          {SERVICE_CATEGORIES.map((category) => {
            const isSelected = selectedHeroCategory === category.id;
            const catTheme = CATEGORY_THEME_STYLES[category.theme];
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-pressed={isSelected}
                className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                  isSelected
                    ? `${catTheme.tabActive} shadow-sm`
                    : 'bg-white dark:bg-slate-900/80 text-[#334155] dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <span className={`font-mono-tech text-[10px] ${isSelected ? 'opacity-90' : 'text-slate-400 dark:text-slate-500'}`}>
                  {category.number}
                </span>
                <LucideIcon
                  name={category.icon}
                  className={`w-3.5 h-3.5 shrink-0 ${isSelected ? '' : catTheme.iconText}`}
                />
                <span className="whitespace-nowrap">{category.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
