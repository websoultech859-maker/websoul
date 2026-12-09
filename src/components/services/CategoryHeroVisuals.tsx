import { useState } from 'react';
import { LucideIcon } from './ServiceIcons';

/* ==========================================================================
   UPGRADED RIGHT-SIDE HERO VISUAL CONSOLES (ALL 6 SERVICE PAGES)
   Interactive preview boxes tailored to each service with Light + Dark fidelity.
   ========================================================================== */

/** HERO 01 — WEB & SOFTWARE: Interactive Product Studio Console */
export function WebSoftwareHeroVisual() {
  const [tab, setTab] = useState<'ui' | 'code' | 'stack'>('ui');

  return (
    <div className="relative mx-auto max-w-xl lg:max-w-none">
      <div className="svc-glass rounded-2xl overflow-hidden border border-blue-200/90 dark:border-blue-500/30 shadow-2xl">
        {/* Top Console Chrome */}
        <div className="px-4 py-3 bg-slate-100/95 dark:bg-[#081022] border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <span className="text-[11px] font-mono-tech text-slate-600 dark:text-slate-300 truncate">
              websoul.studio/web-app
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono-tech font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-cyan-300 border border-blue-200/80 dark:border-blue-400/30 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-cyan-400" />
            Interactive Preview
          </span>
        </div>

        {/* Interactive Mode Switcher */}
        <div className="px-4 pt-3 pb-2 bg-white/80 dark:bg-[#0B1428] border-b border-slate-100 dark:border-slate-800/80 flex items-center gap-1.5 overflow-x-auto svc-no-scrollbar">
          {(
            [
              ['ui', 'SaaS UI Preview', 'layout-dashboard'],
              ['code', 'Typed API', 'code-2'],
              ['stack', 'Architecture', 'layers'],
            ] as const
          ).map(([id, label, icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer shrink-0 ${
                tab === id
                  ? 'bg-blue-600 text-white dark:bg-cyan-500 dark:text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80'
              }`}
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <LucideIcon name={icon} className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Console Body */}
        <div className="p-4 sm:p-5 bg-white/95 dark:bg-[#0A1222] min-h-[255px] flex flex-col justify-between">
          {tab === 'ui' && (
            <div className="space-y-3.5">
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-4 space-y-2 border-r border-slate-100 dark:border-slate-800 pr-2.5">
                  <div className="text-[10px] font-mono-tech uppercase tracking-wider text-blue-700 dark:text-cyan-400 font-semibold">
                    Workspace
                  </div>
                  {['Overview', 'Orders & Billing', 'Customers', 'API Keys'].map((nav, i) => (
                    <div
                      key={nav}
                      className={`px-2 py-1.5 rounded-lg text-[10px] font-medium truncate ${
                        i === 0
                          ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-800 dark:text-cyan-300 border border-blue-200/80 dark:border-blue-400/25 font-semibold'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {nav}
                    </div>
                  ))}
                </div>
                <div className="col-span-8 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      Production SaaS Dashboard
                    </span>
                    <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-400/25">
                      SSR + Edge
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800">
                      <div className="text-[9px] font-mono-tech text-slate-500 dark:text-slate-400">Checkout Flow</div>
                      <div className="text-xs font-bold text-[#0B192C] dark:text-white mt-0.5">Stripe Signed</div>
                    </div>
                    <div className="rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800">
                      <div className="text-[9px] font-mono-tech text-slate-500 dark:text-slate-400">Access Layer</div>
                      <div className="text-xs font-bold text-[#0B192C] dark:text-white mt-0.5">Role-Scoped Auth</div>
                    </div>
                  </div>
                  <div className="rounded-xl p-3 bg-gradient-to-br from-blue-50/90 to-cyan-50/50 dark:from-blue-500/10 dark:to-cyan-500/5 border border-blue-200/70 dark:border-blue-400/20">
                    <div className="flex items-center justify-between text-[10px] font-mono-tech text-blue-800 dark:text-cyan-300 mb-2">
                      <span>Responsive UI Grid</span>
                      <span>320px → 1920px</span>
                    </div>
                    <div className="grid grid-cols-6 gap-1.5">
                      <div className="col-span-4 h-9 rounded-lg bg-white/95 dark:bg-slate-900 border border-blue-200/70 dark:border-slate-700" />
                      <div className="col-span-2 h-9 rounded-lg bg-blue-600/15 dark:bg-cyan-400/20 border border-blue-300/60 dark:border-cyan-400/30" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'code' && (
            <div className="rounded-xl bg-[#0B192C] dark:bg-[#050A14] border border-blue-500/30 p-3.5 text-slate-200">
              <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-400 mb-2 pb-2 border-b border-white/10">
                <span className="text-cyan-400">src/api/checkout.ts</span>
                <span>TypeScript · Strict</span>
              </div>
              <pre className="text-[11px] font-mono-tech leading-relaxed overflow-x-auto">
                <code>
                  <span className="text-blue-400">export async function</span> createOrder(req: OrderInput) {'{\n'}
                  {'  '}<span className="text-blue-400">const</span> session = <span className="text-blue-400">await</span> stripe.checkout.create({'{'}
                  {'\n    '}mode: <span className="text-cyan-300">&apos;subscription&apos;</span>,
                  {'\n    '}customer: req.tenantId,
                  {'\n  }'});
                  {'\n  '}<span className="text-blue-400">return</span> {'{'} status: <span className="text-emerald-300">&apos;verified&apos;</span>, url: session.url {'}'};
                  {'\n}'}
                </code>
              </pre>
            </div>
          )}

          {tab === 'stack' && (
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { title: 'Frontend Core', detail: 'React 19, Next.js, Tailwind CSS', icon: 'globe' as const },
                { title: 'Backend & APIs', detail: 'Node.js, REST & signed webhooks', icon: 'webhook' as const },
                { title: 'Data Layer', detail: 'PostgreSQL, MongoDB, Firestore', icon: 'database' as const },
                { title: 'SEO & Delivery', detail: 'Prerendered HTML & Edge CDN', icon: 'zap' as const },
              ].map((row) => (
                <div
                  key={row.title}
                  className="rounded-xl p-3 bg-slate-50 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800"
                >
                  <div className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-cyan-400 flex items-center justify-center mb-1.5">
                    <LucideIcon name={row.icon} className="w-4 h-4" />
                  </div>
                  <div className="text-xs font-bold text-[#0B192C] dark:text-white">{row.title}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{row.detail}</div>
                </div>
              ))}
            </div>
          )}

          {/* Footer Engineering Check Bar */}
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">
            <span>Custom Built · Zero Templates</span>
            <span className="text-blue-700 dark:text-cyan-400 font-semibold">Full Source Ownership</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** HERO 02 — AI & AUTOMATION: DiziDash-Inspired Live AI Receptionist & Agent Console */
export function AiAutomationHeroVisual() {
  const [mode, setMode] = useState<'receptionist' | 'leads' | 'email'>('receptionist');

  const scenarios = {
    receptionist: {
      channel: 'Voice & WhatsApp Receptionist',
      incomingTitle: 'Incoming Enquiry · After Hours (9:14 PM)',
      incomingText:
        '“Hi, do you have an opening with Dr. Ahmed tomorrow evening around 6:30 PM?”',
      replyLabel: 'WebSoul AI Receptionist · Instant Reply',
      replyText:
        '“Yes — Dr. Ahmed has 6:30 PM and 7:00 PM open tomorrow. Shall I confirm 6:30 PM under your name and send a reminder?”',
      actions: [
        { label: 'Live Schedule Checked', status: 'Verified', icon: 'calendar-check' as const },
        { label: 'Booking & Reminders', status: 'Queued (-24h / -2h)', icon: 'check-circle' as const },
        { label: 'Missed-Call Text-Back', status: 'Armed', icon: 'phone-call' as const },
      ],
    },
    leads: {
      channel: 'Ad-to-CRM Lead Automation',
      incomingTitle: 'Meta & Google Ads Webhook · Real-Time',
      incomingText:
        'Raw submission received with messy casing, duplicate phone number, and missing routing tag.',
      replyLabel: 'WebSoul Lead Pipeline · Cleaned & Routed',
      replyText:
        'Validated email, stripped duplicate submission, enriched campaign source, and pushed clean deal into CRM with retry logging.',
      actions: [
        { label: 'Signature & Validation', status: 'Passed', icon: 'shield-check' as const },
        { label: 'Duplicate Guard', status: '1 Clean Record', icon: 'filter' as const },
        { label: 'CRM + Sales Alert', status: 'Synced', icon: 'database' as const },
      ],
    },
    email: {
      channel: 'AI Inbox Triage & Drafts',
      incomingTitle: 'Shared Operations Inbox · New Thread',
      incomingText:
        '“We need a revised invoice and delivery update for order #WS-419 before Friday.”',
      replyLabel: 'WebSoul Email Agent · Classified & Drafted',
      replyText:
        'Tagged as Billing + Urgent, extracted Order #WS-419, drafted contextual reply for staff approval, and notified Operations.',
      actions: [
        { label: 'Intent Classification', status: 'Billing · Urgent', icon: 'mail-check' as const },
        { label: 'Human-Review Draft', status: 'Ready in Gmail', icon: 'sparkles' as const },
        { label: 'Staff Escalation', status: 'Routed', icon: 'send' as const },
      ],
    },
  }[mode];

  return (
    <div className="relative mx-auto max-w-xl lg:max-w-none">
      <div className="svc-glass rounded-2xl overflow-hidden border border-cyan-200/90 dark:border-cyan-400/35 shadow-2xl relative">
        <div
          className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
          aria-hidden="true"
        />

        {/* Console Header */}
        <div className="px-4 py-3 bg-slate-100/90 dark:bg-[#081022] border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-600 text-white flex items-center justify-center shrink-0">
              <LucideIcon name="brain-circuit" className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#0B192C] dark:text-white truncate" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {scenarios.channel}
              </div>
              <div className="text-[10px] font-mono-tech text-slate-500 dark:text-cyan-300/90">
                Simulated Interactive Preview
              </div>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono-tech font-semibold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-400/30 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            24/7 Active
          </span>
        </div>

        {/* Scenario Switcher Tabs */}
        <div className="px-4 pt-3 pb-2 bg-white/85 dark:bg-[#0B1428] border-b border-slate-100 dark:border-slate-800/80 flex items-center gap-1.5 overflow-x-auto svc-no-scrollbar">
          {(
            [
              ['receptionist', 'AI Receptionist', 'phone-call'],
              ['leads', 'Lead Router', 'target'],
              ['email', 'Email Agent', 'mail-check'],
            ] as const
          ).map(([id, label, icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer shrink-0 ${
                mode === id
                  ? 'bg-[#0B192C] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80'
              }`}
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <LucideIcon name={icon} className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Live-Style Conversation & Action Feed */}
        <div className="p-4 sm:p-5 bg-white/95 dark:bg-[#091122] space-y-3">
          {/* Incoming Card */}
          <div className="rounded-xl p-3 bg-slate-50 dark:bg-slate-900/90 border border-slate-200/85 dark:border-slate-800">
            <div className="text-[10px] font-mono-tech uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-1">
              {scenarios.incomingTitle}
            </div>
            <p className="text-xs text-[#0B192C] dark:text-slate-200 leading-relaxed">
              {scenarios.incomingText}
            </p>
          </div>

          {/* Animated Signal Bar */}
          <div className="relative h-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden" aria-hidden="true">
            <div className="svc-flow-beam absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-violet-500 rounded-full" />
          </div>

          {/* AI Response Bubble */}
          <div className="rounded-xl p-3 bg-gradient-to-br from-cyan-50/90 to-violet-50/60 dark:from-cyan-500/12 dark:to-violet-500/12 border border-cyan-200/90 dark:border-cyan-400/30">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[10px] font-mono-tech uppercase tracking-wider text-cyan-800 dark:text-cyan-300 font-semibold">
                {scenarios.replyLabel}
              </span>
              <span className="text-[9px] font-mono-tech px-1.5 py-0.5 rounded bg-white/80 dark:bg-slate-900/80 text-violet-700 dark:text-violet-300 border border-violet-200/70 dark:border-violet-400/25">
                Guardrails On
              </span>
            </div>
            <p className="text-xs text-[#0B192C] dark:text-slate-100 leading-relaxed font-medium">
              {scenarios.replyText}
            </p>
          </div>

          {/* Executed Workflow Action Chips */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            {scenarios.actions.map((act) => (
              <div
                key={act.label}
                className="rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800"
              >
                <div className="flex items-center gap-1.5 text-cyan-700 dark:text-cyan-400 mb-1">
                  <LucideIcon name={act.icon} className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[10px] font-bold text-[#0B192C] dark:text-white truncate">
                    {act.label}
                  </span>
                </div>
                <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">
                  {act.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** HERO 03 — CRM & SYSTEMS: Interactive Pipeline & Client Portal Console */
export function CrmSystemsHeroVisual() {
  const [view, setView] = useState<'pipeline' | 'portal'>('pipeline');

  return (
    <div className="relative mx-auto max-w-xl lg:max-w-none">
      <div className="svc-glass rounded-2xl overflow-hidden border border-violet-200/90 dark:border-violet-500/35 shadow-2xl">
        <div className="px-4 py-3 bg-slate-100/90 dark:bg-[#0B0D20] border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-400/30 flex items-center justify-center">
              <LucideIcon name="briefcase" className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Connected Business Control Center
              </div>
              <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">
                Interactive Preview · Role-Scoped DB
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setView('pipeline')}
              className={`px-2.5 py-1 rounded-md text-[10px] font-semibold cursor-pointer transition-colors ${
                view === 'pipeline'
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              CRM Pipeline
            </button>
            <button
              type="button"
              onClick={() => setView('portal')}
              className={`px-2.5 py-1 rounded-md text-[10px] font-semibold cursor-pointer transition-colors ${
                view === 'portal'
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Client Portal
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-white/95 dark:bg-[#0B0E22] space-y-4">
          {view === 'pipeline' ? (
            <div className="grid grid-cols-3 gap-2.5">
              {[
                {
                  stage: 'Enquiry',
                  badge: 'bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-300',
                  items: ['Web Form Lead', 'WhatsApp Request'],
                },
                {
                  stage: 'Qualified',
                  badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300',
                  items: ['Proposal Sent', 'Call Booked'],
                },
                {
                  stage: 'Active',
                  badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
                  items: ['Portal Live', 'Auto-Billing'],
                },
              ].map((col) => (
                <div
                  key={col.stage}
                  className="rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2"
                >
                  <span className={`inline-block text-[9px] font-mono-tech font-semibold uppercase px-1.5 py-0.5 rounded ${col.badge}`}>
                    {col.stage}
                  </span>
                  {col.items.map((item) => (
                    <div
                      key={item}
                      className="rounded-lg p-2 bg-white dark:bg-[#111733] border border-slate-200/80 dark:border-slate-700/80"
                    >
                      <div className="text-[10px] font-semibold text-[#0B192C] dark:text-slate-100 leading-snug">
                        {item}
                      </div>
                      <div className="mt-1.5 h-1 w-2/3 rounded-full bg-violet-500/35" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2.5">
              {[
                { title: 'Order #4092 · In Transit', meta: 'Customer self-service tracking active', tag: 'Live Sync' },
                { title: 'Appointment Confirmation', meta: 'Calendar slot locked + automated SMS reminder', tag: 'Booked' },
                { title: 'Invoice & Account Documents', meta: 'Stripe payment status synced to client portal', tag: 'Paid' },
              ].map((row) => (
                <div
                  key={row.title}
                  className="rounded-xl p-3 bg-slate-50 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0B192C] dark:text-white truncate">{row.title}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{row.meta}</div>
                  </div>
                  <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded-md bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-200/80 dark:border-violet-400/25 shrink-0">
                    {row.tag}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            {[
              { label: 'Client Portal', icon: 'door-open' as const },
              { label: 'Scheduling', icon: 'calendar-clock' as const },
              { label: 'Inventory', icon: 'boxes' as const },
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
    </div>
  );
}

/** HERO 04 — GROWTH & SEO: Interactive Search Visibility & Funnel Console */
export function GrowthSeoHeroVisual() {
  const [view, setView] = useState<'seo' | 'funnel'>('seo');

  return (
    <div className="relative mx-auto max-w-xl lg:max-w-none">
      <div className="svc-glass rounded-2xl overflow-hidden border border-emerald-200/90 dark:border-emerald-500/35 shadow-2xl">
        <div className="px-4 py-3 bg-slate-100/90 dark:bg-[#07151E] border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <LucideIcon name="search-code" className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Growth &amp; Technical SEO Audit
            </span>
          </div>

          <div className="flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setView('seo')}
              className={`px-2.5 py-1 rounded-md text-[10px] font-semibold cursor-pointer ${
                view === 'seo' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Technical SEO
            </button>
            <button
              type="button"
              onClick={() => setView('funnel')}
              className={`px-2.5 py-1 rounded-md text-[10px] font-semibold cursor-pointer ${
                view === 'funnel' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              CRO Funnel
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-white/95 dark:bg-[#07131B] space-y-4">
          {view === 'seo' ? (
            <>
              <div className="rounded-xl p-3.5 bg-slate-50 dark:bg-slate-900/90 border border-slate-200/85 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">
                    Search Result &amp; Schema Preview
                  </span>
                  <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-400/30">
                    JSON-LD Valid
                  </span>
                </div>
                <div className="text-xs font-bold text-blue-700 dark:text-cyan-300">
                  yoursite.com/services — Prerendered Semantic HTML
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {['Canonical Clean', 'Sitemap XML', 'Fast LCP', 'Zero Duplicate Schema'].map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700"
                    >
                      ✓ {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-3 bg-slate-50/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800">
                <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-500 dark:text-slate-400 mb-1.5">
                  <span>Illustrative Search Visibility Trajectory</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Technical SEO</span>
                </div>
                <svg viewBox="0 0 360 84" className="w-full h-18" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="seoAreaV2" x1="0" y1="0" x2="0" y2="84" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#10B981" stopOpacity="0.28" />
                      <stop offset="1" stopColor="#06B6D4" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="seoLineV2" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#10B981" />
                      <stop offset="1" stopColor="#22D3EE" />
                    </linearGradient>
                  </defs>
                  <path d="M8 72 C74 68, 120 54, 175 42 C228 30, 278 20, 352 9 L352 82 L8 82 Z" fill="url(#seoAreaV2)" />
                  <path d="M8 72 C74 68, 120 54, 175 42 C228 30, 278 20, 352 9" stroke="url(#seoLineV2)" strokeWidth="2.6" strokeLinecap="round" />
                  <circle cx="175" cy="42" r="4" fill="#10B981" />
                  <circle cx="352" cy="9" r="4.5" fill="#22D3EE" />
                </svg>
              </div>
            </>
          ) : (
            <div className="space-y-2.5">
              {[
                { step: '01', title: 'High-Intent Search & Ad Entry', desc: 'Message-matched landing pages with sub-second mobile load.' },
                { step: '02', title: 'Frictionless Enquiry Capture', desc: 'Clear value proof, focused forms, and instant booking links.' },
                { step: '03', title: 'Clean Attribution & CRM Routing', desc: 'Privacy-respecting GA4 events synced straight to your pipeline.' },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl p-3 bg-emerald-50/60 dark:bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-400/25 flex items-start gap-3"
                >
                  <span className="text-[11px] font-mono-tech font-bold px-2 py-0.5 rounded bg-emerald-600 text-white shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-[#0B192C] dark:text-white">{item.title}</div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** HERO 05 — MOBILE APPS: Interactive Multi-Screen Smartphone Mockup */
export function MobileAppsHeroVisual() {
  const [screen, setScreen] = useState<'home' | 'bookings' | 'sync'>('home');

  return (
    <div className="relative mx-auto max-w-md lg:max-w-none flex items-center justify-center py-2">
      {/* Left Floating Card */}
      <div className="hidden sm:block svc-float-slow absolute left-0 top-8 z-20 w-44 rounded-xl p-3 svc-glass border border-blue-200/80 dark:border-blue-400/30 shadow-lg">
        <div className="flex items-center gap-2 mb-1">
          <LucideIcon name="atom" className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0" />
          <span className="text-[11px] font-bold text-[#0B192C] dark:text-white">Shared Core</span>
        </div>
        <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">
          iOS · Android · React Native
        </div>
      </div>

      {/* Interactive Smartphone Frame */}
      <div className="relative z-10 w-[264px] sm:w-[278px] rounded-[2.25rem] p-2.5 bg-[#0B192C] dark:bg-slate-800 border-2 border-slate-700 dark:border-indigo-400/45 shadow-2xl">
        <div className="w-20 h-4 mx-auto rounded-full bg-slate-950 mb-2" aria-hidden="true" />

        <div className="rounded-[1.6rem] bg-white dark:bg-[#0B1326] p-3.5 space-y-3 border border-slate-200/60 dark:border-slate-800 min-h-[285px] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-[9px] font-mono-tech uppercase text-indigo-600 dark:text-indigo-400 font-semibold">
                  Interactive Preview
                </div>
                <div className="text-xs font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  WebSoul Mobile App
                </div>
              </div>
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-white flex items-center justify-center">
                <LucideIcon name="smartphone" className="w-3.5 h-3.5" />
              </span>
            </div>

            {screen === 'home' && (
              <div className="space-y-2.5">
                <div className="rounded-xl p-3 bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-md">
                  <div className="text-[9px] font-mono-tech uppercase tracking-wider text-blue-100">
                    Unified Workspace
                  </div>
                  <div className="text-xs font-bold mt-1">Native-Feel Cross-Platform UI</div>
                  <div className="mt-2 flex gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-white/20 text-[9px] font-mono-tech">Fast Nav</span>
                    <span className="px-2 py-0.5 rounded-full bg-white/20 text-[9px] font-mono-tech">Offline UI</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Orders', icon: 'shopping-bag' as const },
                    { label: 'Bookings', icon: 'calendar-check' as const },
                    { label: 'Push Alerts', icon: 'zap' as const },
                    { label: 'Profile', icon: 'users' as const },
                  ].map((tile) => (
                    <div
                      key={tile.label}
                      className="rounded-lg p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center gap-1.5"
                    >
                      <LucideIcon name={tile.icon} className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span className="text-[10px] font-semibold text-[#0B192C] dark:text-slate-200">{tile.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {screen === 'bookings' && (
              <div className="space-y-2">
                {[
                  { title: 'Thu · 10:30 AM', sub: 'Confirmed · Push reminder set' },
                  { title: 'Fri · 04:00 PM', sub: 'Reschedulable in 1 tap' },
                  { title: 'Live Calendar Sync', sub: 'Connected to cloud API' },
                ].map((b) => (
                  <div key={b.title} className="rounded-lg p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                    <div className="text-[11px] font-bold text-[#0B192C] dark:text-white">{b.title}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">{b.sub}</div>
                  </div>
                ))}
              </div>
            )}

            {screen === 'sync' && (
              <div className="space-y-2">
                <div className="rounded-xl p-3 bg-indigo-50/80 dark:bg-indigo-500/15 border border-indigo-200/80 dark:border-indigo-400/25">
                  <div className="text-[11px] font-bold text-[#0B192C] dark:text-white">Shared Cloud API</div>
                  <div className="text-[10px] text-slate-600 dark:text-slate-300 mt-1">
                    Token auth, media uploads, and real-time sync shared across mobile &amp; web.
                  </div>
                </div>
                <div className="rounded-lg p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-[10px] font-mono-tech text-emerald-700 dark:text-emerald-400">
                  ✓ iOS &amp; Android Ready
                </div>
              </div>
            )}
          </div>

          {/* Interactive Phone Bottom Tab Bar */}
          <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-1">
            {(
              [
                ['home', 'Home'],
                ['bookings', 'Bookings'],
                ['sync', 'API Sync'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setScreen(id)}
                className={`py-1.5 rounded-lg text-[10px] font-semibold cursor-pointer transition-colors ${
                  screen === id
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Floating Card */}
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

/** HERO 06 — CLOUD & SUPPORT: Interactive Deployment & Security Console */
export function CloudSupportHeroVisual() {
  const [view, setView] = useState<'pipeline' | 'security'>('pipeline');

  return (
    <div className="relative mx-auto max-w-xl lg:max-w-none">
      <div className="svc-glass rounded-2xl overflow-hidden border border-amber-200/90 dark:border-amber-400/35 shadow-2xl">
        <div className="px-4 py-3 bg-slate-100/90 dark:bg-[#0D111F] border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <LucideIcon name="cloud-upload" className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span className="text-xs font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Cloud &amp; Reliability Console
            </span>
          </div>
          <div className="flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setView('pipeline')}
              className={`px-2.5 py-1 rounded-md text-[10px] font-semibold cursor-pointer ${
                view === 'pipeline' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              CI/CD
            </button>
            <button
              type="button"
              onClick={() => setView('security')}
              className={`px-2.5 py-1 rounded-md text-[10px] font-semibold cursor-pointer ${
                view === 'security' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              API &amp; Security
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-white/95 dark:bg-[#0B101D] space-y-4">
          {view === 'pipeline' ? (
            <>
              <div className="rounded-xl p-3.5 bg-[#0B192C] dark:bg-[#060B16] border border-slate-800 text-white">
                <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-400 mb-3">
                  <span className="text-amber-300 font-semibold">Automated Release Pipeline</span>
                  <span className="text-cyan-400">Zero-Downtime</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { label: 'Typecheck', status: 'Pass' },
                    { label: 'Build', status: 'Clean' },
                    { label: 'Edge Deploy', status: 'Live' },
                    { label: 'Monitor', status: 'Active' },
                  ].map((st, idx) => (
                    <div key={st.label} className="rounded-lg p-2 bg-white/5 border border-white/10 text-center">
                      <div className="text-[9px] font-mono-tech text-amber-300">0{idx + 1}</div>
                      <div className="text-[10px] font-bold text-white mt-0.5">{st.label}</div>
                      <div className="text-[9px] font-mono-tech text-cyan-300 mt-0.5">{st.status}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { name: 'Firestore / SQL', sub: 'Indexed Rules', icon: 'database' as const },
                  { name: 'Signed APIs', sub: 'Retry Protected', icon: 'plug-zap' as const },
                  { name: 'Ongoing Care', sub: 'Direct Support', icon: 'wrench' as const },
                ].map((node) => (
                  <div
                    key={node.name}
                    className="rounded-xl p-3 bg-slate-50 dark:bg-[#0D1528] border border-slate-200/85 dark:border-slate-800"
                  >
                    <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-500/15 border border-amber-200/80 dark:border-amber-400/30 text-amber-700 dark:text-amber-400 flex items-center justify-center mb-2">
                      <LucideIcon name={node.icon} className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-[11px] font-bold text-[#0B192C] dark:text-white leading-tight">{node.name}</div>
                    <div className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400 mt-0.5">{node.sub}</div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-2.5">
              {[
                { title: 'Webhook Signature Verification', detail: 'Rejects unsigned Stripe, Meta, or Twilio requests automatically.', badge: 'Verified' },
                { title: 'Rate Limiting & Input Guardrails', detail: 'Protects APIs and auth routes against brute-force & malformed payloads.', badge: 'Enforced' },
                { title: 'Database Tenant Isolation', detail: 'Strict server-side rules ensure zero cross-account data access.', badge: 'Hardened' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl p-3 bg-slate-50 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-bold text-[#0B192C] dark:text-white">{item.title}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{item.detail}</div>
                  </div>
                  <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-400/25 shrink-0">
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function renderUpgradedCategoryVisual(categoryId: string) {
  switch (categoryId) {
    case 'web-software':
      return <WebSoftwareHeroVisual />;
    case 'ai-automation':
      return <AiAutomationHeroVisual />;
    case 'crm-systems':
      return <CrmSystemsHeroVisual />;
    case 'digital-growth':
      return <GrowthSeoHeroVisual />;
    case 'mobile-apps':
      return <MobileAppsHeroVisual />;
    case 'cloud-maintenance':
      return <CloudSupportHeroVisual />;
    default:
      return <AiAutomationHeroVisual />;
  }
}
