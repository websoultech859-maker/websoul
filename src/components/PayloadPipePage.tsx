import React, { useEffect, useRef, useState } from 'react';

const BOOKING_URL = 'https://websoul.trafft.com';
const IMG = '/automations/payloadpipe';
const heading = { fontFamily: "'Space Grotesk', sans-serif" };

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        transition: `opacity 500ms ease ${delay}ms, transform 500ms ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-700 dark:text-cyan-400 font-semibold block mb-3">
      {children}
    </span>
  );
}

function SectionTitle({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="max-w-3xl mb-8 sm:mb-12">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-3xl sm:text-4xl font-bold text-[#0B192C] dark:text-white tracking-tight" style={heading}>
        {title}
      </h2>
      {lead ? <p className="mt-4 text-base sm:text-lg leading-8 text-[#475569] dark:text-slate-400">{lead}</p> : null}
    </div>
  );
}

function Screenshot({ src, alt, caption, url }: { src: string; alt: string; caption: string; url: string }) {
  return (
    <figure className="min-w-0">
      <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-[#0B1020] shadow-xl">
        <div className="flex items-center gap-3 px-4 py-2.5 border-b border-white/10 bg-[#111a33]">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="text-[11px] font-mono-tech text-slate-400 truncate min-w-0">{url}</span>
          <span className="ml-auto shrink-0 rounded-md bg-amber-400/15 text-amber-300 text-[10px] font-mono-tech uppercase tracking-wider px-2 py-0.5">
            Demo data
          </span>
        </div>
        <img src={src} alt={alt} loading="lazy" decoding="async" width={1600} height={1000} className="block w-full h-auto" />
      </div>
      <figcaption className="mt-3 text-sm text-[#475569] dark:text-slate-400">{caption}</figcaption>
    </figure>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </svg>
  );
}

const keyFacts = [
  { value: '59 / 59', label: 'live tests passed', note: 'run against the production pipeline, Oct 2026' },
  { value: '1–3 s', label: 'typical delivery', note: 'lead received to CRM confirmation, in live tests' },
  { value: '1 of 3', label: 'copies delivered', note: 'when the same lead arrives 3 times at once' },
  { value: '0', label: 'leads lost', note: 'in every failure scenario we tested' },
];

const problems = [
  {
    title: 'Leads arrive from too many places',
    body: 'Meta Lead Ads, Google Ads lead forms and website forms each send leads in a different shape. Someone ends up copying them into the CRM, or wiring a separate automation for every form.',
  },
  {
    title: 'Duplicates and messy data',
    body: 'The same person submits twice, a platform retries a webhook, or a name arrives as "  jORDAN   lee ". Sales teams waste time on duplicate records and bad phone numbers.',
  },
  {
    title: 'Failures nobody sees',
    body: 'When the CRM is down for a minute, an automation can error out, and without monitoring the lead is easy to miss. Often nobody notices until a prospect says they were never called.',
  },
  {
    title: 'Per-task pricing that grows with success',
    body: 'Task-based automation tools bill by usage, so the cost grows with lead volume. The more your campaigns work, the more you pay to move the same data.',
  },
];

const sources = [
  { name: 'Meta Lead Ads', detail: 'Facebook & Instagram, via your connector' },
  { name: 'Google Ads', detail: 'Lead form assets' },
  { name: 'Website forms', detail: 'Any form or tool that sends a webhook' },
  { name: 'Stripe', detail: 'Signed payment events' },
];

const steps = [
  { name: 'Authenticate', detail: 'API key, Google key or Stripe signature checked before anything runs' },
  { name: 'Clean & validate', detail: 'Emails lowercased, names tidied, phones reduced to digits, bad emails rejected' },
  { name: 'De-duplicate', detail: 'Platform lead ID when there is one, otherwise email + phone on the same day; the lead is claimed before delivery' },
  { name: 'Deliver', detail: 'Sent to every destination over HTTPS, retried on temporary errors' },
];

const destinations = [
  { name: 'Your CRM', detail: 'Any CRM that accepts a webhook' },
  { name: 'Other tools', detail: 'Up to 3 destinations on Pro, unlimited on Custom' },
  { name: 'Delivery log', detail: 'Every lead and failure recorded per client' },
];

const rawLead = `{
  "leadgen_id": "1209384756",
  "form_id": "summer-campaign",
  "field_data": [
    { "name": "email",
      "values": ["  Jane.DOE@Example.COM "] },
    { "name": "full_name",
      "values": ["  José   Ñúñez  "] },
    { "name": "phone_number",
      "values": ["+1 (555) 010-2345"] }
  ]
}`;

const cleanLead = `{
  "email": "jane.doe@example.com",
  "name": "José Ñúñez",
  "phone": "+15550102345",
  "external_id": "1209384756",
  "processed_at": "2026-10-25T00:34:05Z"
}`;

const proofs = [
  { title: 'Same lead, three times, same instant', result: '1 delivered, 2 answered as duplicates', body: 'The lead is claimed in the database before delivery, so simultaneous retries cannot slip through.' },
  { title: 'Ten different leads at once', result: '10 of 10 delivered', body: 'A campaign spike is handled in parallel; the slowest of the ten answered in about 5 seconds.' },
  { title: 'CRM returns a server error', result: '3 attempts, then logged', body: 'Attempts are spaced 1 and 2 seconds apart. If the CRM is still down, the lead is logged as failed, the sender is told, and it can be sent again.' },
  { title: 'CRM rejects the lead (404)', result: 'No pointless retries', body: 'Permanent errors are logged after one attempt with the exact status, so the cause is visible in the dashboard.' },
  { title: 'Undelivered lead sent again', result: 'Processed, not blocked', body: 'A lead only counts as done once it is delivered, so a resend after an outage goes straight through.' },
  { title: 'Request without a valid key', result: 'Rejected (401)', body: 'Unauthenticated, forged-Stripe and wrong-key requests never reach the CRM or the database.' },
];

const testAreas = ['Delivery', 'Data cleaning', 'Duplicates', 'Security', 'Validation', 'Failure recovery', 'Concurrency', 'Google Ads', 'Database records'];

const security = [
  { title: 'Data isolated per client', body: 'Database rules let each client read only their own leads and logs. We verified from outside that a signed-out visitor can read nothing.' },
  { title: 'Every request authenticated', body: 'Keys are compared in constant time, Stripe events must carry a valid signature, and Google Ads keys are only accepted on the Google route.' },
  { title: 'HTTPS only, private networks blocked', body: 'Plain-HTTP destinations and internal addresses are refused before any data leaves the pipeline.' },
  { title: 'Secrets never forwarded', body: 'Your CRM receives the cleaned lead, never the PayloadPipe key or the sender\'s request headers.' },
];

const comparison: { row: string; pp: string; zap: string; ppWins: boolean }[] = [
  { row: 'Pricing', pp: 'Flat monthly fee, no per-task charges', zap: 'Task-based plans; cost scales with lead volume and steps', ppWins: true },
  { row: 'Duplicate leads', pp: 'Caught by platform ID, or email + phone on the same day, even when copies arrive at once', zap: 'Needs extra lookup steps, and depends on what the CRM integration offers', ppWins: true },
  { row: 'Data cleaning', pp: 'Built in for every mapped field', zap: 'Formatting steps you set up and maintain', ppWins: true },
  { row: 'When the CRM is down', pp: 'Retried, then logged as failed in the dashboard so it can be resent', zap: 'Zap errors; replay depends on plan and manual checks', ppWins: true },
  { row: 'Visibility for your team', pp: 'Client dashboard with every delivered and failed lead', zap: 'Run history inside your Zapier account', ppWins: true },
  { row: 'Ready-made app connectors', pp: 'Anything that sends or receives a webhook; CRM-specific formats built on request', zap: 'Thousands of ready-made app integrations', ppWins: false },
  { row: 'Setup', pp: 'Done for you, then monitored', zap: 'Do it yourself, or hire someone', ppWins: true },
];

const integrations = [
  { name: 'Google Ads lead forms', status: 'Direct', body: 'Paste the PayloadPipe URL and key into the lead form. Test leads are flagged so your CRM can tell them apart.' },
  { name: 'Website forms', status: 'Direct', body: 'Any form, landing page builder or tool that can send a webhook from a server.' },
  { name: 'Stripe', status: 'Direct', body: 'Payment events verified with Stripe\'s signature before they are processed.' },
  { name: 'Meta Lead Ads', status: 'Via connector today', body: 'Facebook and Instagram leads arrive through your existing connector and get full PayloadPipe processing. A direct Meta connection is planned.' },
];

const audiences = [
  { title: 'Real estate teams', body: 'Ad and website inquiries land in the CRM once, clean, while the prospect is still on their phone.' },
  { title: 'Home services and local businesses', body: 'Quote and booking requests from Google and Meta ads reach the team that calls back, without copy and paste.' },
  { title: 'Coaches and consultants', body: 'Lead magnets, booking forms and payments flow into one place, with no duplicate contacts.' },
  { title: 'Marketing agencies', body: 'We run lead delivery for each of your clients, and each one gets its own dashboard.' },
];

const plans = [
  {
    name: 'Basic',
    setup: '$99',
    monthly: '$29',
    blurb: 'One clean lead stream into one CRM.',
    features: ['Google Ads, website forms, and Meta via your connector', '1 destination', 'Cleaning, validation and de-duplication', 'Client dashboard and failure log'],
    featured: false,
  },
  {
    name: 'Pro',
    setup: '$249',
    monthly: '$59',
    blurb: 'For teams sending leads to more than one tool.',
    features: ['Everything in Basic', 'Up to 3 destinations', 'Stripe payment events', 'Custom CRM authentication headers'],
    featured: true,
  },
  {
    name: 'Custom',
    setup: 'From $499',
    monthly: 'From $99',
    blurb: 'For CRMs with their own format, or many sources.',
    features: ['Everything in Pro', 'Unlimited destinations', 'CRM-specific formats built for you', 'Additional sources on request'],
    featured: false,
  },
];

const faqs = [
  { q: 'Do we have to stop using Zapier?', a: 'No. You can switch one lead source at a time. For Meta leads, your existing connector can simply point at PayloadPipe instead of the CRM, so nothing breaks during the move.' },
  { q: 'Which CRMs does it work with?', a: 'Any CRM or tool that accepts leads at a webhook URL works on day one. CRMs that expect their own API format, such as HubSpot or Salesforce, are covered on the Custom plan, where we build that format for you.' },
  { q: 'What happens if our CRM goes down?', a: 'PayloadPipe retries temporary errors, then logs the lead as failed in your dashboard and tells the sender, so it can be resent. A failure is never silent.' },
  { q: 'Who can see our leads?', a: 'Only your team, through your own dashboard login, and Websoul staff who operate the service. Database rules isolate every client\'s data. See our Privacy Policy for details.' },
];

const stack = ['n8n (self-hosted)', 'Supabase Postgres', 'Row-level security', 'Next.js dashboard', 'Vercel', 'AWS'];

export function PayloadPipePage({ navigate }: { navigate: (page: any, id?: number) => void }) {
  return (
    <div className="bg-white dark:bg-[#0F172A] transition-colors duration-300">
      {/* HERO */}
      <section className="pt-24 sm:pt-32 pb-14 sm:pb-20 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <button
            type="button"
            onClick={() => navigate('automations')}
            className="text-xs sm:text-sm font-mono-tech text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white transition-colors cursor-pointer mb-6"
          >
            ← All automations
          </button>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <Eyebrow>Product build · Lead routing</Eyebrow>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#0B192C] dark:text-white tracking-tight leading-[1.08]" style={heading}>
                Every ad lead, cleaned and in your CRM within seconds.
              </h1>
              <p className="mt-6 text-base sm:text-lg leading-8 text-[#475569] dark:text-slate-400">
                PayloadPipe is the lead pipeline we built for businesses running Google and Meta ads. It collects leads from every source,
                fixes messy data, stops duplicates and delivers to your CRM, with a dashboard that shows every lead that arrived and every
                one that could not be delivered.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0B192C] dark:bg-blue-600 hover:bg-[#1E3A8A] dark:hover:bg-blue-500 text-white font-semibold rounded-xl px-6 py-3.5 transition-colors"
                  style={heading}
                >
                  Book a free call →
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-medium text-[#0B192C] dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                  style={heading}
                >
                  See how it works
                </a>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-6" delay={120}>
              <Screenshot
                src={`${IMG}/dashboard-overview.webp`}
                alt="Demo data. PayloadPipe client dashboard: 99.2% success rate, 248 delivered, 2 failed, and a table of recent Facebook, Google and website leads"
                caption="The client dashboard: delivery health and the latest leads by source."
                url="payloadpipe-dashboard.vercel.app/dashboard"
              />
            </Reveal>
          </div>

          <dl className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {keyFacts.map((f) => (
              <div key={f.label} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/60 p-4 sm:p-5">
                <dt className="text-xs font-mono-tech uppercase tracking-wider text-[#64748B] dark:text-slate-400">{f.label}</dt>
                <dd className="mt-1 text-2xl sm:text-3xl font-bold text-[#0B192C] dark:text-white" style={heading}>{f.value}</dd>
                <dd className="mt-1 text-xs text-[#64748B] dark:text-slate-500">{f.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* PROBLEM */}
        <section className="py-16 sm:py-24" aria-labelledby="pp-problem">
          <Reveal>
            <div id="pp-problem">
              <SectionTitle
                eyebrow="The problem"
                title="Ad leads are easy to buy and easy to lose."
                lead="Businesses running campaigns on several platforms usually glue them to the CRM with task-based automations. It works until volume grows, the CRM hiccups, or the same person submits twice."
              />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {problems.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <div className="h-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-[#0B192C] dark:text-white" style={heading}>{p.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#475569] dark:text-slate-400">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800 scroll-mt-24" aria-labelledby="pp-how">
          <Reveal>
            <div id="pp-how">
              <SectionTitle
                eyebrow="How it works"
                title="One pipeline from every ad platform to your CRM."
                lead="Each lead passes the same four checks, in order, before it reaches a destination. A lead that fails a check is answered with a clear reason instead of disappearing."
              />
            </div>
          </Reveal>
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.35fr_auto_1fr] gap-4 lg:gap-3 items-stretch">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 sm:p-5 bg-[#F8FAFC] dark:bg-slate-800/40">
                <h3 className="text-xs font-mono-tech uppercase tracking-widest text-[#64748B] dark:text-slate-400 mb-3">Sources</h3>
                <ul className="space-y-2.5">
                  {sources.map((s) => (
                    <li key={s.name} className="rounded-lg bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3 py-2.5">
                      <span className="block text-sm font-semibold text-[#0B192C] dark:text-white">{s.name}</span>
                      <span className="block text-xs text-[#64748B] dark:text-slate-400">{s.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-center text-blue-600 dark:text-blue-400" aria-hidden="true">
                <span className="text-2xl lg:rotate-0 rotate-90">→</span>
              </div>
              <div className="rounded-xl border-2 border-blue-600/70 dark:border-blue-500/70 p-4 sm:p-5 bg-blue-50/60 dark:bg-blue-500/10">
                <h3 className="text-xs font-mono-tech uppercase tracking-widest text-blue-700 dark:text-blue-300 mb-3">PayloadPipe</h3>
                <ol className="space-y-2.5">
                  {steps.map((s, i) => (
                    <li key={s.name} className="flex gap-3 rounded-lg bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3 py-2.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white text-xs font-bold" style={heading}>{i + 1}</span>
                      <span>
                        <span className="block text-sm font-semibold text-[#0B192C] dark:text-white">{s.name}</span>
                        <span className="block text-xs leading-5 text-[#64748B] dark:text-slate-400">{s.detail}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="flex items-center justify-center text-blue-600 dark:text-blue-400" aria-hidden="true">
                <span className="text-2xl lg:rotate-0 rotate-90">→</span>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 sm:p-5 bg-[#F8FAFC] dark:bg-slate-800/40">
                <h3 className="text-xs font-mono-tech uppercase tracking-widest text-[#64748B] dark:text-slate-400 mb-3">Destinations</h3>
                <ul className="space-y-2.5">
                  {destinations.map((d) => (
                    <li key={d.name} className="rounded-lg bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3 py-2.5">
                      <span className="block text-sm font-semibold text-[#0B192C] dark:text-white">{d.name}</span>
                      <span className="block text-xs text-[#64748B] dark:text-slate-400">{d.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-10 sm:mt-14 grid lg:grid-cols-2 gap-4 sm:gap-6">
              <figure className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-[#07111E]">
                <figcaption className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 text-xs font-mono-tech text-slate-300">
                  <span>What Meta sends</span>
                  <span className="text-rose-300">messy</span>
                </figcaption>
                <pre className="p-4 sm:p-5 text-[12px] sm:text-[13px] leading-relaxed text-slate-200 overflow-x-auto"><code>{rawLead}</code></pre>
              </figure>
              <figure className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-[#07111E]">
                <figcaption className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 text-xs font-mono-tech text-slate-300">
                  <span>What your CRM receives</span>
                  <span className="text-emerald-300">clean</span>
                </figcaption>
                <pre className="p-4 sm:p-5 text-[12px] sm:text-[13px] leading-relaxed text-slate-200 overflow-x-auto"><code>{cleanLead}</code></pre>
              </figure>
            </div>
            <p className="mt-4 text-sm text-[#475569] dark:text-slate-400">
              Based on one of our live tests: spaces trimmed, the email lowercased, accents kept, and the phone number reduced to digits.
              Fields you did not map are dropped, so the CRM only gets what it needs.
            </p>
          </Reveal>
        </section>

        {/* PROOF */}
        <section className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800" aria-labelledby="pp-proof">
          <Reveal>
            <div id="pp-proof">
              <SectionTitle
                eyebrow="Tested, not promised"
                title="59 live tests against the production pipeline. 59 passed."
                lead="We fired real requests at the live system and checked three things for each one: the response, what the receiving endpoint got, and what was written to the database. Two weaknesses the first run found were fixed and re-tested the same night."
              />
            </div>
          </Reveal>
          <div className="flex flex-wrap gap-2 mb-8">
            {testAreas.map((t) => (
              <span key={t} className="rounded-lg px-3 py-1.5 font-mono-tech text-xs border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-[#0B192C] dark:text-slate-200">
                {t}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {proofs.map((p, i) => (
              <Reveal key={p.title} delay={i * 50}>
                <div className="h-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 p-5">
                  <p className="text-xs font-mono-tech uppercase tracking-wider text-[#64748B] dark:text-slate-400">{p.title}</p>
                  <p className="mt-2 text-lg font-bold text-[#0B192C] dark:text-white" style={heading}>{p.result}</p>
                  <p className="mt-2 text-sm leading-6 text-[#475569] dark:text-slate-400">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* DASHBOARD */}
        <section className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800" aria-labelledby="pp-dashboard">
          <Reveal>
            <div id="pp-dashboard">
              <SectionTitle
                eyebrow="The dashboard"
                title="Your client sees every lead. You manage every client."
                lead="Each client gets a private dashboard. Websoul manages plans, destinations and access from one admin view. The screenshots below use demo data."
              />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
            <Reveal>
              <Screenshot
                src={`${IMG}/dashboard-logs.webp`}
                alt="Event logs listing delivered leads with source, external ID, destination and time, plus a Failed tab"
                caption="Logs: every delivered lead with its source and destination, and a separate tab for failures."
                url="payloadpipe-dashboard.vercel.app/dashboard/logs"
              />
            </Reveal>
            <Reveal delay={80}>
              <Screenshot
                src={`${IMG}/dashboard-connections.webp`}
                alt="Connections page with inbound URLs for Facebook Lead Ads, Google Ads lead forms, website forms and Stripe, and the client's destination URLs"
                caption="Connections: the inbound URL for each source and the CRMs leads are delivered to."
                url="payloadpipe-dashboard.vercel.app/dashboard/connections"
              />
            </Reveal>
            <Reveal className="lg:col-span-2">
              <Screenshot
                src={`${IMG}/admin-clients.webp`}
                alt="Admin view listing client workspaces with plan, active or paused status, login email and destination"
                caption="Admin: create client workspaces, set each plan, pause a client, or remove one with its login and destinations."
                url="payloadpipe-dashboard.vercel.app/admin"
              />
            </Reveal>
          </div>
        </section>

        {/* SECURITY */}
        <section className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800" aria-labelledby="pp-security">
          <Reveal>
            <div id="pp-security">
              <SectionTitle eyebrow="Security" title="Lead data is personal data. We treat it that way." />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {security.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <div className="h-full rounded-xl border border-slate-200 dark:border-slate-700 p-5 sm:p-6 bg-[#F8FAFC] dark:bg-slate-800/40">
                  <h3 className="text-lg font-bold text-[#0B192C] dark:text-white" style={heading}>{s.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#475569] dark:text-slate-400">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* COMPARISON */}
        <section className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800" aria-labelledby="pp-compare">
          <Reveal>
            <div id="pp-compare">
              <SectionTitle
                eyebrow="Compared with Zapier"
                title="Built for one job."
                lead="Zapier is excellent for connecting thousands of apps. PayloadPipe does one thing, moving ad leads into a CRM, and is built around the problems that job actually has."
              />
            </div>
          </Reveal>
          <Reveal>
            {/* Phones: one card per row so both columns stay readable */}
            <ul className="sm:hidden space-y-3">
              {comparison.map((c) => (
                <li key={c.row} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 p-4">
                  <p className="font-semibold text-[#0B192C] dark:text-slate-100 text-sm">{c.row}</p>
                  <dl className="mt-3 space-y-3 text-sm">
                    <div>
                      <dt className="text-[11px] font-mono-tech uppercase tracking-wider text-blue-700 dark:text-cyan-400">PayloadPipe</dt>
                      <dd className={`mt-1 flex gap-2 ${c.ppWins ? 'text-[#0B192C] dark:text-white' : 'text-[#475569] dark:text-slate-400'}`}>{c.ppWins ? <Check /> : null}<span>{c.pp}</span></dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-mono-tech uppercase tracking-wider text-[#64748B] dark:text-slate-500">Typical Zapier setup</dt>
                      <dd className={`mt-1 flex gap-2 ${c.ppWins ? 'text-[#475569] dark:text-slate-400' : 'text-[#0B192C] dark:text-white'}`}>{c.ppWins ? null : <Check />}<span>{c.zap}</span></dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
            <div className="hidden sm:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#F8FAFC] dark:bg-slate-800/60 text-[#0B192C] dark:text-white">
                  <tr>
                    <th scope="col" className="px-4 sm:px-5 py-3 font-semibold w-[22%]">&nbsp;</th>
                    <th scope="col" className="px-4 sm:px-5 py-3 font-semibold" style={heading}>PayloadPipe</th>
                    <th scope="col" className="px-4 sm:px-5 py-3 font-semibold" style={heading}>Typical Zapier setup</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  {comparison.map((c) => (
                    <tr key={c.row} className="align-top">
                      <th scope="row" className="px-4 sm:px-5 py-3.5 font-semibold text-[#0B192C] dark:text-slate-100">{c.row}</th>
                      <td className={`px-4 sm:px-5 py-3.5 ${c.ppWins ? 'text-[#0B192C] dark:text-white' : 'text-[#475569] dark:text-slate-400'}`}>
                        <span className="flex gap-2">{c.ppWins ? <Check /> : null}<span>{c.pp}</span></span>
                      </td>
                      <td className={`px-4 sm:px-5 py-3.5 ${c.ppWins ? 'text-[#475569] dark:text-slate-400' : 'text-[#0B192C] dark:text-white'}`}>
                        <span className="flex gap-2">{c.ppWins ? null : <Check />}<span>{c.zap}</span></span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-[#64748B] dark:text-slate-500">
              Zapier is a trademark of Zapier, Inc. Comparison reflects a typical multi-step lead Zap as of October 2026; your setup and plan may differ. See zapier.com/pricing for current pricing.
            </p>
          </Reveal>
        </section>

        {/* INTEGRATIONS */}
        <section className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800" aria-labelledby="pp-integrations">
          <Reveal>
            <div id="pp-integrations">
              <SectionTitle eyebrow="Lead sources" title="Where leads can come from today." />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {integrations.map((s, i) => (
              <Reveal key={s.name} delay={i * 60}>
                <div className="h-full rounded-xl border border-slate-200 dark:border-slate-700 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-bold text-[#0B192C] dark:text-white" style={heading}>{s.name}</h3>
                    <span className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-mono-tech uppercase tracking-wider ${s.status === 'Direct' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300' : 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300'}`}>
                      {s.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-[#475569] dark:text-slate-400">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* AUDIENCE */}
        <section className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800" aria-labelledby="pp-audience">
          <Reveal>
            <div id="pp-audience">
              <SectionTitle eyebrow="Who it's for" title="Teams that pay for leads and can't afford to lose them." />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={i * 50}>
                <div className="h-full rounded-xl border border-slate-200 dark:border-slate-700 p-5 bg-white dark:bg-slate-800/40">
                  <h3 className="text-base font-bold text-[#0B192C] dark:text-white" style={heading}>{a.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569] dark:text-slate-400">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800 scroll-mt-24" aria-labelledby="pp-pricing">
          <Reveal>
            <div id="pp-pricing">
              <SectionTitle
                eyebrow="Pricing"
                title="Flat monthly price. No per-lead or per-task fees."
                lead="A one-time setup fee covers connecting your sources, mapping your fields and testing delivery into your CRM. Billed monthly, no long-term contract."
              />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {plans.map((p, i) => (
              <Reveal key={p.name} delay={i * 70}>
                <div className={`h-full flex flex-col rounded-2xl p-6 sm:p-7 border ${p.featured ? 'border-2 border-blue-600 dark:border-blue-500 bg-blue-50/50 dark:bg-blue-500/10' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40'}`}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#0B192C] dark:text-white" style={heading}>{p.name}</h3>
                    {p.featured ? <span className="rounded-md bg-blue-600 text-white text-[11px] font-mono-tech uppercase tracking-wider px-2 py-0.5">Recommended</span> : null}
                  </div>
                  <p className="mt-1 text-sm text-[#475569] dark:text-slate-400">{p.blurb}</p>
                  <p className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-4xl font-bold text-[#0B192C] dark:text-white" style={heading}>{p.monthly}</span>
                    <span className="text-sm text-[#64748B] dark:text-slate-400">/ month</span>
                  </p>
                  <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">+ {p.setup} one-time setup</p>
                  <ul className="mt-6 space-y-2.5 flex-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2 text-sm text-[#334155] dark:text-slate-300"><Check />{f}</li>
                    ))}
                  </ul>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-7 inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold transition-colors ${p.featured ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'border border-slate-300 dark:border-slate-600 text-[#0B192C] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                    style={heading}
                  >
                    Book a call
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#64748B] dark:text-slate-500">Prices in US dollars, excluding any taxes. Ad spend and your CRM subscription are billed separately by those providers.</p>
        </section>

        {/* FAQ */}
        <section className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800" aria-labelledby="pp-faq">
          <Reveal>
            <div id="pp-faq">
              <SectionTitle eyebrow="Questions" title="Before you switch." />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 max-w-5xl">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-base font-bold text-[#0B192C] dark:text-white" style={heading}>{f.q}</h3>
                <p className="mt-2 text-sm leading-7 text-[#475569] dark:text-slate-400">
                  {f.a}
                  {f.q === 'Who can see our leads?' ? (
                    <>
                      {' '}
                      <button type="button" onClick={() => navigate('privacy')} className="text-blue-700 dark:text-blue-400 underline underline-offset-2 cursor-pointer">
                        Read the policy
                      </button>
                    </>
                  ) : null}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-2" aria-label="Built with">
            {stack.map((t) => (
              <span key={t} className="rounded-lg px-3 py-1.5 font-mono-tech text-xs border border-slate-200 dark:border-slate-700 text-[#475569] dark:text-slate-400">
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="pb-20 sm:pb-28">
          <Reveal>
            <div className="rounded-3xl bg-gradient-to-br from-[#0B192C] via-[#0F2747] to-[#0B192C] text-white p-8 sm:p-12 lg:p-14 border border-slate-800">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight max-w-2xl" style={{ ...heading, color: '#FFFFFF' }}>
                See your own leads flow through it.
              </h2>
              <p className="mt-4 max-w-2xl text-slate-300 leading-7">
                On a short call we look at where your leads come from today, send a test lead through PayloadPipe so you see exactly what your CRM would receive, and give you a fixed quote.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-500 px-6 py-3.5 font-semibold transition-colors"
                  style={heading}
                >
                  Book a free call →
                </a>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="inline-flex items-center justify-center rounded-xl border border-white/25 hover:bg-white/10 px-6 py-3.5 font-medium transition-colors cursor-pointer"
                  style={heading}
                >
                  Send us a message
                </button>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
