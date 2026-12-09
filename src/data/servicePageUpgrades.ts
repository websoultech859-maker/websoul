import type { LucideIconName } from '../components/services/ServiceIcons';
import type { CategoryThemeKey } from './servicesData';

/* ==========================================================================
   1. INTERACTIVE COST / IMPACT CALCULATOR CONFIGS (ALL 6 SERVICE PAGES)
   ========================================================================== */

export interface CalculatorSliderField {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  prefix?: string;
  suffix?: string;
  helper: string;
}

export interface CalculatorResult {
  primaryLabel: string;
  primaryValue: string;
  secondaryLabel: string;
  secondaryValue: string;
  breakdown: Array<{ label: string; value: string; note: string }>;
  formulaNote: string;
}

export interface ServiceCalculatorConfig {
  categoryId: string;
  theme: CategoryThemeKey;
  eyebrow: string;
  heading: string;
  subtitle: string;
  ctaLabel: string;
  inputs: CalculatorSliderField[];
  compute: (values: Record<string, number>) => CalculatorResult;
}

function fmtUsd(amount: number): string {
  return `$${Math.round(amount).toLocaleString('en-US')}`;
}

function fmtNum(val: number): string {
  return Math.round(val).toLocaleString('en-US');
}

export const SERVICE_CALCULATORS: Record<string, ServiceCalculatorConfig> = {
  'web-software': {
    categoryId: 'web-software',
    theme: 'blue',
    eyebrow: 'Website & Product Impact Calculator',
    heading: 'What is a slow or outdated website costing you?',
    subtitle:
      'Adjust your traffic and deal value below to see how much revenue a faster, conversion-focused web platform could unlock from visitors you already attract.',
    ctaLabel: 'Upgrade Your Web Platform',
    inputs: [
      {
        id: 'monthlyVisitors',
        label: 'Monthly Website Visitors',
        min: 500,
        max: 50000,
        step: 500,
        defaultValue: 6000,
        helper: 'Total monthly visits across organic, paid, and referral channels.',
      },
      {
        id: 'conversionLift',
        label: 'Target Conversion Rate Lift',
        min: 0.5,
        max: 4,
        step: 0.5,
        defaultValue: 1.5,
        suffix: '%',
        helper: 'Additional percentage of visitors converting after UX & speed upgrades.',
      },
      {
        id: 'leadToClose',
        label: 'Enquiry-to-Customer Close Rate',
        min: 10,
        max: 60,
        step: 5,
        defaultValue: 25,
        suffix: '%',
        helper: 'Share of qualified enquiries or checkouts that become paying clients.',
      },
      {
        id: 'avgOrderValue',
        label: 'Average Customer / Project Value',
        min: 150,
        max: 10000,
        step: 150,
        defaultValue: 1200,
        prefix: '$',
        helper: 'Typical revenue earned from a single new customer or order.',
      },
    ],
    compute: (v) => {
      const extraLeads = v.monthlyVisitors * (v.conversionLift / 100);
      const extraClients = extraLeads * (v.leadToClose / 100);
      const monthlyOpportunity = extraClients * v.avgOrderValue;
      const annualOpportunity = monthlyOpportunity * 12;
      return {
        primaryLabel: 'Estimated Monthly Revenue Opportunity',
        primaryValue: fmtUsd(monthlyOpportunity),
        secondaryLabel: 'Projected Annual Impact',
        secondaryValue: `${fmtUsd(annualOpportunity)} / yr`,
        breakdown: [
          { label: 'Extra Monthly Enquiries', value: `+${fmtNum(extraLeads)}`, note: 'From existing traffic' },
          { label: 'New Monthly Customers', value: `+${extraClients.toFixed(1)}`, note: `At ${v.leadToClose}% close rate` },
          { label: 'Template Overhead', value: '$0', note: '100% custom codebase' },
        ],
        formulaNote:
          'Calculated live as Visitors × Conversion Lift × Close Rate × Average Value. Actual outcomes depend on offer fit and traffic quality.',
      };
    },
  },

  'ai-automation': {
    categoryId: 'ai-automation',
    theme: 'cyan',
    eyebrow: 'Missed-Enquiry & Automation Calculator',
    heading: 'What are missed calls & slow replies costing you?',
    subtitle:
      'When enquiries go unanswered after hours or wait hours for a callback, prospects move on. Estimate what unanswered leads and repetitive manual tasks are costing your business each month.',
    ctaLabel: 'Deploy Your AI Workforce',
    inputs: [
      {
        id: 'missedPerWeek',
        label: 'Missed Calls or Delayed Enquiries / Week',
        min: 3,
        max: 120,
        step: 1,
        defaultValue: 18,
        helper: 'After-hours calls, unreturned voicemails, or slow web/WhatsApp replies.',
      },
      {
        id: 'avgClientValue',
        label: 'Average Customer / Job Value',
        min: 100,
        max: 5000,
        step: 50,
        defaultValue: 650,
        prefix: '$',
        helper: 'Typical value of a booked appointment, order, or service engagement.',
      },
      {
        id: 'closeRate',
        label: 'Close Rate on Answered Enquiries',
        min: 10,
        max: 65,
        step: 5,
        defaultValue: 30,
        suffix: '%',
        helper: 'Percentage of enquiries that book or buy when answered promptly.',
      },
      {
        id: 'adminHoursPerWeek',
        label: 'Repetitive Admin & Scheduling Hours / Week',
        min: 2,
        max: 50,
        step: 1,
        defaultValue: 12,
        suffix: ' hrs',
        helper: 'Time spent manually replying, chasing leads, or copying data into CRMs.',
      },
    ],
    compute: (v) => {
      const monthlyMissed = v.missedPerWeek * 4.33;
      const lostDeals = monthlyMissed * (v.closeRate / 100);
      const monthlyLostRevenue = lostDeals * v.avgClientValue;
      const annualLostRevenue = monthlyLostRevenue * 12;
      const monthlyHoursReclaimed = v.adminHoursPerWeek * 4.33 * 0.7;
      return {
        primaryLabel: 'Estimated Monthly Revenue Lost to Missed Enquiries',
        primaryValue: fmtUsd(monthlyLostRevenue),
        secondaryLabel: 'Annual Revenue at Risk',
        secondaryValue: `${fmtUsd(annualLostRevenue)} / yr`,
        breakdown: [
          { label: 'Missed Enquiries / Mo', value: fmtNum(monthlyMissed), note: 'Across calls & chat' },
          { label: 'Potentially Lost Deals', value: `~${lostDeals.toFixed(1)} / mo`, note: `At ${v.closeRate}% close rate` },
          { label: 'Admin Time Reclaimed', value: `~${fmtNum(monthlyHoursReclaimed)} hrs/mo`, note: 'At 70% task automation' },
        ],
        formulaNote:
          'Calculated live as (Missed Enquiries/Wk × 4.33) × Close Rate × Average Value. Illustrative estimate based purely on your slider inputs.',
      };
    },
  },

  'crm-systems': {
    categoryId: 'crm-systems',
    theme: 'violet',
    eyebrow: 'Operational Efficiency Calculator',
    heading: 'What are disconnected tools & manual tracking costing you?',
    subtitle:
      'Spreadsheets, scattered chat threads, and manual data entry silently drain skilled team hours every week. Estimate the operational cost of fragmented business systems.',
    ctaLabel: 'Build Your Connected System',
    inputs: [
      {
        id: 'teamSize',
        label: 'Staff Managing Ops, Bookings or Sales',
        min: 2,
        max: 40,
        step: 1,
        defaultValue: 6,
        helper: 'Team members copying updates between sheets, emails, and tools.',
      },
      {
        id: 'hoursLostPerPerson',
        label: 'Hours Lost per Person Weekly',
        min: 1,
        max: 15,
        step: 1,
        defaultValue: 5,
        suffix: ' hrs',
        helper: 'Time spent on duplicate entry, status lookups, and manual reporting.',
      },
      {
        id: 'hourlyCost',
        label: 'Average Hourly Team Cost',
        min: 15,
        max: 120,
        step: 5,
        defaultValue: 35,
        prefix: '$',
        suffix: '/hr',
        helper: 'Blended hourly wage or opportunity cost per staff member.',
      },
      {
        id: 'saasSeatSpend',
        label: 'Current Monthly Software Seat Spend',
        min: 0,
        max: 3000,
        step: 50,
        defaultValue: 450,
        prefix: '$',
        helper: 'Monthly spend on overlapping off-the-shelf tools your team outgrew.',
      },
    ],
    compute: (v) => {
      const monthlyHours = v.teamSize * v.hoursLostPerPerson * 4.33;
      const monthlyLaborCost = monthlyHours * v.hourlyCost;
      const totalMonthlyCost = monthlyLaborCost + v.saasSeatSpend;
      const annualCost = totalMonthlyCost * 12;
      return {
        primaryLabel: 'Estimated Monthly Operational Drag',
        primaryValue: fmtUsd(totalMonthlyCost),
        secondaryLabel: 'Annual Efficiency Opportunity',
        secondaryValue: `${fmtUsd(annualCost)} / yr`,
        breakdown: [
          { label: 'Manual Hours / Month', value: `${fmtNum(monthlyHours)} hrs`, note: `${v.teamSize} team members` },
          { label: 'Labor Cost of Rework', value: fmtUsd(monthlyLaborCost), note: `At $${v.hourlyCost}/hr` },
          { label: 'Tooling Spend', value: fmtUsd(v.saasSeatSpend), note: 'Per month' },
        ],
        formulaNote:
          'Calculated live as (Staff × Weekly Manual Hours × 4.33 × Hourly Cost) + Monthly Tooling Spend. Use your own numbers to benchmark custom CRM ROI.',
      };
    },
  },

  'digital-growth': {
    categoryId: 'digital-growth',
    theme: 'emerald',
    eyebrow: 'Search & Conversion Growth Calculator',
    heading: 'What is invisible search presence costing you?',
    subtitle:
      'Every month, high-intent buyers search for the services you deliver. Estimate the pipeline opportunity of pairing technical SEO with high-converting landing pages.',
    ctaLabel: 'Start Your Growth Plan',
    inputs: [
      {
        id: 'monthlySearches',
        label: 'Target High-Intent Monthly Searches',
        min: 500,
        max: 30000,
        step: 500,
        defaultValue: 4500,
        helper: 'Estimated monthly searches for your core service & buyer keywords.',
      },
      {
        id: 'clickShare',
        label: 'Target Organic Click Share',
        min: 2,
        max: 20,
        step: 1,
        defaultValue: 8,
        suffix: '%',
        helper: 'Percentage of target searches clicking through to your site.',
      },
      {
        id: 'pageConvRate',
        label: 'Landing Page Enquiry Rate',
        min: 1,
        max: 10,
        step: 0.5,
        defaultValue: 3.5,
        suffix: '%',
        helper: 'Share of qualified visitors submitting a quote request or booking.',
      },
      {
        id: 'avgDealValue',
        label: 'Average Value per Won Client',
        min: 200,
        max: 10000,
        step: 100,
        defaultValue: 1800,
        prefix: '$',
        helper: 'Typical revenue from one converted organic enquiry (assuming 25% close).',
      },
    ],
    compute: (v) => {
      const monthlyVisits = v.monthlySearches * (v.clickShare / 100);
      const monthlyLeads = monthlyVisits * (v.pageConvRate / 100);
      const wonClients = monthlyLeads * 0.25;
      const monthlyRevenue = wonClients * v.avgDealValue;
      const annualRevenue = monthlyRevenue * 12;
      return {
        primaryLabel: 'Projected Monthly Organic Pipeline Value',
        primaryValue: fmtUsd(monthlyRevenue),
        secondaryLabel: 'Projected Annual Organic Potential',
        secondaryValue: `${fmtUsd(annualRevenue)} / yr`,
        breakdown: [
          { label: 'Organic Visits / Mo', value: fmtNum(monthlyVisits), note: `At ${v.clickShare}% click share` },
          { label: 'Qualified Leads / Mo', value: `~${monthlyLeads.toFixed(1)}`, note: `At ${v.pageConvRate}% page CVR` },
          { label: 'Estimated Clients / Mo', value: `~${wonClients.toFixed(1)}`, note: 'Conservative 25% close' },
        ],
        formulaNote:
          'Calculated live as Searches × Click Share × Page Conversion Rate × 25% Close Rate × Deal Value. Illustrative forecast based on your inputs.',
      };
    },
  },

  'mobile-apps': {
    categoryId: 'mobile-apps',
    theme: 'indigo',
    eyebrow: 'Mobile Experience & Retention Calculator',
    heading: 'What is mobile friction costing your business?',
    subtitle:
      'Clunky mobile browser flows cause drop-offs and lost repeat orders. Estimate the business impact of a dedicated cross-platform app or installable mobile workspace.',
    ctaLabel: 'Scope Your Mobile App',
    inputs: [
      {
        id: 'activeCustomers',
        label: 'Active Monthly Mobile Customers / Users',
        min: 200,
        max: 20000,
        step: 200,
        defaultValue: 2000,
        helper: 'Customers or staff accessing your service from mobile devices.',
      },
      {
        id: 'repeatLift',
        label: 'Additional Repeat Bookings / Orders Rate',
        min: 2,
        max: 25,
        step: 1,
        defaultValue: 8,
        suffix: '%',
        helper: 'Share of users completing an extra booking/order via faster mobile UX.',
      },
      {
        id: 'avgTxValue',
        label: 'Average Booking or Order Value',
        min: 25,
        max: 1500,
        step: 25,
        defaultValue: 120,
        prefix: '$',
        helper: 'Typical transaction value per mobile order or booking.',
      },
      {
        id: 'supportHoursSaved',
        label: 'Manual Support / Coordination Hours Saved / Wk',
        min: 2,
        max: 35,
        step: 1,
        defaultValue: 8,
        suffix: ' hrs',
        helper: 'Time saved via self-service mobile tracking, notifications, and bookings.',
      },
    ],
    compute: (v) => {
      const extraTx = v.activeCustomers * (v.repeatLift / 100);
      const monthlyRevLift = extraTx * v.avgTxValue;
      const annualRevLift = monthlyRevLift * 12;
      const monthlyHoursSaved = v.supportHoursSaved * 4.33;
      return {
        primaryLabel: 'Estimated Monthly Mobile Revenue Lift',
        primaryValue: fmtUsd(monthlyRevLift),
        secondaryLabel: 'Projected Annual Mobile Impact',
        secondaryValue: `${fmtUsd(annualRevLift)} / yr`,
        breakdown: [
          { label: 'Extra Mobile Actions / Mo', value: `+${fmtNum(extraTx)}`, note: 'Repeat bookings / orders' },
          { label: 'Staff Time Saved / Mo', value: `${fmtNum(monthlyHoursSaved)} hrs`, note: 'Self-service mobile UX' },
          { label: 'Codebases Needed', value: '1', note: 'Shared iOS + Android core' },
        ],
        formulaNote:
          'Calculated live as Active Users × Repeat Rate Lift × Average Transaction Value. Based purely on your inputs.',
      };
    },
  },

  'cloud-maintenance': {
    categoryId: 'cloud-maintenance',
    theme: 'amber',
    eyebrow: 'Infrastructure & Reliability Calculator',
    heading: 'What are downtime & fragile integrations costing you?',
    subtitle:
      'Broken webhooks, slow databases, and unplanned outages disrupt revenue and pull engineers into firefighting. Estimate what unreliable infrastructure costs each year.',
    ctaLabel: 'Harden Your Infrastructure',
    inputs: [
      {
        id: 'downtimeHours',
        label: 'Hours of Outage or Broken Syncs / Month',
        min: 1,
        max: 24,
        step: 1,
        defaultValue: 4,
        suffix: ' hrs',
        helper: 'Combined site downtime, failed checkout webhooks, or stalled pipelines.',
      },
      {
        id: 'hourlyImpact',
        label: 'Revenue & Productivity Impact per Hour',
        min: 100,
        max: 5000,
        step: 100,
        defaultValue: 600,
        prefix: '$',
        suffix: '/hr',
        helper: 'Estimated business impact during an hour of degraded service.',
      },
      {
        id: 'firefightingHours',
        label: 'Manual Fixes & Maintenance Hours / Month',
        min: 2,
        max: 60,
        step: 2,
        defaultValue: 14,
        suffix: ' hrs',
        helper: 'Time spent manually re-entering failed records or patching urgent bugs.',
      },
      {
        id: 'engRate',
        label: 'Internal Engineering / Ops Hourly Cost',
        min: 25,
        max: 150,
        step: 5,
        defaultValue: 65,
        prefix: '$',
        suffix: '/hr',
        helper: 'Hourly cost of staff pulled away from roadmap work to fix issues.',
      },
    ],
    compute: (v) => {
      const outageCost = v.downtimeHours * v.hourlyImpact;
      const maintenanceCost = v.firefightingHours * v.engRate;
      const monthlyTotal = outageCost + maintenanceCost;
      const annualTotal = monthlyTotal * 12;
      return {
        primaryLabel: 'Estimated Monthly Cost of Instability',
        primaryValue: fmtUsd(monthlyTotal),
        secondaryLabel: 'Annual Reliability Opportunity',
        secondaryValue: `${fmtUsd(annualTotal)} / yr`,
        breakdown: [
          { label: 'Outage / Sync Loss / Mo', value: fmtUsd(outageCost), note: `${v.downtimeHours} hrs impacted` },
          { label: 'Firefighting Cost / Mo', value: fmtUsd(maintenanceCost), note: `${v.firefightingHours} manual hrs` },
          { label: 'Hours Reclaimed / Yr', value: `${fmtNum(v.firefightingHours * 12)} hrs`, note: 'Back to core roadmap' },
        ],
        formulaNote:
          'Calculated live as (Monthly Outage Hours × Hourly Impact) + (Monthly Fix Hours × Engineering Rate). Illustrative estimate from your inputs.',
      };
    },
  },
};

/* ==========================================================================
   2. COMPARISON SECTION CONFIGS ("NOT X. NOT Y." FOR ALL 6 SERVICE PAGES)
   ========================================================================== */

export interface ComparisonRow {
  feature: string;
  icon: LucideIconName;
  traditional: string;
  compromise: string;
  websoul: string;
}

export interface ServiceComparisonConfig {
  categoryId: string;
  theme: CategoryThemeKey;
  eyebrow: string;
  heading: string;
  subtitle: string;
  ctaLabel: string;
  columns: {
    traditional: { title: string; subtitle: string };
    compromise: { title: string; subtitle: string };
    websoul: { title: string; subtitle: string; badge: string };
  };
  rows: ComparisonRow[];
}

export const SERVICE_COMPARISONS: Record<string, ServiceComparisonConfig> = {
  'web-software': {
    categoryId: 'web-software',
    theme: 'blue',
    eyebrow: 'Why Custom Engineering Wins',
    heading: 'Not a bloated template. Not a fragile freelance patch.',
    subtitle:
      'See how WebSoul custom web & software engineering compares against drag-and-drop site builders and disconnected contractor handoffs.',
    ctaLabel: 'Build Your Custom Platform',
    columns: {
      traditional: { title: 'Template Page Builders', subtitle: 'Heavy themes & plugin bloat' },
      compromise: { title: 'Ad-Hoc Freelance Builds', subtitle: 'Inconsistent code & no roadmap' },
      websoul: {
        title: 'WebSoul Digital Engineering',
        subtitle: 'Clean React, Next.js & TypeScript',
        badge: 'WebSoul Standard',
      },
    },
    rows: [
      {
        feature: 'Speed & Core Web Vitals',
        icon: 'gauge',
        traditional: 'Bloated scripts slow mobile loads',
        compromise: 'Unoptimized assets & layout shifts',
        websoul: 'Lean bundles, WebP assets & prerendered HTML',
      },
      {
        feature: 'Custom Business Logic',
        icon: 'code-2',
        traditional: 'Locked into rigid theme blocks',
        compromise: 'Brittle workarounds hard to extend',
        websoul: 'Full-stack TypeScript APIs built for your rules',
      },
      {
        feature: 'Design Identity',
        icon: 'sparkles',
        traditional: 'Looks identical to competitors',
        compromise: 'Inconsistent spacing & mobile polish',
        websoul: 'Original design system with light & dark fidelity',
      },
      {
        feature: 'Technical SEO Foundation',
        icon: 'search-code',
        traditional: 'Duplicate markup & plugin conflicts',
        compromise: 'Client-only shell invisible to crawlers',
        websoul: 'Clean semantics, canonicals & JSON-LD schema',
      },
      {
        feature: 'Payments & Integrations',
        icon: 'webhook',
        traditional: 'Fragile third-party extensions',
        compromise: 'Unsigned webhooks with silent drops',
        websoul: 'Signed Stripe, CRM & REST API integrations',
      },
      {
        feature: 'Code Ownership & Scale',
        icon: 'layers',
        traditional: 'Platform lock-in & recurring add-ons',
        compromise: 'Hard to hand off or maintain',
        websoul: 'Clean, modular repository ready to scale',
      },
    ],
  },

  'ai-automation': {
    categoryId: 'ai-automation',
    theme: 'cyan',
    eyebrow: 'A Smarter Standard for Customer & Ops Automation',
    heading: 'Not voicemail. Not a rigid call centre.',
    subtitle:
      'Compare unanswered voicemails and scripted outsourced desks against a custom WebSoul AI workforce connected directly to your live schedules and CRM.',
    ctaLabel: 'Automate Your Operations',
    columns: {
      traditional: { title: 'Voicemail & Manual Callbacks', subtitle: 'Slow replies & missed leads' },
      compromise: { title: 'Call Centre / Basic Widget', subtitle: 'Scripted, costly & disconnected' },
      websoul: {
        title: 'WebSoul AI Workforce',
        subtitle: 'Custom AI agents + deterministic workflows',
        badge: 'WebSoul Advantage',
      },
    },
    rows: [
      {
        feature: 'Response Speed & Coverage',
        icon: 'phone-call',
        traditional: 'Prospects wait hours or hang up',
        compromise: 'Hold queues & shift-limited coverage',
        websoul: 'Instant 24/7 response across web, WhatsApp & SMS',
      },
      {
        feature: 'Live Scheduling & Booking',
        icon: 'calendar-check',
        traditional: 'Manual phone tag back and forth',
        compromise: 'Takes a message; staff still re-book',
        websoul: 'Reads live schedules, confirms & sends reminders',
      },
      {
        feature: 'CRM & Data Accuracy',
        icon: 'database',
        traditional: 'Sticky notes & forgotten follow-ups',
        compromise: 'Typo-prone manual entry & duplicates',
        websoul: 'Validated, deduplicated sync with retry protection',
      },
      {
        feature: 'Accuracy & Safety Guardrails',
        icon: 'shield-check',
        traditional: 'Inconsistent answers across staff',
        compromise: 'Off-script or robotic menu trees',
        websoul: 'Grounded strictly in your verified rules & services',
      },
      {
        feature: 'Complex Escalations',
        icon: 'headphones',
        traditional: 'Urgent requests buried in inbox',
        compromise: 'Frustrating transfers with lost context',
        websoul: 'Structured human handoff with full summary & priority',
      },
      {
        feature: 'Cost Scaling',
        icon: 'trending-up',
        traditional: 'Lost deals cost more than software',
        compromise: 'Per-minute fees & heavy headcount',
        websoul: 'Predictable custom pipelines built to scale cleanly',
      },
    ],
  },

  'crm-systems': {
    categoryId: 'crm-systems',
    theme: 'violet',
    eyebrow: 'Built Around Your Real Workflow',
    heading: 'Not messy spreadsheets. Not bloated enterprise software.',
    subtitle:
      'Stop forcing your team to choose between fragile spreadsheets and overpriced CRMs where you use 15% of the features.',
    ctaLabel: 'Design Your Business System',
    columns: {
      traditional: { title: 'Spreadsheets & Chat Threads', subtitle: 'Fragmented & error-prone' },
      compromise: { title: 'Rigid Off-the-Shelf CRMs', subtitle: 'High per-seat fees & clutter' },
      websoul: {
        title: 'WebSoul Custom Systems',
        subtitle: 'Tailored CRM, portals & dashboards',
        badge: 'Built To Fit',
      },
    },
    rows: [
      {
        feature: 'Workflow Alignment',
        icon: 'git-branch',
        traditional: 'Manual color-coding & copy-paste',
        compromise: 'Team bends process to fit software',
        websoul: 'Screens & stages match how you actually operate',
      },
      {
        feature: 'Customer Self-Service',
        icon: 'door-open',
        traditional: 'Clients email for every status update',
        compromise: 'Expensive portal add-on tier',
        websoul: 'Branded client portals built right into the core',
      },
      {
        feature: 'Data Isolation & Permissions',
        icon: 'shield-check',
        traditional: 'Anyone can edit or break formulas',
        compromise: 'Complex enterprise permission tiers',
        websoul: 'Server-enforced role & tenant access controls',
      },
      {
        feature: 'Automation & Lead Intake',
        icon: 'workflow',
        traditional: 'Manual exports from web forms',
        compromise: 'Extra Zapier tax for every connection',
        websoul: 'Direct webhook, booking, and billing integration',
      },
      {
        feature: 'Live Operational Visibility',
        icon: 'bar-chart-3',
        traditional: 'Stale weekly manual summaries',
        compromise: 'Cluttered reports nobody checks',
        websoul: 'Focused Today views, exception queues & logs',
      },
      {
        feature: 'Scaling Economics',
        icon: 'users',
        traditional: 'Breaks down as team grows',
        compromise: 'Per-seat costs balloon every hire',
        websoul: 'Own your platform with predictable hosting costs',
      },
    ],
  },

  'digital-growth': {
    categoryId: 'digital-growth',
    theme: 'emerald',
    eyebrow: 'Engineering-Led Visibility & Conversion',
    heading: 'Not vanity traffic. Not guesswork marketing.',
    subtitle:
      'Real digital growth starts in the architecture — crawlable code, fast mobile pages, structured data, and frictionless conversion paths.',
    ctaLabel: 'Accelerate Organic Growth',
    columns: {
      traditional: { title: 'Unoptimized Brochure Site', subtitle: 'Invisible to search & slow' },
      compromise: { title: 'Generic SEO Retainers', subtitle: 'PDF audits without code fixes' },
      websoul: {
        title: 'WebSoul Technical Growth',
        subtitle: 'Code-level SEO, speed & CRO',
        badge: 'Engineering-First',
      },
    },
    rows: [
      {
        feature: 'Crawlability & Indexing',
        icon: 'search-code',
        traditional: 'Empty JS shell or broken metadata',
        compromise: 'Recommendations sit unimplemented',
        websoul: 'Static prerendering, clean canonicals & sitemaps',
      },
      {
        feature: 'Structured Data (Schema)',
        icon: 'code-2',
        traditional: 'Missing or misconfigured tags',
        compromise: 'Duplicate conflicting plugin schemas',
        websoul: 'Validated, duplicate-free JSON-LD per route',
      },
      {
        feature: 'Mobile Load Speed',
        icon: 'gauge',
        traditional: 'Heavy assets cause instant bounces',
        compromise: 'Surface-level caching tweaks only',
        websoul: 'Code splitting, WebP pipelines & zero CLS',
      },
      {
        feature: 'Campaign Landing Pages',
        icon: 'layout-template',
        traditional: 'Ads dumped onto generic homepage',
        compromise: 'Off-brand slow landing builders',
        websoul: 'Fast, message-matched pages built to convert',
      },
      {
        feature: 'Lead Capture & Routing',
        icon: 'magnet',
        traditional: 'Basic form lost in spam folder',
        compromise: 'Manual CSV downloads each week',
        websoul: 'Instant CRM sync, confirmation & booking flow',
      },
      {
        feature: 'Analytics Integrity',
        icon: 'line-chart',
        traditional: 'No event tracking or blind guesses',
        compromise: 'Double-counted SPA page views',
        websoul: 'Clean, privacy-respecting GA4 & CTA tracking',
      },
    ],
  },

  'mobile-apps': {
    categoryId: 'mobile-apps',
    theme: 'indigo',
    eyebrow: 'Modern Cross-Platform Mobile Engineering',
    heading: 'Not a clunky web wrapper. Not double native budgets.',
    subtitle:
      'Deliver smooth iOS and Android experiences powered by a unified TypeScript architecture and shared cloud backend.',
    ctaLabel: 'Plan Your Mobile App',
    columns: {
      traditional: { title: 'Pinch-and-Zoom Web Wrapper', subtitle: 'Sluggish & frustrating UX' },
      compromise: { title: 'Two Siloed Native Builds', subtitle: '2× cost & slower releases' },
      websoul: {
        title: 'WebSoul Mobile Engineering',
        subtitle: 'React Native, PWAs & unified APIs',
        badge: 'Cross-Platform',
      },
    },
    rows: [
      {
        feature: 'Platform Coverage',
        icon: 'tablet-smartphone',
        traditional: 'Feels foreign on both iOS & Android',
        compromise: 'Features drift between iOS & Android',
        websoul: 'Unified React Native / PWA experience everywhere',
      },
      {
        feature: 'Interface Feel & Speed',
        icon: 'smartphone',
        traditional: 'Janky scrolling & delayed taps',
        compromise: 'Smooth, but expensive to maintain',
        websoul: 'Crisp navigation, fast transitions & clean ergonomics',
      },
      {
        feature: 'Backend & Data Sync',
        icon: 'server-cog',
        traditional: 'Disconnected mobile-only hacks',
        compromise: 'Duplicate API logic per platform',
        websoul: 'One secure Firebase / REST backend across web & mobile',
      },
      {
        feature: 'Offline & Resilience',
        icon: 'zap',
        traditional: 'Blank error screen on weak signal',
        compromise: 'Heavy custom sync engineering',
        websoul: 'Graceful offline states & optimistic UI updates',
      },
      {
        feature: 'Iteration Velocity',
        icon: 'refresh-cw',
        traditional: 'Fragile WebView regressions',
        compromise: 'Double QA & release bottlenecks',
        websoul: 'Shared TypeScript components ship faster',
      },
      {
        feature: 'Total Ownership Cost',
        icon: 'trending-up',
        traditional: 'High user churn & poor reviews',
        compromise: 'Two separate specialist teams',
        websoul: 'One engineering team across web, mobile & cloud',
      },
    ],
  },

  'cloud-maintenance': {
    categoryId: 'cloud-maintenance',
    theme: 'amber',
    eyebrow: 'Production Infrastructure & Long-Term Care',
    heading: 'Not fragile hosting. Not reactive break-fix support.',
    subtitle:
      'Compare unmanaged deployments and slow ticket queues against proactive cloud engineering, signed integrations, and direct access to engineers.',
    ctaLabel: 'Secure Your Stack',
    columns: {
      traditional: { title: 'Manual Deploys & Ad-Hoc Hosting', subtitle: 'Silent outages & risk' },
      compromise: { title: 'Generic Maintenance Plans', subtitle: 'Basic updates, zero architecture' },
      websoul: {
        title: 'WebSoul Cloud & Support',
        subtitle: 'CI/CD, security & dedicated care',
        badge: 'Production-Grade',
      },
    },
    rows: [
      {
        feature: 'Deployment Workflow',
        icon: 'cloud-upload',
        traditional: 'Risky manual uploads with downtime',
        compromise: 'Minimal checks before pushing live',
        websoul: 'Automated builds, typechecks & clean edge rollouts',
      },
      {
        feature: 'API & Webhook Safety',
        icon: 'plug-zap',
        traditional: 'Unverified endpoints & dropped payloads',
        compromise: 'Breaks silently when vendors update',
        websoul: 'Signed verification, retries & delivery visibility',
      },
      {
        feature: 'Database Architecture',
        icon: 'database',
        traditional: 'Unindexed collections & slow queries',
        compromise: 'Patches symptoms without schema fixes',
        websoul: 'Clean PostgreSQL, MongoDB & Firestore modeling',
      },
      {
        feature: 'Security Hardening',
        icon: 'shield-check',
        traditional: 'Open rules & missing rate limits',
        compromise: 'Automated plugin scanner only',
        websoul: 'Least-privilege auth, rate limits & strict validation',
      },
      {
        feature: 'Monitoring & Alerts',
        icon: 'zap',
        traditional: 'Customers report outages first',
        compromise: 'Slow 48-hour ticket turnaround',
        websoul: 'Proactive health checks & rapid engineer response',
      },
      {
        feature: 'Ongoing Evolution',
        icon: 'wrench',
        traditional: 'Tech debt piles up until rewrite',
        compromise: 'Strictly limited to text swaps',
        websoul: 'Continuous speed tuning & roadmap enhancements',
      },
    ],
  },
};

/* ==========================================================================
   3. SERVICE-SPECIFIC "YOUR FREE AUDIT" CONFIGS (ALL 6 SERVICE PAGES)
   ========================================================================== */

export interface ServiceAuditConfig {
  categoryId: string;
  theme: CategoryThemeKey;
  eyebrow: string;
  heading: string;
  subtitle: string;
  ctaLabel: string;
  defaultServiceOption: string;
  serviceOptions: string[];
  challengeLabel: string;
  challengePlaceholder: string;
  benefits: Array<{ title: string; detail: string; icon: LucideIconName }>;
}

export const SERVICE_AUDIT_CONFIGS: Record<string, ServiceAuditConfig> = {
  'web-software': {
    categoryId: 'web-software',
    theme: 'blue',
    eyebrow: 'Free Technical & UX Review',
    heading: 'Your Free Web & Software Architecture Audit',
    subtitle:
      'Share your current website, web app, or product idea. Our engineers will review your UX, performance, and technical scope — then send a clear architecture and build roadmap with zero obligation.',
    ctaLabel: 'Get My Free Web Audit',
    defaultServiceOption: 'Custom Website Development',
    serviceOptions: [
      'Custom Website Development',
      'Full-Stack Web Applications',
      'SaaS Platform Development',
      'eCommerce Development',
      'Custom Admin Dashboards',
      'API Development & Integration',
      'Website Redesign & Optimization',
    ],
    challengeLabel: 'Project Goals or Website Bottlenecks',
    challengePlaceholder:
      'Tell us what you are building or improving — e.g., slow mobile load times, outdated UI, custom SaaS dashboard, or Stripe checkout...',
    benefits: [
      {
        title: 'UX & Core Web Vitals Review',
        detail: 'Pinpoints speed bottlenecks, mobile friction, and conversion leaks on your existing site.',
        icon: 'gauge',
      },
      {
        title: 'Stack & Architecture Blueprint',
        detail: 'Clear technical recommendation across frontend, APIs, auth, and database design.',
        icon: 'layers',
      },
      {
        title: 'Transparent Timeline & Fixed Scope',
        detail: 'Honest build phases and cost range before you commit a dollar.',
        icon: 'check-circle',
      },
    ],
  },

  'ai-automation': {
    categoryId: 'ai-automation',
    theme: 'cyan',
    eyebrow: 'Complimentary Workflow Assessment',
    heading: 'Your Free AI Receptionist & Automation Audit',
    subtitle:
      'Tell us where missed calls, slow follow-ups, or repetitive manual tasks are slowing your team down. We will map out an actionable AI agent and workflow plan tailored to your tools.',
    ctaLabel: 'Get My Free AI Audit',
    defaultServiceOption: 'AI Receptionist',
    serviceOptions: [
      'AI Receptionist',
      'AI Appointment Booking Agent',
      'AI Customer Support Agent',
      'AI Lead Generation Automation',
      'AI Email Automation',
      'AI Hiring & Recruitment Agent',
      'AI Workflow Automation',
      'AI Lead Follow-Up & Reactivation',
      'Custom AI Agents',
    ],
    challengeLabel: 'Manual Bottlenecks or Enquiry Challenges',
    challengePlaceholder:
      'Share your current call/enquiry volume, tools (WhatsApp, Gmail, CRM, Calendar), and what you want automated first...',
    benefits: [
      {
        title: 'Missed-Enquiry & Bottleneck Map',
        detail: 'Identifies exactly where calls, leads, or admin hours are slipping through the cracks.',
        icon: 'phone-call',
      },
      {
        title: 'AI Agent + Guardrail Blueprint',
        detail: 'Shows how AI combines with deterministic rules, live calendars, and human handoffs.',
        icon: 'brain-circuit',
      },
      {
        title: 'First-Build ROI & Integration Plan',
        detail: 'Practical step-one rollout connected to your existing CRM, WhatsApp, or workspace.',
        icon: 'workflow',
      },
    ],
  },

  'crm-systems': {
    categoryId: 'crm-systems',
    theme: 'violet',
    eyebrow: 'Free Operations & Systems Review',
    heading: 'Your Free CRM & Business Systems Audit',
    subtitle:
      'Outgrowing spreadsheets or paying for bloated CRM seats your team avoids? Request a free systems audit to map a streamlined CRM, client portal, or booking platform around your workflow.',
    ctaLabel: 'Get My Free Systems Audit',
    defaultServiceOption: 'Custom CRM Development',
    serviceOptions: [
      'Custom CRM Development',
      'Business Management Systems',
      'Admin Dashboards',
      'Customer Portals',
      'Booking & Scheduling Systems',
      'Inventory Management',
      'Business Process Automation',
    ],
    challengeLabel: 'Current Tools & Operational Bottlenecks',
    challengePlaceholder:
      'Tell us how your team tracks clients, jobs, or bookings today and where manual copy-pasting or visibility gaps happen...',
    benefits: [
      {
        title: 'Tool Consolidation Blueprint',
        detail: 'Maps how scattered sheets, forms, and portals can unify into one source of truth.',
        icon: 'briefcase',
      },
      {
        title: 'Role & Data Security Plan',
        detail: 'Defines clean permissions for staff, managers, and self-service client accounts.',
        icon: 'shield-check',
      },
      {
        title: 'Build vs. Integrate Guidance',
        detail: 'Honest advice on what to build custom versus connect via APIs.',
        icon: 'git-branch',
      },
    ],
  },

  'digital-growth': {
    categoryId: 'digital-growth',
    theme: 'emerald',
    eyebrow: 'Free Technical SEO & CRO Review',
    heading: 'Your Free Technical SEO & Growth Audit',
    subtitle:
      'Let our engineers inspect your crawlability, structured data, page speed, and landing-page conversion path — and deliver a prioritized fix list you can act on immediately.',
    ctaLabel: 'Get My Free Growth Audit',
    defaultServiceOption: 'Technical SEO',
    serviceOptions: [
      'Technical SEO',
      'Website Optimization',
      'Landing Page Development',
      'Conversion Rate Optimization',
      'Lead Generation Systems',
      'Website Analytics',
      'Digital Strategy',
    ],
    challengeLabel: 'Traffic, Ranking or Conversion Goals',
    challengePlaceholder:
      'Share your website URL, target services/regions, and whether you need technical SEO fixes, faster pages, or higher enquiry conversion...',
    benefits: [
      {
        title: 'Crawl & Structured Data Check',
        detail: 'Flags prerendering gaps, canonical conflicts, metadata issues, and broken schema.',
        icon: 'search-code',
      },
      {
        title: 'Conversion Friction Review',
        detail: 'Highlights CTA clarity, form drop-offs, and mobile UX improvements.',
        icon: 'trending-up',
      },
      {
        title: 'Clean Tracking & Lead Routing',
        detail: 'Recommendations for accurate GA4 events and automated CRM capture.',
        icon: 'line-chart',
      },
    ],
  },

  'mobile-apps': {
    categoryId: 'mobile-apps',
    theme: 'indigo',
    eyebrow: 'Free Mobile Product Assessment',
    heading: 'Your Free Mobile App & Architecture Audit',
    subtitle:
      'Planning a new iOS/Android app or upgrading an existing mobile experience? Get a clear cross-platform architecture brief covering UX, backend sync, and phased delivery.',
    ctaLabel: 'Get My Free Mobile Audit',
    defaultServiceOption: 'React Native Applications',
    serviceOptions: [
      'React Native Applications',
      'iOS App Development',
      'Android App Development',
      'Cross-Platform Applications',
      'Mobile Backend Integration',
    ],
    challengeLabel: 'App Concept, Audience or Current Friction',
    challengePlaceholder:
      'Describe your target users, core screens (bookings, tracking, orders, portal), and whether you already have a web backend...',
    benefits: [
      {
        title: 'Cross-Platform vs. PWA Guidance',
        detail: 'Honest recommendation on React Native vs. installable PWA for your budget and goals.',
        icon: 'smartphone',
      },
      {
        title: 'Shared API & Auth Design',
        detail: 'Plan for connecting web, iOS, and Android to one clean cloud backend.',
        icon: 'server-cog',
      },
      {
        title: 'MVP Milestone Roadmap',
        detail: 'Clear V1 feature scope so you launch fast without overbuilding.',
        icon: 'compass',
      },
    ],
  },

  'cloud-maintenance': {
    categoryId: 'cloud-maintenance',
    theme: 'amber',
    eyebrow: 'Free Cloud & Reliability Check',
    heading: 'Your Free Cloud, API & Security Audit',
    subtitle:
      'Experiencing fragile webhooks, slow databases, or deployment headaches? Request a free infrastructure review covering cloud hosting, security hardening, and ongoing care.',
    ctaLabel: 'Get My Free Cloud Audit',
    defaultServiceOption: 'Third-Party API Integrations',
    serviceOptions: [
      'Firebase Development',
      'Cloud Deployment',
      'Third-Party API Integrations',
      'Database Architecture',
      'Website Maintenance',
      'Performance Optimization',
      'Security & Monitoring',
    ],
    challengeLabel: 'Current Stack & Infrastructure Pain Points',
    challengePlaceholder:
      'Tell us about your hosting, database (Firebase, PostgreSQL, MongoDB), third-party APIs, or reliability/maintenance needs...',
    benefits: [
      {
        title: 'Security & Rules Hardening Check',
        detail: 'Reviews auth boundaries, webhook verification, rate limiting, and database rules.',
        icon: 'shield-check',
      },
      {
        title: 'Pipeline & Integration Review',
        detail: 'Pinpoints single points of failure across Stripe, CRM, and cloud syncs.',
        icon: 'plug-zap',
      },
      {
        title: 'Deployment & Care Plan',
        detail: 'Practical CI/CD and ongoing support plan tailored to your release cadence.',
        icon: 'cloud-upload',
      },
    ],
  },
};

