import type { LucideIconName } from '../components/services/ServiceIcons';
import type { Page } from './site';

export type CategoryThemeKey = 'blue' | 'cyan' | 'violet' | 'emerald' | 'indigo' | 'amber';

export interface DetailedServiceItem {
  id: string;
  name: string;
  icon: LucideIconName;
  summary: string;
  problemSolved: string;
  benefits: string[];
  deliverables: string[];
  idealFor: string;
  caseStudyRoute?: Page;
  caseStudyLabel?: string;
}

export interface ServiceCategory {
  id: string;
  number: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  icon: LucideIconName;
  theme: CategoryThemeKey;
  accentHex: string;
  accentSecondaryHex: string;
  featured?: boolean;
  services: DetailedServiceItem[];
}

export interface CategoryThemeStyles {
  badge: string;
  iconBox: string;
  iconText: string;
  tabActive: string;
  dot: string;
  bullet: string;
  glowBg: string;
  linkText: string;
}

export const CATEGORY_THEME_STYLES: Record<CategoryThemeKey, CategoryThemeStyles> = {
  blue: {
    badge: 'bg-blue-50 text-blue-700 border-blue-200/80 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-400/25',
    iconBox: 'bg-blue-50 border-blue-200/80 dark:bg-blue-500/12 dark:border-blue-400/30',
    iconText: 'text-blue-600 dark:text-blue-400',
    tabActive: 'bg-blue-600 text-white border-blue-600 shadow-blue-600/25 dark:bg-blue-500 dark:border-blue-400',
    dot: 'bg-blue-600 dark:bg-blue-400',
    bullet: 'text-blue-600 dark:text-blue-400',
    glowBg: 'from-blue-500/10 via-sky-500/5 to-transparent dark:from-blue-500/15 dark:via-sky-500/5',
    linkText: 'text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300',
  },
  cyan: {
    badge: 'bg-cyan-50 text-cyan-800 border-cyan-200/80 dark:bg-cyan-500/12 dark:text-cyan-300 dark:border-cyan-400/30',
    iconBox: 'bg-cyan-50 border-cyan-200/80 dark:bg-cyan-500/12 dark:border-cyan-400/30',
    iconText: 'text-cyan-700 dark:text-cyan-400',
    tabActive: 'bg-cyan-700 text-white border-cyan-700 shadow-cyan-600/25 dark:bg-cyan-500 dark:text-slate-950 dark:border-cyan-400',
    dot: 'bg-cyan-600 dark:bg-cyan-400',
    bullet: 'text-cyan-700 dark:text-cyan-400',
    glowBg: 'from-cyan-500/12 via-blue-500/5 to-transparent dark:from-cyan-400/16 dark:via-blue-500/6',
    linkText: 'text-cyan-700 hover:text-cyan-900 dark:text-cyan-400 dark:hover:text-cyan-300',
  },
  violet: {
    badge: 'bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-500/12 dark:text-violet-300 dark:border-violet-400/30',
    iconBox: 'bg-violet-50 border-violet-200/80 dark:bg-violet-500/12 dark:border-violet-400/30',
    iconText: 'text-violet-700 dark:text-violet-400',
    tabActive: 'bg-violet-600 text-white border-violet-600 shadow-violet-600/25 dark:bg-violet-500 dark:border-violet-400',
    dot: 'bg-violet-600 dark:bg-violet-400',
    bullet: 'text-violet-600 dark:text-violet-400',
    glowBg: 'from-violet-500/10 via-indigo-500/5 to-transparent dark:from-violet-500/15 dark:via-indigo-500/5',
    linkText: 'text-violet-700 hover:text-violet-800 dark:text-violet-400 dark:hover:text-violet-300',
  },
  emerald: {
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200/80 dark:bg-emerald-500/12 dark:text-emerald-300 dark:border-emerald-400/30',
    iconBox: 'bg-emerald-50 border-emerald-200/80 dark:bg-emerald-500/12 dark:border-emerald-400/30',
    iconText: 'text-emerald-700 dark:text-emerald-400',
    tabActive: 'bg-emerald-700 text-white border-emerald-700 shadow-emerald-600/25 dark:bg-emerald-500 dark:text-slate-950 dark:border-emerald-400',
    dot: 'bg-emerald-600 dark:bg-emerald-400',
    bullet: 'text-emerald-700 dark:text-emerald-400',
    glowBg: 'from-emerald-500/10 via-teal-500/5 to-transparent dark:from-emerald-500/15 dark:via-teal-500/5',
    linkText: 'text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300',
  },
  indigo: {
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-500/12 dark:text-indigo-300 dark:border-indigo-400/30',
    iconBox: 'bg-indigo-50 border-indigo-200/80 dark:bg-indigo-500/12 dark:border-indigo-400/30',
    iconText: 'text-indigo-600 dark:text-indigo-400',
    tabActive: 'bg-indigo-600 text-white border-indigo-600 shadow-indigo-600/25 dark:bg-indigo-500 dark:border-indigo-400',
    dot: 'bg-indigo-600 dark:bg-indigo-400',
    bullet: 'text-indigo-600 dark:text-indigo-400',
    glowBg: 'from-indigo-500/10 via-blue-500/5 to-transparent dark:from-indigo-500/15 dark:via-blue-500/5',
    linkText: 'text-indigo-700 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300',
  },
  amber: {
    badge: 'bg-amber-50 text-amber-800 border-amber-200/80 dark:bg-amber-500/12 dark:text-amber-300 dark:border-amber-400/30',
    iconBox: 'bg-amber-50 border-amber-200/80 dark:bg-amber-500/12 dark:border-amber-400/30',
    iconText: 'text-amber-700 dark:text-amber-400',
    tabActive: 'bg-amber-600 text-white border-amber-600 shadow-amber-600/25 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-400',
    dot: 'bg-amber-600 dark:bg-amber-400',
    bullet: 'text-amber-700 dark:text-amber-400',
    glowBg: 'from-amber-500/10 via-orange-500/5 to-transparent dark:from-amber-500/14 dark:via-orange-500/5',
    linkText: 'text-amber-800 hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-300',
  },
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'web-software',
    number: '01',
    name: 'Web & Software Development',
    shortName: 'Web & Software',
    tagline: 'Custom-engineered websites, SaaS & APIs',
    description:
      'Hand-crafted websites, full-stack web applications, headless storefronts, and API platforms built from scratch with React, Next.js, TypeScript, and Node.js — zero bloated templates.',
    icon: 'code-2',
    theme: 'blue',
    accentHex: '#2563eb',
    accentSecondaryHex: '#06b6d4',
    services: [
      {
        id: 'custom-website-dev',
        name: 'Custom Website Development',
        icon: 'globe',
        summary: 'Bespoke marketing and company websites engineered for speed, accessibility, clear messaging, and long-term maintainability.',
        problemSolved: 'Replaces slow, generic template sites that fail to differentiate your brand or convert visitors.',
        benefits: [
          'Tailored UI/UX architecture aligned with your brand',
          'Fast load times, clean semantic HTML, and technical SEO',
          'Responsive precision across mobile, tablet, and desktop',
        ],
        deliverables: ['Design system & responsive UI', 'Prerendered/SSR performance setup', 'CMS or clean code handoff'],
        idealFor: 'Startups, B2B companies, and growing service brands',
      },
      {
        id: 'fullstack-web-apps',
        name: 'Full-Stack Web Applications',
        icon: 'layers',
        summary: 'End-to-end interactive web software combining modern React/Next.js frontends with secure APIs and relational or document databases.',
        problemSolved: 'Turns manual processes or spreadsheets into a reliable digital product built around your exact rules.',
        benefits: [
          'Clean TypeScript architecture from database to UI',
          'Role-based authentication and data isolation',
          'Built for iterative feature growth without rewrites',
        ],
        deliverables: ['Frontend app & backend APIs', 'Auth & database schema', 'Production deployment'],
        idealFor: 'Product teams and businesses building custom operational platforms',
      },
      {
        id: 'saas-platform-dev',
        name: 'SaaS Platform Development',
        icon: 'cloud-cog',
        summary: 'Multi-tenant SaaS products complete with onboarding, Stripe subscriptions, tenant isolation, dashboards, and usage workflows.',
        problemSolved: 'Accelerates your path from product concept to a launch-ready, monetizable software platform.',
        benefits: [
          'Tenant-scoped security and clean billing architecture',
          'Modular codebase engineered for rapid roadmap delivery',
          'Production observability and automated deployments',
        ],
        deliverables: ['Multi-tenant core', 'Stripe billing & plans', 'User & admin workspaces'],
        idealFor: 'Founders launching MVP-to-V1 SaaS products or modernizing legacy tools',
      },
      {
        id: 'ecommerce-dev',
        name: 'eCommerce Development',
        icon: 'shopping-bag',
        summary: 'High-converting online storefronts with fast product browsing, custom checkout flows, Stripe payments, and inventory sync.',
        problemSolved: 'Eliminates sluggish storefront themes and rigid checkout limits that hurt conversion rates.',
        benefits: [
          'Fast catalog filtering and mobile-first checkout UX',
          'Stripe payments, subscriptions, and order notifications',
          'Flexible product, CMS, and inventory integrations',
        ],
        deliverables: ['Custom storefront UI', 'Cart & Stripe checkout', 'Order & catalog management'],
        idealFor: 'DTC brands, digital product sellers, and custom-pricing stores',
      },
      {
        id: 'custom-admin-dashboards',
        name: 'Custom Admin Dashboards',
        icon: 'layout-dashboard',
        summary: 'Purpose-built internal control panels for managing orders, content, approvals, users, logs, and live operational metrics.',
        problemSolved: 'Replaces scattered spreadsheets and clunky off-the-shelf back offices with one clear operational hub.',
        benefits: [
          'Fast search, filtering, and role-based permissions',
          'Real-time visibility into orders, leads, or system logs',
          'Clean workflows tailored to how your team actually works',
        ],
        deliverables: ['Role-protected admin UI', 'CRUD & approval workflows', 'Audit & activity views'],
        idealFor: 'Operations teams, marketplaces, logistics operators, and SaaS founders',
      },
      {
        id: 'api-dev-integration',
        name: 'API Development & Integration',
        icon: 'webhook',
        summary: 'Secure REST APIs, signed webhooks, and middleware services connecting your website, apps, payment processors, and third-party tools.',
        problemSolved: 'Bridges siloed platforms so data flows automatically with validation, auth checks, and retry safety.',
        benefits: [
          'Authenticated endpoints with strict input validation',
          'Signed webhook handling and idempotent delivery',
          'Clear API documentation for internal or partner developers',
        ],
        deliverables: ['REST / webhook endpoints', 'Third-party connectors', 'Error handling & logging'],
        idealFor: 'Businesses integrating ERPs, CRMs, payments, or external data providers',
      },
      {
        id: 'website-redesign',
        name: 'Website Redesign & Optimization',
        icon: 'sparkles',
        summary: 'Modernizing outdated websites with sharper visual hierarchy, stronger messaging, mobile usability, and core speed improvements.',
        problemSolved: 'Fixes aging, slow, or confusing websites that cost you credibility and inbound enquiries.',
        benefits: [
          'Preserves SEO equity with clean URL and metadata mapping',
          'Upgrades mobile ergonomics, accessibility, and page speed',
          'Rebuilds conversion paths to turn more visitors into leads',
        ],
        deliverables: ['UX & performance audit', 'Modern visual redesign', 'Clean migration & SEO checks'],
        idealFor: 'Established businesses outgrowing an older site or template',
      },
    ],
  },
  {
    id: 'ai-automation',
    number: '02',
    name: 'AI & Business Automation',
    shortName: 'AI & Automation',
    tagline: 'Intelligent agents & connected workflows',
    description:
      'Custom AI agents, voice and chat assistants, and deterministic workflow pipelines engineered to handle enquiries, scheduling, lead routing, recruitment screening, and repetitive back-office tasks reliably.',
    icon: 'brain-circuit',
    theme: 'cyan',
    accentHex: '#06b6d4',
    accentSecondaryHex: '#6366f1',
    featured: true,
    services: [
      {
        id: 'ai-receptionist',
        name: 'AI Receptionist',
        icon: 'phone-call',
        summary: 'Answers incoming enquiries across web chat, WhatsApp, or SMS and routes urgent conversations straight to the right person.',
        problemSolved: 'Eliminates missed after-hours enquiries and repetitive front-desk questions that pull staff away from high-value work.',
        benefits: [
          'Instant 24/7 response across messaging channels',
          'Structured escalation to human staff when needed',
          'Consistent answers grounded in your actual services & hours',
        ],
        deliverables: ['Channel integration', 'Knowledge grounding', 'Staff handoff rules', 'Conversation log dashboard'],
        idealFor: 'Clinics, service businesses, agencies, and multi-location teams',
        caseStudyRoute: 'hospital-ai',
        caseStudyLabel: 'See Hospital AI case study',
      },
      {
        id: 'ai-appointment-booking',
        name: 'AI Appointment Booking Agent',
        icon: 'calendar-check',
        summary: 'Checks real-time staff availability, books, reschedules, or cancels appointments, and dispatches automated reminders.',
        problemSolved: 'Removes manual back-and-forth scheduling and cuts empty calendar slots caused by forgotten bookings.',
        benefits: [
          'Reads live schedules, leave days, and booking rules',
          'Confirms details clearly before locking in any slot',
          'Automated pre-visit reminders with one-reply rescheduling',
        ],
        deliverables: ['Calendar / schedule sync', 'Confirmation & reminder flow', 'Conflict prevention rules'],
        idealFor: 'Healthcare clinics, consultancies, salons, and field-service teams',
        caseStudyRoute: 'hospital-ai',
        caseStudyLabel: 'See Hospital AI case study',
      },
      {
        id: 'ai-customer-support',
        name: 'AI Customer Support Agent',
        icon: 'headphones',
        summary: 'Resolves routine customer questions from your verified documentation while handing complex or sensitive tickets to your team.',
        problemSolved: 'Reduces ticket backlog and slow first-response times without forcing customers through rigid menu trees.',
        benefits: [
          'Grounded strictly in approved policies and FAQs',
          'Captures ticket context before escalating to agents',
          'Supports multi-language customer conversations',
        ],
        deliverables: ['RAG knowledge setup', 'Guardrails & fallback routing', 'Helpdesk / CRM logging'],
        idealFor: 'SaaS products, e-commerce brands, and high-volume service teams',
      },
      {
        id: 'ai-lead-generation',
        name: 'AI Lead Generation Automation',
        icon: 'target',
        summary: 'Captures leads from ads, web forms, and payment events, validates and cleans every record, removes duplicates, and pushes them to your CRM.',
        problemSolved: 'Stops ad-spend leaks caused by broken webhooks, messy spreadsheet imports, and slow manual lead entry.',
        benefits: [
          'Real-time ingestion from web forms, ad platforms, and Stripe',
          'Automatic validation, formatting, and deduplication',
          'Retry protection and delivery visibility so leads are not lost',
        ],
        deliverables: ['Webhook & API ingestion', 'Deduplication engine', 'CRM sync & delivery log'],
        idealFor: 'Growth teams running Meta/Google Ads and multi-channel funnels',
        caseStudyRoute: 'payloadpipe',
        caseStudyLabel: 'See PayloadPipe case study',
      },
      {
        id: 'ai-email-automation',
        name: 'AI Email Automation',
        icon: 'mail-check',
        summary: 'Classifies incoming inbox traffic, extracts key intent and fields, drafts contextual replies for approval, and triggers downstream tasks.',
        problemSolved: 'Cuts hours spent sorting shared inboxes, manually tagging requests, and writing repetitive responses.',
        benefits: [
          'Automatic triage by urgency, department, and intent',
          'Human-in-the-loop draft review or rule-based auto-replies',
          'Syncs extracted details directly into your CRM or tracker',
        ],
        deliverables: ['Gmail / workspace workflow', 'Classification prompts', 'Draft & routing rules'],
        idealFor: 'Operations teams, sales desks, and founders managing high-volume inboxes',
      },
      {
        id: 'ai-hiring-recruitment',
        name: 'AI Hiring & Recruitment Agent',
        icon: 'user-check',
        summary: 'Automates first-round candidate screening with structured voice interviews, integrity monitoring, evaluation scorecards, and calendar booking.',
        problemSolved: 'Removes scheduling bottlenecks and repetitive initial phone screens when hiring across timezones.',
        benefits: [
          'Adaptive round-1 screening available 24/7 for applicants',
          'Consistent rubric-based scorecards & transcripts',
          'Automated Google Calendar & Meet invites for shortlisted talent',
        ],
        deliverables: ['Screening workflow', 'Recruiter dashboard', 'Google Calendar sync', 'Structured scoring'],
        idealFor: 'Growing startups, HR teams, and technical recruiting pipelines',
        caseStudyRoute: 'ai-hiring-agent',
        caseStudyLabel: 'See AI Hiring Agent case study',
      },
      {
        id: 'ai-workflow-automation',
        name: 'AI Workflow Automation',
        icon: 'workflow',
        summary: 'Connects your forms, databases, billing, messaging, and internal tools into reliable multi-step automations powered by n8n, Make, or custom code.',
        problemSolved: 'Eliminates error-prone copy-pasting between disconnected software tools and fragile manual checklists.',
        benefits: [
          'Deterministic orchestration with AI only where judgment helps',
          'Error handling, retries, and alert notifications built in',
          'Self-hosted or managed options to control per-task costs',
        ],
        deliverables: ['Process mapping', 'n8n / Make / API pipelines', 'Monitoring & documentation'],
        idealFor: 'Operations-heavy companies scaling without adding admin headcount',
      },
      {
        id: 'ai-lead-reactivation',
        name: 'AI Lead Follow-Up & Reactivation',
        icon: 'refresh-cw',
        summary: 'Re-engages past enquiries and stalled pipeline contacts through approved, timed follow-up sequences and routes warm replies to sales.',
        problemSolved: 'Recovers revenue sitting untouched in old CRM lists where teams lack bandwidth for consistent follow-up.',
        benefits: [
          'Opt-out & compliance-aware messaging workflows',
          'Personalized outreach anchored to past enquiry context',
          'Instant handoff to sales the moment a prospect replies',
        ],
        deliverables: ['CRM segmentation rules', 'Approved message sequences', 'Reply detection & handoff'],
        idealFor: 'B2B teams, agencies, clinics, and local businesses with aged CRM leads',
      },
      {
        id: 'ai-document-processing',
        name: 'AI Document Processing',
        icon: 'file-scan',
        summary: 'Extracts structured fields from invoices, applications, PDFs, and forms, validates formats, and writes clean records into your systems.',
        problemSolved: 'Replaces slow manual data entry from PDFs and attachments with auditable, schema-validated extraction.',
        benefits: [
          'Structured JSON output with validation checks',
          'Flags low-confidence or missing fields for quick review',
          'Direct integration into databases, spreadsheets, or ERPs',
        ],
        deliverables: ['Document ingestion pipeline', 'Schema validation rules', 'Database / API output'],
        idealFor: 'Logistics, finance operations, legal intake, and HR teams',
      },
      {
        id: 'custom-ai-agents',
        name: 'Custom AI Agents',
        icon: 'bot',
        summary: 'Bespoke tool-using AI agents tailored to your domain rules, APIs, permissions, and approval thresholds.',
        problemSolved: 'Solves specialized operational bottlenecks that off-the-shelf chatbot widgets cannot safely handle.',
        benefits: [
          'Strict server-side permission boundaries and audit logs',
          'Direct integration with your internal APIs and databases',
          'Built with clear fallbacks and human approval gates',
        ],
        deliverables: ['Agent architecture', 'Tool & API connectors', 'Safety guardrails & evaluation suite'],
        idealFor: 'Teams with proprietary workflows requiring reliable, custom AI automation',
      },
    ],
  },
  {
    id: 'crm-systems',
    number: '03',
    name: 'CRM & Business Systems',
    shortName: 'CRM & Systems',
    tagline: 'Tailored internal software & client portals',
    description:
      'Custom CRMs, client portals, scheduling engines, and operational management tools engineered around your exact business logic instead of forcing your team into rigid software.',
    icon: 'briefcase',
    theme: 'violet',
    accentHex: '#7c3aed',
    accentSecondaryHex: '#3b82f6',
    services: [
      {
        id: 'custom-crm-dev',
        name: 'Custom CRM Development',
        icon: 'users',
        summary: 'Lean, tailored customer relationship platforms designed around your sales stages, follow-up rules, and reporting needs.',
        problemSolved: 'Avoids bloated, expensive CRM seats that teams abandon because they do not match real sales workflows.',
        benefits: [
          'Pipeline views built for your exact deal lifecycle',
          'Direct capture from web forms, ads, and AI agents',
          'Zero per-seat surprises as your team scales',
        ],
        deliverables: ['Contact & pipeline workspace', 'Lead source integrations', 'Activity & follow-up tracking'],
        idealFor: 'Agencies, B2B sales teams, and niche service businesses',
      },
      {
        id: 'business-management-systems',
        name: 'Business Management Systems',
        icon: 'briefcase',
        summary: 'Unified operational web systems combining job tracking, client records, team assignments, and status visibility in one place.',
        problemSolved: 'Consolidates disconnected sheets, chat threads, and paper forms into a single source of truth.',
        benefits: [
          'Centralized operational data with clear ownership',
          'Role-based views for managers, staff, and admins',
          'Extensible foundation for future automations',
        ],
        deliverables: ['Core operations platform', 'User & permission roles', 'Exportable reports'],
        idealFor: 'Logistics, service operators, clinics, and multi-department SMBs',
      },
      {
        id: 'crm-admin-dashboards',
        name: 'Admin Dashboards',
        icon: 'bar-chart-3',
        summary: 'Executive and operational dashboards surfacing orders, pipeline health, staff activity, and system alerts cleanly.',
        problemSolved: 'Eliminates blind spots and manual weekly reporting by putting live operational data in one view.',
        benefits: [
          'Clean visual summaries without spreadsheet wrangling',
          'Actionable queues for exceptions, handoffs, and approvals',
          'Fast filtering across dates, teams, or locations',
        ],
        deliverables: ['KPI & status views', 'Filterable data tables', 'Role-scoped access'],
        idealFor: 'Founders, clinic owners, fulfillment managers, and ops leads',
      },
      {
        id: 'customer-portals',
        name: 'Customer Portals',
        icon: 'door-open',
        summary: 'Secure self-service portals where clients track orders, download reports, submit requests, or manage account details.',
        problemSolved: 'Cuts repetitive status-check emails and elevates your customer experience with transparent self-service.',
        benefits: [
          'Authenticated per-client access to live records',
          'Instant access to documents, status updates, and billing',
          'Branded experience matching your company identity',
        ],
        deliverables: ['Client login & accounts', 'Status & document views', 'Notification hooks'],
        idealFor: 'Fulfillment companies, agencies, automotive report services, and B2B providers',
      },
      {
        id: 'booking-scheduling',
        name: 'Booking & Scheduling Systems',
        icon: 'calendar-clock',
        summary: 'Custom appointment, multi-staff, and tiered service booking engines with real availability logic and reminders.',
        problemSolved: 'Handles complex schedules, multiple sittings, holidays, and service tiers that basic widgets cannot.',
        benefits: [
          'Eliminates double-bookings with real-time slot locking',
          'Supports tiered services, deposits, and calendar sync',
          'Automated confirmation and reminder notifications',
        ],
        deliverables: ['Availability engine', 'Customer booking flow', 'Staff schedule controls'],
        idealFor: 'Clinics, detailing & service businesses, consultancies, and studios',
      },
      {
        id: 'inventory-management',
        name: 'Inventory Management',
        icon: 'boxes',
        summary: 'Web-based stock tracking, SKU management, low-stock alerts, and order-linked inventory updates.',
        problemSolved: 'Prevents overselling and manual stock count errors across storefront and fulfillment workflows.',
        benefits: [
          'Real-time stock adjustments linked to orders',
          'Clear SKU categorization and restock alerts',
          'Clean audit history of stock movements',
        ],
        deliverables: ['Inventory database & UI', 'Order sync hooks', 'Low-stock alerts'],
        idealFor: 'E-commerce operators, warehouses, and fulfillment teams',
      },
      {
        id: 'workflow-management',
        name: 'Workflow Management',
        icon: 'git-branch',
        summary: 'Structured approval queues, task handoffs, and multi-stage operational pipelines built directly into your web workspace.',
        problemSolved: 'Prevents tasks from stalling between departments with clear states, owners, and escalation rules.',
        benefits: [
          'Enforced stage transitions and validation checkpoints',
          'Clear audit trail of who approved or updated each item',
          'Real-time notifications when handoffs happen',
        ],
        deliverables: ['State-driven workflow UI', 'Assignment & approval logic', 'Alert triggers'],
        idealFor: 'Content teams, onboarding teams, clinics, and service delivery ops',
      },
      {
        id: 'business-process-automation',
        name: 'Business Process Automation',
        icon: 'cog',
        summary: 'Automating recurring operational routines across billing, notifications, reporting, and database syncing.',
        problemSolved: 'Frees skilled teams from hours of repetitive weekly administration and reduces human error.',
        benefits: [
          'Consistent execution on schedule or on event triggers',
          'Connects existing tools without ripping and replacing',
          'Measurable reduction in manual coordination overhead',
        ],
        deliverables: ['Process audit & blueprint', 'Automated jobs & webhooks', 'Error alerting'],
        idealFor: 'Scaling businesses looking to streamline core back-office operations',
      },
    ],
  },
  {
    id: 'digital-growth',
    number: '04',
    name: 'Digital Growth & SEO',
    shortName: 'Growth & SEO',
    tagline: 'Technical visibility & conversion architecture',
    description:
      'Engineering-led SEO, high-converting landing pages, analytics instrumentation, and speed optimization built to attract qualified traffic and turn visits into real enquiries.',
    icon: 'trending-up',
    theme: 'emerald',
    accentHex: '#059669',
    accentSecondaryHex: '#06b6d4',
    services: [
      {
        id: 'technical-seo',
        name: 'Technical SEO',
        icon: 'search-code',
        summary: 'Prerendering, clean semantic HTML, canonical URLs, sitemaps, structured JSON-LD schema, and crawlable architecture.',
        problemSolved: 'Fixes invisible JavaScript sites, indexing errors, and missing metadata that hold rankings back.',
        benefits: [
          'Search-engine and AI-crawler readable HTML output',
          'Clean Schema.org markup without duplicate conflicts',
          'Proper canonical, robots, and sitemap hygiene',
        ],
        deliverables: ['Technical SEO audit & fixes', 'Structured data implementation', 'Sitemap & metadata architecture'],
        idealFor: 'SPA/React sites, content-driven brands, and local or B2B businesses',
      },
      {
        id: 'website-optimization',
        name: 'Website Optimization',
        icon: 'gauge',
        summary: 'Deep Core Web Vitals optimization covering asset compression, code splitting, font loading, and layout-shift elimination.',
        problemSolved: 'Stops slow mobile load times and janky layouts from causing visitors to bounce before reading.',
        benefits: [
          'Faster first paint and leaner JavaScript bundles',
          'Modern WebP media pipelines and lazy loading',
          'Improved mobile responsiveness and accessibility',
        ],
        deliverables: ['Performance profiling', 'Bundle & image optimization', 'Core Web Vitals tuning'],
        idealFor: 'Existing websites with slow load times or high mobile bounce rates',
      },
      {
        id: 'landing-page-dev',
        name: 'Landing Page Development',
        icon: 'layout-template',
        summary: 'Focused campaign and offer landing pages engineered for ad traffic, clear value framing, and frictionless enquiry capture.',
        problemSolved: 'Prevents paid ad clicks from landing on unfocused homepages that fail to convert.',
        benefits: [
          'Clear hierarchy tailored to campaign search intent',
          'Fast load speed to protect ad quality and mobile drop-off',
          'Direct integration with lead forms, booking, or CRM pipelines',
        ],
        deliverables: ['Custom responsive landing page', 'Lead capture integration', 'Event tracking setup'],
        idealFor: 'Businesses running Google Ads, Meta campaigns, or product launches',
      },
      {
        id: 'cro',
        name: 'Conversion Rate Optimization',
        icon: 'trending-up',
        summary: 'Auditing user journeys, sharpening CTAs, simplifying forms, and removing friction across key conversion paths.',
        problemSolved: 'Unlocks more enquiries from the traffic you already earn instead of only spending more on ads.',
        benefits: [
          'Frictionless mobile and desktop enquiry flows',
          'Clearer offer structure, social proof, and trust signals',
          'Actionable UX refinements backed by analytics data',
        ],
        deliverables: ['Funnel & UX audit', 'Form & CTA improvements', 'Conversion event verification'],
        idealFor: 'Service brands and SaaS sites with traffic but underperforming enquiry rates',
      },
      {
        id: 'lead-generation-systems',
        name: 'Lead Generation Systems',
        icon: 'magnet',
        summary: 'Connecting landing pages, interactive forms, calendar booking, and automated CRM routing into one cohesive acquisition system.',
        problemSolved: 'Replaces disconnected forms and manual inbox checks with an instant, trackable lead pipeline.',
        benefits: [
          'Every enquiry captured, cleaned, and routed in seconds',
          'Instant confirmation emails or booking links for prospects',
          'Full visibility into which pages and channels convert',
        ],
        deliverables: ['High-intent capture forms', 'Automated CRM & email routing', 'Booking flow integration'],
        idealFor: 'B2B firms, agencies, clinics, and local high-ticket services',
      },
      {
        id: 'website-analytics',
        name: 'Website Analytics',
        icon: 'line-chart',
        summary: 'Privacy-respecting GA4 and route-level event instrumentation so you can measure traffic, engagement, and conversions accurately.',
        problemSolved: 'Fixes broken SPA page-view tracking, double counts, and guesswork around marketing performance.',
        benefits: [
          'Accurate SPA route and conversion event tracking',
          'Privacy-conscious configuration respecting DNT/GPC',
          'Clear tracking of form submissions and key CTA clicks',
        ],
        deliverables: ['GA4 & event setup', 'Conversion goal mapping', 'Verification walkthrough'],
        idealFor: 'Teams needing trustworthy data to guide content and campaign spend',
      },
      {
        id: 'digital-strategy',
        name: 'Digital Strategy',
        icon: 'compass',
        summary: 'Practical technical roadmapping that aligns your website architecture, automation opportunities, and software investments with business goals.',
        problemSolved: 'Prevents wasted budget on mismatched tools, premature complexity, or disconnected builds.',
        benefits: [
          'Clear phased roadmap prioritized by operational impact',
          'Honest build-vs-integrate technical recommendations',
          'Fixed-scope architecture plans before development starts',
        ],
        deliverables: ['Discovery & architecture brief', 'Tooling & stack plan', 'Phased implementation roadmap'],
        idealFor: 'Founders and operations leads planning a major digital upgrade',
      },
    ],
  },
  {
    id: 'mobile-apps',
    number: '05',
    name: 'Mobile App Development',
    shortName: 'Mobile Apps',
    tagline: 'Cross-platform mobile apps & connected backends',
    description:
      'Responsive cross-platform mobile applications and mobile-ready backends designed to extend your digital product, customer portal, or internal operations onto iOS and Android devices.',
    icon: 'smartphone',
    theme: 'indigo',
    accentHex: '#4f46e5',
    accentSecondaryHex: '#22d3ee',
    services: [
      {
        id: 'android-app-dev',
        name: 'Android App Development',
        icon: 'smartphone',
        summary: 'Clean, responsive Android applications engineered for smooth everyday usability across modern Android devices.',
        problemSolved: 'Puts your service, booking flow, or team workflow directly in customers’ and field staff’s pockets.',
        benefits: [
          'Responsive layouts adapted for varied Android screen sizes',
          'Offline-aware states and fast API synchronization',
          'Streamlined Play Store release preparation',
        ],
        deliverables: ['Android application build', 'API & auth integration', 'Release packaging checklist'],
        idealFor: 'Service businesses, marketplaces, and operational field teams',
      },
      {
        id: 'ios-app-dev',
        name: 'iOS App Development',
        icon: 'tablet-smartphone',
        summary: 'Polished iOS experiences built with crisp interface ergonomics, smooth transitions, and secure backend connectivity.',
        problemSolved: 'Delivers a refined mobile experience for iOS customers without sacrificing design consistency.',
        benefits: [
          'Intuitive navigation and crisp typography on iPhone & iPad',
          'Secure authentication and push notification hooks',
          'App Store readiness and clean QA verification',
        ],
        deliverables: ['iOS application build', 'Backend & notification setup', 'TestFlight QA support'],
        idealFor: 'Consumer products, client apps, and startup MVPs targeting iOS users',
      },
      {
        id: 'react-native-apps',
        name: 'React Native Applications',
        icon: 'atom',
        summary: 'Shared TypeScript and React Native codebases delivering native-feeling mobile experiences for both iOS and Android.',
        problemSolved: 'Eliminates the cost and delay of maintaining two completely separate mobile codebases.',
        benefits: [
          'Shared component and business logic with your React web stack',
          'Faster feature iteration across both mobile platforms',
          'Clean integration with device features and REST APIs',
        ],
        deliverables: ['React Native TypeScript app', 'Shared API client layer', 'Cross-platform QA'],
        idealFor: 'Startups and web-first teams expanding into mobile efficiently',
      },
      {
        id: 'cross-platform-apps',
        name: 'Cross-Platform Applications',
        icon: 'devices',
        summary: 'Unified mobile apps and installable Progressive Web Apps (PWAs) that keep data synced across web, tablet, and phone.',
        problemSolved: 'Gives users seamless access on any device without duplicating backend systems or fragmenting data.',
        benefits: [
          'Consistent UX across desktop, tablet, and mobile devices',
          'PWA options when instant browser access beats app-store friction',
          'Single backend powering every client surface',
        ],
        deliverables: ['Cross-platform client / PWA', 'Responsive design system', 'Real-time sync layer'],
        idealFor: 'Habit trackers, family apps, client portals, and internal dashboards',
        caseStudyRoute: 'work',
        caseStudyLabel: 'View web & PWA portfolio',
      },
      {
        id: 'mobile-backend-integration',
        name: 'Mobile Backend Integration',
        icon: 'server-cog',
        summary: 'Reliable APIs, Firebase/Supabase data layers, authentication, media uploads, and webhooks engineered for mobile clients.',
        problemSolved: 'Prevents flaky mobile apps caused by unoptimized payloads, broken auth flows, or poor error handling.',
        benefits: [
          'Secure token-based authentication and role permissions',
          'Optimized API responses and Cloudinary media handling',
          'Shared data models across web, mobile, and automations',
        ],
        deliverables: ['Mobile-ready REST APIs', 'Auth & database rules', 'Cloud storage & webhook integration'],
        idealFor: 'Mobile apps connecting to existing CRMs, web platforms, or cloud databases',
      },
    ],
  },
  {
    id: 'cloud-maintenance',
    number: '06',
    name: 'Cloud, Integration & Maintenance',
    shortName: 'Cloud & Support',
    tagline: 'Resilient infrastructure, data & ongoing care',
    description:
      'Production cloud deployments, database design, third-party API integrations, security hardening, and ongoing engineering support to keep your digital systems fast and reliable.',
    icon: 'cloud-upload',
    theme: 'amber',
    accentHex: '#d97706',
    accentSecondaryHex: '#2563eb',
    services: [
      {
        id: 'firebase-dev',
        name: 'Firebase Development',
        icon: 'flame',
        summary: 'Firestore data modeling, secure rules, Firebase Admin server workflows, and real-time application backends.',
        problemSolved: 'Prevents insecure database rules and unstructured collections that become painful to maintain.',
        benefits: [
          'Clean Firestore schema design and indexed queries',
          'Server-side Firebase Admin endpoints for sensitive writes',
          'Fast deployment with predictable cloud scaling',
        ],
        deliverables: ['Firestore architecture', 'Security rules review', 'Server-side API integration'],
        idealFor: 'Content platforms, real-time dashboards, and rapid web/mobile apps',
      },
      {
        id: 'cloud-deployment',
        name: 'Cloud Deployment',
        icon: 'cloud-upload',
        summary: 'Zero-downtime deployments, CI/CD pipelines, Dockerized services, and edge hosting on platforms like Vercel and cloud VMs.',
        problemSolved: 'Removes fragile manual FTP uploads and risky releases with repeatable, clean deployment pipelines.',
        benefits: [
          'Preview deployments and automated build verification',
          'Environment variable hygiene and domain/SSL setup',
          'Clean static prerendering and serverless API routing',
        ],
        deliverables: ['Deployment pipeline setup', 'DNS, SSL & routing config', 'Environment & rollback guide'],
        idealFor: 'Teams moving to modern cloud hosting or launching production apps',
      },
      {
        id: 'third-party-api-integrations',
        name: 'Third-Party API Integrations',
        icon: 'plug-zap',
        summary: 'Connecting Stripe, Google Workspace, WhatsApp Cloud API, Twilio, Cloudinary, CRMs, and logistics or automotive APIs.',
        problemSolved: 'Eliminates manual data transfers between your core product and essential external platforms.',
        benefits: [
          'Verified webhook signatures and safe retry logic',
          'Clean abstraction layers so vendor updates stay painless',
          'Full visibility into sync status and failed payloads',
        ],
        deliverables: ['Authenticated API connectors', 'Webhook listeners & logs', 'End-to-end integration tests'],
        idealFor: 'Businesses connecting payments, messaging, calendars, or data feeds',
      },
      {
        id: 'database-architecture',
        name: 'Database Architecture',
        icon: 'database',
        summary: 'Designing clean PostgreSQL, Supabase, MongoDB, and Firestore schemas with indexing, isolation, and migration clarity.',
        problemSolved: 'Prevents slow queries, data duplication, and cross-tenant leaks as records and users grow.',
        benefits: [
          'Normalized or document schemas matched to access patterns',
          'Row-level security and strict tenant isolation where needed',
          'Backup-friendly structure built for long-term scale',
        ],
        deliverables: ['Data model & ERD', 'Security & access policies', 'Migration & query optimization'],
        idealFor: 'Multi-tenant apps, SaaS platforms, and automation backends',
      },
      {
        id: 'website-maintenance',
        name: 'Website Maintenance',
        icon: 'wrench',
        summary: 'Ongoing dependency updates, content changes, bug fixes, and engineering enhancements without hiring full-time overhead.',
        problemSolved: 'Keeps websites and automations current, healthy, and evolving alongside your business.',
        benefits: [
          'Regular package, framework, and runtime updates',
          'Prompt fixes for layout, content, or integration changes',
          'Direct access to engineers who understand your codebase',
        ],
        deliverables: ['Monthly maintenance cadence', 'Content & feature updates', 'Priority issue resolution'],
        idealFor: 'Businesses wanting dependable long-term technical stewardship',
      },
      {
        id: 'performance-optimization',
        name: 'Performance Optimization',
        icon: 'zap',
        summary: 'Identifying and eliminating frontend render bottlenecks, slow API endpoints, and heavy asset loads.',
        problemSolved: 'Turns sluggish applications and high-latency pages into snappy, responsive digital experiences.',
        benefits: [
          'Reduced payload sizes through code splitting and caching',
          'Faster database queries and leaner API responses',
          'Verified improvements across mobile and desktop devices',
        ],
        deliverables: ['Bottleneck audit', 'Code & asset optimization', 'Before/after verification'],
        idealFor: 'Growing web apps and content-rich sites needing speed improvements',
      },
      {
        id: 'security-monitoring',
        name: 'Security & Monitoring',
        icon: 'shield-check',
        summary: 'Input validation, rate limiting, auth hardening, uptime checks, and webhook verification for production peace of mind.',
        problemSolved: 'Protects your apps, admin panels, and automation pipelines from avoidable vulnerabilities and silent outages.',
        benefits: [
          'Rate limiting, signed webhook validation, and least-privilege auth',
          'Proactive alerts when endpoints or workflows fail',
          'Clean audit trails for critical operational actions',
        ],
        deliverables: ['Security hardening pass', 'Alerting & health checks', 'Incident response readiness'],
        idealFor: 'Production SaaS apps, client portals, and automated lead/clinic systems',
      },
    ],
  },
];

// ==========================================================================
// PHASE 5 — DIGITAL WORKFORCE SHOWCASE (8 AI AGENTS) & INTERACTIVE WORKFLOW
// ==========================================================================

export interface DigitalWorkforceAgent {
  id: string;
  name: string;
  roleTag: string;
  summary: string;
  solves: string;
  channel: string;
  icon: LucideIconName;
  accentHex: string;
  accentClass: string;
  iconBgClass: string;
  caseStudyRoute?: Page;
}

export const DIGITAL_WORKFORCE_AGENTS: DigitalWorkforceAgent[] = [
  {
    id: 'wf-receptionist',
    name: 'AI Receptionist',
    roleTag: 'Front-Desk Triage',
    summary: 'Answers customer enquiries around the clock, shares accurate service details, and routes urgent threads straight to staff.',
    solves: 'Unanswered after-hours messages & front-desk overload',
    channel: 'Web Chat · WhatsApp · SMS',
    icon: 'phone-call',
    accentHex: '#06b6d4',
    accentClass: 'text-cyan-700 dark:text-cyan-400',
    iconBgClass: 'bg-cyan-50 border-cyan-200/80 dark:bg-cyan-500/12 dark:border-cyan-400/30',
    caseStudyRoute: 'hospital-ai',
  },
  {
    id: 'wf-appointment',
    name: 'AI Appointment Agent',
    roleTag: 'Live Scheduling',
    summary: 'Handles booking, rescheduling, and cancellation requests directly against your live schedule and sends automated reminders.',
    solves: 'Manual back-and-forth booking & avoidable no-shows',
    channel: 'Google Calendar · WhatsApp · SMS',
    icon: 'calendar-check',
    accentHex: '#2563eb',
    accentClass: 'text-blue-700 dark:text-blue-400',
    iconBgClass: 'bg-blue-50 border-blue-200/80 dark:bg-blue-500/12 dark:border-blue-400/30',
    caseStudyRoute: 'hospital-ai',
  },
  {
    id: 'wf-support',
    name: 'AI Customer Support',
    roleTag: 'Knowledge Resolution',
    summary: 'Responds to common product, billing, and policy questions using verified documentation and escalates edge cases with full context.',
    solves: 'Repetitive support tickets & slow response queues',
    channel: 'Help Center · Web · Email',
    icon: 'headphones',
    accentHex: '#7c3aed',
    accentClass: 'text-violet-700 dark:text-violet-400',
    iconBgClass: 'bg-violet-50 border-violet-200/80 dark:bg-violet-500/12 dark:border-violet-400/30',
  },
  {
    id: 'wf-lead-auto',
    name: 'AI Lead Automation',
    roleTag: 'Capture & Routing',
    summary: 'Captures incoming enquiries from ads and web forms, validates and deduplicates records, and delivers clean prospects to your CRM.',
    solves: 'Lost ad leads, duplicate entries & delayed sales alerts',
    channel: 'Web Forms · Ads · Webhooks · CRM',
    icon: 'target',
    accentHex: '#059669',
    accentClass: 'text-emerald-700 dark:text-emerald-400',
    iconBgClass: 'bg-emerald-50 border-emerald-200/80 dark:bg-emerald-500/12 dark:border-emerald-400/30',
    caseStudyRoute: 'payloadpipe',
  },
  {
    id: 'wf-email',
    name: 'AI Email Automation',
    roleTag: 'Inbox Intelligence',
    summary: 'Classifies incoming emails, extracts structured details, drafts replies for review, and triggers defined follow-up workflows.',
    solves: 'Overflowing shared inboxes & manual email sorting',
    channel: 'Gmail · Google Workspace · APIs',
    icon: 'mail-check',
    accentHex: '#4f46e5',
    accentClass: 'text-indigo-700 dark:text-indigo-400',
    iconBgClass: 'bg-indigo-50 border-indigo-200/80 dark:bg-indigo-500/12 dark:border-indigo-400/30',
  },
  {
    id: 'wf-hiring',
    name: 'AI Hiring Agent',
    roleTag: 'Candidate Screening',
    summary: 'Organizes applications, runs structured round-1 screening interviews, scores responses consistently, and schedules shortlisted candidates.',
    solves: 'Time-consuming initial screens & timezone friction',
    channel: 'Voice Web App · Google Meet · Calendar',
    icon: 'user-check',
    accentHex: '#0284c7',
    accentClass: 'text-sky-700 dark:text-sky-400',
    iconBgClass: 'bg-sky-50 border-sky-200/80 dark:bg-sky-500/12 dark:border-sky-400/30',
    caseStudyRoute: 'ai-hiring-agent',
  },
  {
    id: 'wf-workflow',
    name: 'AI Workflow Automation',
    roleTag: 'System Orchestration',
    summary: 'Links forms, billing, databases, and messaging tools into monitored multi-step pipelines that cut repetitive manual operations.',
    solves: 'Disconnected SaaS tools & error-prone manual handoffs',
    channel: 'n8n · Make · Zapier · REST APIs',
    icon: 'workflow',
    accentHex: '#d97706',
    accentClass: 'text-amber-700 dark:text-amber-400',
    iconBgClass: 'bg-amber-50 border-amber-200/80 dark:bg-amber-500/12 dark:border-amber-400/30',
    caseStudyRoute: 'payloadpipe',
  },
  {
    id: 'wf-reactivation',
    name: 'AI Lead Reactivation',
    roleTag: 'Pipeline Recovery',
    summary: 'Follows up with older, quiet enquiries through approved communication workflows and flags interested replies for your sales team.',
    solves: 'Dormant CRM contacts sitting untouched for months',
    channel: 'CRM · Email · Approved Messaging',
    icon: 'refresh-cw',
    accentHex: '#e11d48',
    accentClass: 'text-rose-700 dark:text-rose-400',
    iconBgClass: 'bg-rose-50 border-rose-200/80 dark:bg-rose-500/12 dark:border-rose-400/30',
  },
];

export interface WorkflowStage {
  key: string;
  label: string;
  shortTitle: string;
  icon: LucideIconName;
  detail: string;
  payloadPreview: string;
}

export interface WorkflowScenario {
  id: string;
  label: string;
  tagline: string;
  stages: WorkflowStage[];
}

export const WORKFLOW_SCENARIOS: WorkflowScenario[] = [
  {
    id: 'lead-capture',
    label: 'Inbound Sales Lead',
    tagline: 'Website or ad enquiry validated, qualified, synced to CRM, and followed up cleanly.',
    stages: [
      {
        key: 'enquiry',
        label: '01 · Customer Enquiry',
        shortTitle: 'Customer Enquiry',
        icon: 'message-square',
        detail: 'A prospect submits a project form or responds to a campaign asking for pricing and availability.',
        payloadPreview: 'source: "web_form" | intent: "custom_saas_quote" | email_valid: true',
      },
      {
        key: 'agent',
        label: '02 · AI Agent',
        shortTitle: 'AI Agent',
        icon: 'bot',
        detail: 'Extracts project scope, normalizes contact formatting, checks for duplicates, and drafts an instant acknowledgement.',
        payloadPreview: 'dedupe: "unique_lead" | summary: "B2B portal + Stripe" | confidence: "high"',
      },
      {
        key: 'qualification',
        label: '03 · Qualification',
        shortTitle: 'Qualification',
        icon: 'filter',
        detail: 'Scores fit against your defined criteria (service category, timeline, budget signal) and selects the right routing lane.',
        payloadPreview: 'tier: "priority_fit" | service: "Web App + Automation" | owner: "solutions_team"',
      },
      {
        key: 'crm',
        label: '04 · CRM Sync',
        shortTitle: 'CRM',
        icon: 'database',
        detail: 'Creates or updates the structured contact and deal record in your CRM with retry protection and full audit logging.',
        payloadPreview: 'crm_status: "synced" | stage: "Qualified Lead" | retries: 0',
      },
      {
        key: 'followup',
        label: '05 · Follow-Up',
        shortTitle: 'Follow-Up',
        icon: 'send',
        detail: 'Sends an approved booking link and summary email, then notifies your team if the lead needs a personal response.',
        payloadPreview: 'action: "booking_link_sent" | staff_alert: "dispatched" | next_check: "+48h"',
      },
    ],
  },
  {
    id: 'clinic-booking',
    label: 'Appointment Booking',
    tagline: 'Messaging assistant checks real availability, confirms the visit, and schedules reminders.',
    stages: [
      {
        key: 'enquiry',
        label: '01 · Customer Enquiry',
        shortTitle: 'Customer Enquiry',
        icon: 'message-square',
        detail: 'A client messages on WhatsApp or SMS asking for the earliest available evening slot with a specific specialist.',
        payloadPreview: 'channel: "whatsapp_cloud" | request: "evening_slot" | lang: "en"',
      },
      {
        key: 'agent',
        label: '02 · AI Agent',
        shortTitle: 'AI Agent',
        icon: 'bot',
        detail: 'Queries real schedules, active shifts, and leave days — never inventing unavailable doctors or times.',
        payloadPreview: 'slots_found: ["Thu 18:30", "Thu 19:00"] | leave_excluded: true',
      },
      {
        key: 'qualification',
        label: '03 · Qualification',
        shortTitle: 'Qualification',
        icon: 'filter',
        detail: 'Confirms specialist, date, and fee clearly; escalates urgent clinical or billing messages straight to front-desk staff.',
        payloadPreview: 'confirmation: "awaiting_yes" | urgency: "standard" | handoff: false',
      },
      {
        key: 'crm',
        label: '04 · CRM & Schedule',
        shortTitle: 'CRM',
        icon: 'database',
        detail: 'Locks the confirmed appointment inside the live clinic database and updates the front-desk Today view immediately.',
        payloadPreview: 'booking_id: "APT-4082" | status: "confirmed" | desk_sync: "live"',
      },
      {
        key: 'followup',
        label: '05 · Follow-Up',
        shortTitle: 'Follow-Up',
        icon: 'send',
        detail: 'Schedules 24-hour and 2-hour reminders with easy rescheduling, followed by a post-visit feedback check.',
        payloadPreview: 'reminders: ["-24h", "-2h"] | post_visit_rating: "scheduled"',
      },
    ],
  },
  {
    id: 'recruitment',
    label: 'Hiring & Screening',
    tagline: 'Applicant enters round-1 voice screening, receives rubric scoring, and books shortlisted interviews.',
    stages: [
      {
        key: 'enquiry',
        label: '01 · Candidate Application',
        shortTitle: 'Customer Enquiry',
        icon: 'message-square',
        detail: 'A candidate applies for an open engineering role and starts their round-1 assessment in the browser.',
        payloadPreview: 'role: "Full-Stack Engineer" | mode: "voice_interview" | tz: "UTC+0"',
      },
      {
        key: 'agent',
        label: '02 · AI Agent',
        shortTitle: 'AI Agent',
        icon: 'bot',
        detail: 'Conducts an adaptive voice interview with follow-up questions while tracking session integrity signals.',
        payloadPreview: 'prompts: "adaptive_chain" | integrity_checks: "active" | transcript: "saved"',
      },
      {
        key: 'qualification',
        label: '03 · Qualification',
        shortTitle: 'Qualification',
        icon: 'filter',
        detail: 'Evaluates technical depth and communication against the role rubric and compiles a structured recruiter scorecard.',
        payloadPreview: 'rubric_match: "shortlisted" | scorecard: "ready" | review_flag: "none"',
      },
      {
        key: 'crm',
        label: '04 · Pipeline & ATS',
        shortTitle: 'CRM',
        icon: 'database',
        detail: 'Updates the recruiter dashboard with transcript, proctoring summary, and pipeline stage automatically.',
        payloadPreview: 'pipeline_stage: "Round 2" | recruiter_hub: "updated"',
      },
      {
        key: 'followup',
        label: '05 · Follow-Up',
        shortTitle: 'Follow-Up',
        icon: 'send',
        detail: 'Checks recruiter working hours and daily limits, then sends a confirmed Google Calendar & Meet invite.',
        payloadPreview: 'calendar_sync: "google_oauth" | meet_link: "generated" | invite: "sent"',
      },
    ],
  },
];

// ==========================================================================
// PHASE 6 — INTEGRATIONS & TECHNOLOGY ECOSYSTEM
// ==========================================================================

export type IntegrationCategory = 'All' | 'AI & Models' | 'Automation' | 'Workspace & Messaging' | 'Cloud & Data';

export interface EcosystemItem {
  name: string;
  category: Exclude<IntegrationCategory, 'All'>;
  role: string;
  brandHex: string;
  glyph: string;
}

export const ECOSYSTEM_ITEMS: EcosystemItem[] = [
  { name: 'OpenAI', category: 'AI & Models', role: 'LLM reasoning, structured extraction & chat/agent APIs', brandHex: '#10A37F', glyph: 'openai' },
  { name: 'Google Gemini', category: 'AI & Models', role: 'Multimodal AI, adaptive voice agents & workflow intelligence', brandHex: '#4285F4', glyph: 'gemini' },
  { name: 'n8n', category: 'Automation', role: 'Self-hosted & cloud multi-step workflow orchestration', brandHex: '#EA4B71', glyph: 'n8n' },
  { name: 'Make', category: 'Automation', role: 'Visual scenario automation across SaaS platforms', brandHex: '#6D28D9', glyph: 'make' },
  { name: 'Zapier', category: 'Automation', role: 'Rapid app-to-app trigger and action automations', brandHex: '#FF4A00', glyph: 'zapier' },
  { name: 'WhatsApp Business', category: 'Workspace & Messaging', role: 'Cloud API messaging assistants, booking & reminders', brandHex: '#25D366', glyph: 'whatsapp' },
  { name: 'Google Workspace', category: 'Workspace & Messaging', role: 'OAuth integrations across Docs, Sheets, Meet & ops tools', brandHex: '#4285F4', glyph: 'workspace' },
  { name: 'Gmail', category: 'Workspace & Messaging', role: 'Email classification, draft automation & notifications', brandHex: '#EA4335', glyph: 'gmail' },
  { name: 'Google Calendar', category: 'Workspace & Messaging', role: 'Conflict-free scheduling, Meet links & availability sync', brandHex: '#1A73E8', glyph: 'calendar' },
  { name: 'REST APIs', category: 'Automation', role: 'Custom authenticated endpoints & signed webhook pipelines', brandHex: '#06B6D4', glyph: 'api' },
  { name: 'Firebase', category: 'Cloud & Data', role: 'Firestore real-time databases, auth & Admin SDK backends', brandHex: '#FFA000', glyph: 'firebase' },
  { name: 'Stripe', category: 'Cloud & Data', role: 'Checkout flows, subscriptions & signed payment webhooks', brandHex: '#635BFF', glyph: 'stripe' },
  { name: 'Cloudinary', category: 'Cloud & Data', role: 'Signed media uploads, image optimization & CDN delivery', brandHex: '#3448C5', glyph: 'cloudinary' },
  { name: 'PostgreSQL', category: 'Cloud & Data', role: 'Relational data modeling, row-level security & analytics', brandHex: '#336791', glyph: 'postgres' },
  { name: 'MongoDB', category: 'Cloud & Data', role: 'Flexible document storage for evolving product schemas', brandHex: '#47A248', glyph: 'mongodb' },
];

// ==========================================================================
// PHASE 7 — REAL PROJECT PROOF (100% VERIFIED FROM EXISTING PORTFOLIO)
// ==========================================================================

export interface VerifiedProjectProof {
  id: string;
  title: string;
  categoryBadge: string;
  image: string;
  imageAlt: string;
  challenge: string;
  solution: string;
  workflow: string;
  technologies: string[];
  outcome: string;
  routePage: Page;
  projectId?: number;
  liveUrl?: string;
}

export const VERIFIED_PROJECT_PROOFS: VerifiedProjectProof[] = [
  {
    id: 'proof-ai-hiring',
    title: 'AI Hiring & Proctoring Agent',
    categoryBadge: 'AI Voice & Recruitment',
    image: '/automations/ai-hiring-agent/dashboard.webp',
    imageAlt: 'AI Hiring Agent recruiter dashboard displaying active roles and candidate scorecards',
    challenge: 'Recruiters spent hours scheduling and repeating initial phone screens across timezones while needing reliable remote interview integrity.',
    solution: 'Built an autonomous recruitment platform with Gemini-powered adaptive voice interviews, browser-local MediaPipe proctoring, and Google Calendar & Meet sync.',
    workflow: 'Application → Dynamic Voice Screening → Real-Time Proctoring → Scorecard → Calendar Invite',
    technologies: ['Gemini AI', 'MediaPipe', 'Web Speech API', 'Google Calendar', 'Next.js', 'MySQL'],
    outcome: 'Automates first-round screening 24/7 with structured scorecards, timestamped integrity logs, and recruiter availability limits.',
    routePage: 'ai-hiring-agent',
  },
  {
    id: 'proof-hospital-ai',
    title: 'Hospital AI Clinic Assistant',
    categoryBadge: 'WhatsApp & SMS Booking',
    image: '/automations/hospital-ai/dashboard-today.webp',
    imageAlt: 'Hospital AI clinic dashboard Today view showing handoffs and daily schedule',
    challenge: 'Clinics missed patient messages after closing hours, battled appointment no-shows, and handled repetitive front-desk scheduling calls all day.',
    solution: 'Engineered a multi-clinic WhatsApp and SMS assistant tied to real doctor sittings and leave days, paired with a front-desk dashboard and owner console.',
    workflow: 'Patient Message → Real Schedule Check → Confirmed Booking → 24h & 2h Reminders → Staff Handoff / Rating',
    technologies: ['n8n', 'WhatsApp Cloud API', 'Twilio SMS', 'Gemini AI', 'Supabase', 'Next.js'],
    outcome: 'Verified with 57/57 end-to-end browser checks and strict database tenant isolation (0 cross-clinic reads in isolation tests).',
    routePage: 'hospital-ai',
  },
  {
    id: 'proof-payloadpipe',
    title: 'PayloadPipe Lead Router',
    categoryBadge: 'Lead & CRM Automation',
    image: '/automations/payloadpipe/dashboard-overview.webp',
    imageAlt: 'PayloadPipe client dashboard displaying delivery health and recent leads',
    challenge: 'Ad leads from Meta, Google Ads, website forms, and Stripe arrived in inconsistent formats with duplicates and silent CRM delivery failures.',
    solution: 'Built an authenticated ingestion and normalization pipeline that validates, cleans, deduplicates, retries, and logs every lead into client CRMs.',
    workflow: 'Ads / Forms / Stripe → Signature Check → Clean & Validate → Deduplicate → CRM Webhook + Log',
    technologies: ['n8n', 'Supabase', 'Next.js', 'Google Ads', 'Meta Lead Ads', 'Stripe'],
    outcome: 'Verified across 59/59 live tests with 1–3s typical delivery and 0 leads lost across tested failure scenarios.',
    routePage: 'payloadpipe',
  },
  {
    id: 'proof-fulfillment',
    title: 'Fulfillment Ink Platform',
    categoryBadge: 'Logistics & Operations Web App',
    image: '/projects/fulfillment.webp',
    imageAlt: 'Fulfillment Ink logistics and order management platform',
    challenge: 'Fulfillment logistics operators needed one unified workspace to handle ground transit, custom rate estimates, order tracking, and client accounts.',
    solution: 'Designed and engineered a custom full-stack fulfillment dashboard integrating instant rate calculation, node tracking, and customer portals.',
    workflow: 'Rate Request → Transit Calculation → Order Creation → Live Node Tracking → Customer Account',
    technologies: ['React', 'Node.js', 'Tailwind CSS', 'Logistics API'],
    outcome: 'Unified rate estimation, live order tracking, and customer account management in a single custom web platform.',
    routePage: 'project',
    projectId: 1,
    liveUrl: 'https://www.fulfillment.ink/',
  },
  {
    id: 'proof-family-dashboard',
    title: 'Family Dashboard',
    categoryBadge: 'Interactive PWA Web App',
    image: '/projects/family.webp',
    imageAlt: 'Family Dashboard interactive routine and chore tracking web application',
    challenge: 'Coordinating morning and evening routines, chores, and daily habit reminders across multiple family members was fragmented.',
    solution: 'Built a responsive, installable PWA allowing members to check off daily routines, track points, and stay synced across devices.',
    workflow: 'Routine Setup → Daily Check-Ins → Point Tracking → Shared Multi-Member Progress View',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'PWA'],
    outcome: 'Clean multi-device routine, chore, and habit tracking built as a fast Progressive Web App.',
    routePage: 'project',
    projectId: 2,
    liveUrl: 'https://family-dashboard-mu-ten.vercel.app/',
  },
  {
    id: 'proof-motosvin',
    title: 'MotosVin Report Portal',
    categoryBadge: 'Automated Data & Checkout App',
    image: '/projects/motos.webp',
    imageAlt: 'MotosVin Report vehicle history lookup and tiered report portal',
    challenge: 'Vehicle buyers needed a fast, dependable portal to run VIN lookups and access structured title, accident, and theft history reports.',
    solution: 'Engineered a streamlined lookup portal with automated automotive API integration, tiered packages, and instant downloadable reports.',
    workflow: 'VIN Entry → Automotive API Query → Package Selection → Instant Report Generation',
    technologies: ['React', 'TypeScript', 'Automotive API'],
    outcome: 'Automated VIN lookup and tiered vehicle history report delivery through a clean web experience.',
    routePage: 'project',
    projectId: 5,
  },
];

// ==========================================================================
// SERVICES PAGE FAQS
// ==========================================================================

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export const SERVICES_FAQS: ServiceFAQ[] = [
  {
    question: 'What types of digital engineering and AI automation projects does WebSoul build?',
    answer:
      'We design and build custom websites, full-stack SaaS and web applications, AI agents and workflow automations, custom CRMs and portals, technical SEO and landing pages, cross-platform mobile apps, and cloud/API integrations.',
  },
  {
    question: 'Are your AI agents built on rigid templates or tailored to our actual workflow?',
    answer:
      'Every AI agent and automation is engineered around your specific rules, data sources, and escalation boundaries. We combine deterministic workflows (such as n8n, webhooks, and database checks) with LLMs only where natural language understanding or judgment adds value.',
  },
  {
    question: 'Can you integrate with the tools our team already uses?',
    answer:
      'Yes. We regularly connect platforms like Google Workspace (Gmail, Calendar, Meet), WhatsApp Cloud API, Stripe, Firebase, Supabase, PostgreSQL, MongoDB, Cloudinary, n8n, Make, Zapier, and any CRM or ERP that provides a REST API or webhook.',
  },
  {
    question: 'How do you handle data safety, accuracy, and human handoffs in AI automations?',
    answer:
      'We enforce server-side validation, database isolation, signed webhook verification, and explicit fallback rules. Sensitive requests, billing disputes, or low-confidence cases are automatically routed to your staff with full conversation context.',
  },
  {
    question: 'How long does a typical project take, and how is pricing structured?',
    answer:
      'Focused websites, landing pages, or single-workflow automations typically take 2 to 3 weeks. Full-stack web applications, custom CRMs, e-commerce platforms, or multi-channel AI systems generally take 4 to 8 weeks. We provide a clear scope and fixed proposal within 24 hours of your enquiry.',
  },
  {
    question: 'Do you provide ongoing maintenance, optimization, and support after launch?',
    answer:
      'Yes. We offer ongoing maintenance retainers and engineering support covering dependency updates, uptime and workflow monitoring, performance tuning, and iterative feature improvements as your business grows.',
  },
];
