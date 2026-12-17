import { pathFor, linkClick } from '../lib/links';
import { Reveal, AnimatedStat } from '../motion';
import type { LucideIconName } from '../components/services/ServiceIcons';
import {
  type HeroDemoData,
  type CalculatorConfig,
  Calculator,
  BOOKING_URL,
  CaseStudyShell,
  CaseStudyHero,
  Section,
  SectionHeading,
  IconCard,
  CardGrid,
  StepCard,
  ListCard,
  ResultsPanel,
  ProofCard,
  CompareTable,
  Screenshot,
  PlanCard,
  FaqList,
  TagList,
  WorksWellWith,
  FinalCta,
  internalCta,
} from '../components/caseStudy/CaseStudyKit';

const IMG = '/automations/payloadpipe';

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

const problemIcons: LucideIconName[] = ['filter', 'boxes', 'zap', 'trending-up'];
const stepIcons: LucideIconName[] = ['shield-check', 'sparkles', 'filter', 'send'];
const stepTags = ['Security', 'Data quality', 'No duplicates', 'Retries built in'];
const securityIcons: LucideIconName[] = ['database', 'shield-check', 'globe', 'cog'];
const audienceIcons: LucideIconName[] = ['door-open', 'wrench', 'compass', 'briefcase'];

const bookCall = { label: 'Book a free call', href: BOOKING_URL, external: true };

const heroDemo: HeroDemoData = {
  kind: 'chat',
  title: 'Lead pipeline',
  status: '● Delivering leads live',
  messages: [
    { from: 'b', text: '⚡ New lead from Meta Lead Ads: "  José   Ñúñez  ", Jane.DOE@Example.COM', meta: '00:34:03' },
    { from: 'b', text: '🔐 Key checked. Request authenticated.', meta: '00:34:03' },
    { from: 'b', text: '🧹 Cleaned: José Ñúñez · jane.doe@example.com · +15550102345', meta: '00:34:04' },
    { from: 'b', text: '🔎 No duplicate found. Lead claimed before delivery.', meta: '00:34:04' },
    { from: 'b', text: 'Delivered ✅ to your CRM and logged in your dashboard.', meta: '00:34:05 · 1–3 s typical' },
  ],
  toasts: [
    { icon: 'zap', title: 'New lead: Meta Ads', sub: 'via your connector', tone: 'emerald' },
    { icon: 'filter', title: 'Cleaned & de-duplicated', sub: 'before delivery', tone: 'indigo' },
    { icon: 'send', title: 'Delivered to CRM', sub: 'retried if the CRM is down', tone: 'amber' },
  ],
};

const calc: CalculatorConfig = {
  title: 'What are lost and duplicate leads',
  accent: 'costing you?',
  lead: 'Move the sliders to match your campaigns. It takes 20 seconds.',
  inputs: [
    { id: 'leads', label: 'Ad and form leads per month', min: 50, max: 5000, step: 50, default: 300 },
    { id: 'lost', label: '% lost, duplicated or reaching the CRM late', min: 1, max: 40, step: 1, default: 8, unit: 'percent' },
    { id: 'convert', label: '% of leads that become customers', min: 1, max: 60, step: 1, default: 15, unit: 'percent' },
    { id: 'value', label: 'Average customer value', min: 50, max: 10000, step: 50, default: 500, unit: 'money' },
  ],
  compute: (v) => {
    const lost = v.leads * (v.lost / 100) * (v.convert / 100);
    const monthly = lost * v.value;
    return {
      label: 'Estimated revenue lost to dropped leads per year',
      yearly: monthly * 12,
      monthly,
      count: lost * 12,
      sub: '{month} every month · {count} customers lost a year',
      recover: 'Recover just half of those leads and you gain {half} a year.',
      tone: 'loss',
    };
  },
  cta: { label: 'Book a free call', href: BOOKING_URL, external: true },
  footnote: 'Estimate based on your slider values. On the call we send a test lead through and use your real lead volume.',
};

export function PayloadPipePage({ navigate }: { navigate: (page: any, id?: number) => void }) {
  return (
    <CaseStudyShell>
      <CaseStudyHero
        navigate={navigate}
        crumb="PayloadPipe"
        badge="Product build · Lead routing"
        title="Every ad lead, cleaned and in your CRM"
        accent="within seconds."
        lead={
          <p>
            PayloadPipe is the lead pipeline we built for businesses running Google and Meta ads. It collects leads from every source,
            fixes messy data, stops duplicates and delivers to your CRM, with a dashboard that shows every lead that arrived and every
            one that could not be delivered.
          </p>
        }
        primary={bookCall}
        secondary={{ label: 'See how it works', href: '#how-it-works' }}
        checks={['1–3 s typical delivery', 'Duplicates stopped', '0 leads lost in failure tests']}
        demo={heroDemo}
      />

      {/* PROBLEM */}
      <Section labelledBy="pp-problem">
        <SectionHeading
          id="pp-problem"
          pill="The problem"
          title="Ad leads are easy to buy and"
          accent="easy to lose."
          lead="Businesses running campaigns on several platforms usually glue them to the CRM with task-based automations. It works until volume grows, the CRM hiccups, or the same person submits twice."
        />
        <CardGrid cols={4}>
          {problems.map((p, i) => (
            <Reveal key={p.title}>
              <IconCard icon={problemIcons[i]} tone="rose" title={p.title} body={p.body} />
            </Reveal>
          ))}
        </CardGrid>
      </Section>

      {/* HOW IT WORKS */}
      <Section id="how-it-works" labelledBy="pp-how">
        <SectionHeading
          id="pp-how"
          pill="How it works"
          title="One pipeline from every ad platform"
          accent="to your CRM."
          lead="Each lead passes the same four checks, in order, before it reaches a destination. A lead that fails a check is answered with a clear reason instead of disappearing."
        />
        <CardGrid cols={4}>
          {steps.map((s, i) => (
            <Reveal key={s.name}>
              <StepCard n={i + 1} icon={stepIcons[i]} title={s.name} tag={stepTags[i]} body={s.detail} />
            </Reveal>
          ))}
        </CardGrid>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <Reveal>
            <ListCard icon="magnet" tone="cyan" title="Sources" items={sources} />
          </Reveal>
          <Reveal>
            <ListCard icon="plug-zap" tone="emerald" title="Destinations" items={destinations} />
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-14 sm:mt-20 grid lg:grid-cols-2 gap-5 sm:gap-6">
            <figure className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#07111E]">
              <figcaption className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-xs font-mono-tech text-slate-300">
                <span>What Meta sends</span>
                <span className="rounded-md bg-rose-500/15 px-2 py-0.5 text-rose-300">messy</span>
              </figcaption>
              <pre className="overflow-x-auto p-5 text-[12px] sm:text-[13px] leading-relaxed text-slate-200"><code>{rawLead}</code></pre>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#07111E]">
              <figcaption className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-xs font-mono-tech text-slate-300">
                <span>What your CRM receives</span>
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-emerald-300">clean</span>
              </figcaption>
              <pre className="overflow-x-auto p-5 text-[12px] sm:text-[13px] leading-relaxed text-slate-200"><code>{cleanLead}</code></pre>
            </figure>
          </div>
          <p className="mx-auto mt-5 max-w-3xl text-center text-sm leading-6 text-[#475569] dark:text-slate-400">
            Based on one of our live tests: spaces trimmed, the email lowercased, accents kept, and the phone number reduced to digits.
            Fields you did not map are dropped, so the CRM only gets what it needs.
          </p>
        </Reveal>
      </Section>

      <Calculator config={calc} />

      {/* RESULTS + PROOF */}
      <Section labelledBy="pp-proof">
        <SectionHeading
          id="pp-proof"
          pill="Tested, not promised"
          title="59 live tests against the production pipeline."
          accent="59 passed."
          lead="We fired real requests at the live system and checked three things for each one: the response, what the receiving endpoint got, and what was written to the database. Two weaknesses the first run found were fixed and re-tested the same night."
        />
        <ResultsPanel
          eyebrow="Results"
          title="What the live tests showed."
          body={<TagList items={testAreas} label="Areas covered by the tests" />}
          stats={keyFacts.map((f) => ({ value: <AnimatedStat value={f.value} />, label: f.label, note: f.note }))}
        />
        <div className="mt-6">
          <CardGrid cols={3}>
            {proofs.map((p) => (
              <Reveal key={p.title}>
                <ProofCard {...p} />
              </Reveal>
            ))}
          </CardGrid>
        </div>
      </Section>

      {/* COMPARISON */}
      <Section labelledBy="pp-compare">
        <SectionHeading
          id="pp-compare"
          pill="Compared with Zapier"
          title="Built for"
          accent="one job."
          lead="Zapier is excellent for connecting thousands of apps. PayloadPipe does one thing, moving ad leads into a CRM, and is built around the problems that job actually has."
        />
        <CompareTable
          themLabel="Typical Zapier setup"
          usLabel="PayloadPipe"
          rows={comparison.map((c) => ({ row: c.row, them: c.zap, us: c.pp, usWins: c.ppWins }))}
        />
        <p className="mt-4 text-xs text-[#64748B] dark:text-slate-500">
          Zapier is a trademark of Zapier, Inc. Comparison reflects a typical multi-step lead Zap as of October 2026; your setup and plan may differ. See zapier.com/pricing for current pricing.
        </p>
      </Section>

      {/* DASHBOARD */}
      <Section labelledBy="pp-dashboard">
        <SectionHeading
          id="pp-dashboard"
          pill="The dashboard"
          title="Your client sees every lead."
          accent="You manage every client."
          lead="Each client gets a private dashboard. Websoul manages plans, destinations and access from one admin view. The screenshots below use demo data."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Reveal className="lg:col-span-2">
            <Screenshot
              src={`${IMG}/dashboard-overview.webp`}
              alt="Demo data. PayloadPipe client dashboard: 99.2% success rate, 248 delivered, 2 failed, and a table of recent Facebook, Google and website leads"
              caption="The client dashboard: delivery health and the latest leads by source."
              url="payloadpipe-dashboard.vercel.app/dashboard"
              width={1600}
              height={1000}
            />
          </Reveal>
          <Reveal>
            <Screenshot
              src={`${IMG}/dashboard-logs.webp`}
              alt="Event logs listing delivered leads with source, external ID, destination and time, plus a Failed tab"
              caption="Logs: every delivered lead with its source and destination, and a separate tab for failures."
              url="payloadpipe-dashboard.vercel.app/dashboard/logs"
              width={1600}
              height={1000}
            />
          </Reveal>
          <Reveal>
            <Screenshot
              src={`${IMG}/dashboard-connections.webp`}
              alt="Connections page with inbound URLs for Facebook Lead Ads, Google Ads lead forms, website forms and Stripe, and the client's destination URLs"
              caption="Connections: the inbound URL for each source and the CRMs leads are delivered to."
              url="payloadpipe-dashboard.vercel.app/dashboard/connections"
              width={1600}
              height={1000}
            />
          </Reveal>
          <Reveal className="lg:col-span-2">
            <Screenshot
              src={`${IMG}/admin-clients.webp`}
              alt="Admin view listing client workspaces with plan, active or paused status, login email and destination"
              caption="Admin: create client workspaces, set each plan, pause a client, or remove one with its login and destinations."
              url="payloadpipe-dashboard.vercel.app/admin"
              width={1600}
              height={1000}
            />
          </Reveal>
        </div>
      </Section>

      {/* SECURITY */}
      <Section labelledBy="pp-security">
        <SectionHeading id="pp-security" pill="Security" title="Lead data is personal data." accent="We treat it that way." />
        <CardGrid cols={4}>
          {security.map((s, i) => (
            <Reveal key={s.title}>
              <IconCard icon={securityIcons[i]} tone="emerald" title={s.title} body={s.body} />
            </Reveal>
          ))}
        </CardGrid>
      </Section>

      {/* INTEGRATIONS */}
      <Section labelledBy="pp-integrations">
        <SectionHeading id="pp-integrations" pill="Lead sources" title="Where leads can" accent="come from today." />
        <CardGrid cols={4}>
          {integrations.map((s) => (
            <Reveal key={s.name}>
              <IconCard icon="webhook" tone={s.status === 'Direct' ? 'emerald' : 'amber'} badge={s.status} title={s.name} body={s.body} />
            </Reveal>
          ))}
        </CardGrid>
      </Section>

      {/* AUDIENCE */}
      <Section labelledBy="pp-audience">
        <SectionHeading id="pp-audience" pill="Who it's for" title="Teams that pay for leads and" accent="can't afford to lose them." />
        <CardGrid cols={4}>
          {audiences.map((a, i) => (
            <Reveal key={a.title}>
              <IconCard icon={audienceIcons[i]} tone="cyan" title={a.title} body={a.body} />
            </Reveal>
          ))}
        </CardGrid>
      </Section>

      {/* PRICING */}
      <Section id="pricing" labelledBy="pp-pricing">
        <SectionHeading
          id="pp-pricing"
          pill="Pricing"
          title="Flat monthly price."
          accent="No per-lead or per-task fees."
          lead="A one-time setup fee covers connecting your sources, mapping your fields and testing delivery into your CRM. Billed monthly, no long-term contract."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {plans.map((p) => (
            <Reveal key={p.name}>
              <PlanCard
                name={p.name}
                blurb={p.blurb}
                price={p.monthly}
                setup={`+ ${p.setup} one-time setup`}
                points={p.features}
                featured={p.featured}
                cta={{ label: 'Book a call', href: BOOKING_URL, external: true }}
              />
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-[#64748B] dark:text-slate-500">Prices in US dollars, excluding any taxes. Ad spend and your CRM subscription are billed separately by those providers.</p>
      </Section>

      {/* FAQ */}
      <Section labelledBy="pp-faq">
        <SectionHeading id="pp-faq" pill="FAQ" title="Before" accent="you switch." />
        <FaqList
          items={faqs.map((f) => ({
            q: f.q,
            a:
              f.q === 'Who can see our leads?' ? (
                <>
                  {f.a}{' '}
                  <a
                    href={pathFor('privacy')}
                    onClick={linkClick(() => navigate('privacy'))}
                    className="text-blue-700 dark:text-blue-400 underline underline-offset-2 cursor-pointer"
                  >
                    Read the policy
                  </a>
                </>
              ) : (
                f.a
              ),
          }))}
        />
        <div className="mt-12 flex justify-center">
          <TagList items={stack} label="Built with" />
        </div>
      </Section>

      <WorksWellWith current="payloadpipe" navigate={navigate} />

      <FinalCta
        icon="webhook"
        title="See your own leads"
        accent="flow through it."
        lead="On a short call we look at where your leads come from today, send a test lead through PayloadPipe so you see exactly what your CRM would receive, and give you a fixed quote."
        primary={bookCall}
        secondary={internalCta('Send us a message', 'contact', navigate)}
        checks={['Test lead sent live', 'Fixed quote', 'No long-term contract']}
      />
    </CaseStudyShell>
  );
}
