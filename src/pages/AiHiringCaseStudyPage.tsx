import { useState } from 'react';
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
  IconBox,
  CardGrid,
  StepCard,
  ResultsPanel,
  CheckCircle,
  TagList,
  WorksWellWith,
  FinalCta,
  heading,
} from '../components/caseStudy/CaseStudyKit';

const DEMO_URL = 'https://hiringagent-sandy.vercel.app/';

const UI_SCREENS = [
  {
    id: 'dashboard',
    label: 'Recruiter Dashboard & Pipeline',
    shortLabel: 'Pipeline & Metrics',
    src: '/automations/ai-hiring-agent/dashboard.webp',
    alt: 'Recruiter Dashboard & Pipeline Overview displaying active jobs, candidate submissions, test metrics and scorecards',
    badge: 'Recruiter Operations Hub',
    description:
      'Central recruitment control tower showing active open roles, screened candidates, automated test completion rates, and real-time candidate scorecard reviews.',
    features: [
      'Real-time candidate qualification distribution',
      'One-click access to voice transcripts and proctoring logs',
      'Automated pipeline stage progression',
      'Direct synchronization with applicant status databases',
    ],
  },
  {
    id: 'profile',
    label: 'Recruiter Profile, Scheduling Limits & Working Hours',
    shortLabel: 'Working Hours & Limits',
    src: '/automations/ai-hiring-agent/profile.webp',
    alt: 'Recruiter Profile, Scheduling Limits, Working Hours and Timezone Configuration',
    badge: 'Availability Engine',
    description:
      'Granular controls allowing talent acquisition teams to establish working hours, maximum daily interview thresholds, timezone rules, and automated invite branding.',
    features: [
      'Multi-timezone automatic detection and slot alignment',
      'Daily & weekly interview caps to avoid recruiter overload',
      'Customized candidate email branding & template hooks',
      'Instant toggle between autonomous vs manual confirmation',
    ],
  },
  {
    id: 'calendar',
    label: 'Automated Google Calendar & Meet Sync',
    shortLabel: 'Google Calendar & Meet',
    src: '/automations/ai-hiring-agent/calendar.webp',
    alt: 'Automated Google Calendar & Google Meet synchronization for candidate interviews',
    badge: 'Google Workspace Cloud Sync',
    description:
      'Direct, zero-friction integration with Google Workspace via OAuth 2.0. Automatically schedules confirmed interview slots, creates unique Google Meet video links, and fires automated reminders.',
    features: [
      'Google Cloud OAuth 2.0 token management',
      'Automated Google Meet room generation per candidate',
      'Bidirectional conflict detection with existing calendar events',
      'Instant cancellation and rescheduling lifecycle support',
    ],
  },
];

const METRICS = [
  {
    value: 'Round 1',
    label: 'Screening Automated',
    subtext: 'Eliminates repetitive initial phone screens and basic coding checks.',
    highlightColor: 'text-cyan-500 dark:text-cyan-400',
    borderColor: 'border-cyan-500/30',
    bgGlow: 'from-cyan-500/10 to-transparent',
  },
  {
    value: 'Zero',
    label: 'Human Bottleneck in Round 1',
    subtext: 'First-round assessments run 100% autonomously without recruiter scheduling.',
    highlightColor: 'text-emerald-500 dark:text-emerald-400',
    borderColor: 'border-emerald-500/30',
    bgGlow: 'from-emerald-500/10 to-transparent',
  },
  {
    value: '100%',
    label: 'Real-time Integrity Monitored',
    subtext: 'Continuous facial tracking, gaze deviation analysis, and browser blur logging.',
    highlightColor: 'text-blue-500 dark:text-blue-400',
    borderColor: 'border-blue-500/30',
    bgGlow: 'from-blue-500/10 to-transparent',
  },
  {
    value: '24/7',
    label: 'Global Candidate Availability',
    subtext: 'Candidates in any timezone interview on their schedule within minutes.',
    highlightColor: 'text-purple-500 dark:text-purple-400',
    borderColor: 'border-purple-500/30',
    bgGlow: 'from-purple-500/10 to-transparent',
  },
];

const ARCHITECTURAL_SUBSYSTEMS = [
  {
    number: '01',
    name: 'Dynamic Voice Agent',
    badge: 'Conversational Intelligence',
    description:
      'Conducts realistic, natural voice interviews with adaptive prompt chaining that dynamically generates follow-up queries based on candidate answers.',
    points: [
      'Gemini AI dynamic prompt chaining analyzes spoken responses for technical depth and relevance.',
      'Browser-native Web Speech API delivers zero-lag Speech-to-Text (STT) and low-latency Text-to-Speech (TTS).',
      'Hands-free interactive dialogue that mirrors the tone, cadence, and rigor of a senior engineering manager.',
      'Context-aware follow-ups: probes deeper into candidate claims or clarifies ambiguities in real time.',
    ],
    tech: ['Google Gemini AI', 'Web Speech API', 'Audio Worklet', 'JSON Schema Guardrails'],
  },
  {
    number: '02',
    name: 'Multi-Vector Proctoring Engine',
    badge: 'Computer Vision & Integrity',
    description:
      'Continuous client-side visual and behavioral monitoring to ensure remote candidate integrity and eliminate proxy exam fraud.',
    points: [
      'MediaPipe face detection runs locally in the browser via WebAssembly, tracking head gaze drift and multi-person presence.',
      'Absence detection triggers warning states if the candidate leaves the camera frame or obscures video.',
      'Browser visibility & window blur hooks instantly flag tab-switching, dev tools opening, and secondary monitor interaction.',
      'Generates a timestamped anti-cheat integrity audit trail attached to the candidate scorecard.',
    ],
    tech: ['Google MediaPipe', 'WebAssembly (WASM)', 'Visibility API', 'Canvas Telemetry'],
  },
  {
    number: '03',
    name: 'Google Workspace Automation',
    badge: 'Enterprise Synchronization',
    description:
      'End-to-end integration with Google Cloud APIs to automate scheduling, Google Meet room provisioning, and candidate communication.',
    points: [
      'Secure Google Cloud OAuth 2.0 flow connecting recruiter Gmail and Google Calendar accounts.',
      'Automated slot generation prevents double-booking against recruiter personal and business calendars.',
      'Dynamic creation of individual Google Meet video conference rooms embedded directly into calendar invites.',
      'Automated post-interview evaluation dispatch sending comprehensive candidate scorecards straight to hiring panels.',
    ],
    tech: ['Google Calendar API', 'Gmail API', 'Google Cloud OAuth', 'Automated Webhooks'],
  },
  {
    number: '04',
    name: 'Core Tech Stack & Data Layer',
    badge: 'Full-Stack Architecture',
    description:
      'Engineered for enterprise scale, rapid execution, modularity, and strict tenant isolation.',
    points: [
      'Next.js frontend architecture delivering ultra-fast page transitions and client-side audio/vision processing.',
      'Express.js backend services coordinating AI prompt chaining, scoring engines, and OAuth handshakes.',
      'MySQL database with Prisma ORM providing relational data integrity for candidates, evaluations, and recruiter profiles.',
      'Tailwind CSS design system styled with dark navy aesthetics, high contrast readability, and full responsive behavior.',
    ],
    tech: ['Next.js', 'Express', 'MySQL', 'Prisma ORM', 'Tailwind CSS', 'TypeScript'],
  },
];


const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Job Creation & Rubric Definition',
    actor: 'Recruiter / Hiring Lead',
    summary:
      'Recruiters set up open positions, specify technical topics, required years of experience, and difficulty parameters.',
    details:
      'The platform generates tailored evaluation rubrics, scoring weights, and sets proctoring sensitivity limits tailored to the job tier.',
  },
  {
    step: '02',
    title: 'Automated Scheduling & Invitation',
    actor: 'Autonomous Engine',
    summary:
      'Candidates receive a secure invitation link, select a slot within recruiter working hours, or launch an immediate test.',
    details:
      'Google Calendar API checks real-time availability, reserves the time, and generates a personalized Google Meet room link automatically.',
  },
  {
    step: '03',
    title: 'Live Voice Session & Vision Monitoring',
    actor: 'AI Agent & Candidate',
    summary:
      'Candidate interacts verbally with the AI interviewer while MediaPipe runs continuous local computer vision anti-cheat checks.',
    details:
      'The AI adapts question difficulty in real time, asks probing technical follow-ups, and logs full audio/text transcripts without recruiter presence.',
  },
  {
    step: '04',
    title: 'Auto-Generated Scorecard & Panel Dispatch',
    actor: 'Evaluation Pipeline',
    summary:
      'Within 60 seconds of session completion, Gemini synthesizes responses, generates structured scores, and emails the hiring panel.',
    details:
      'Hiring managers receive a breakdown of technical acumen, communication clarity, integrity confidence score, and interview highlights.',
  },
];

const PROBLEMS: { title: string; icon: LucideIconName; badge: string; problem: string }[] = [
  {
    title: 'Manual Interview Friction',
    icon: 'x',
    badge: 'Human Bottleneck',
    problem:
      'Engineering managers and senior recruiters burn 15–20 hours each week repeatedly asking baseline technical questions instead of building core product features.',
  },
  {
    title: 'Recruiter Fatigue & Subjectivity',
    icon: 'gauge',
    badge: 'Inconsistent Grading',
    problem:
      'Back-to-back 30-minute screenings lead to cognitive fatigue, resulting in inconsistent rubric grading, overlooked talent, or leniency toward non-qualified candidates.',
  },
  {
    title: 'Cross-Timezone Lag',
    icon: 'calendar-clock',
    badge: 'Scheduling Delay',
    problem:
      'Coordinating availability across candidates in Americas, EMEA, and APAC causes calendar ping-pong, inflating average time-to-hire from days to weeks.',
  },
  {
    title: 'Proxy Fraud & Remote Cheating',
    icon: 'shield-check',
    badge: 'Integrity Failure',
    problem:
      'Unproctored technical take-homes are routinely bypassed with ChatGPT, off-screen assistants, and proxy interviewers, corrupting hiring pipeline integrity.',
  },
];

const STEP_ICONS: LucideIconName[] = ['file-scan', 'calendar-check', 'bot', 'check-circle'];
const SUBSYSTEM_ICONS: LucideIconName[] = ['message-square', 'search-code', 'calendar-clock', 'server-cog'];

const DATA_FLOW = [
  { label: '01. Ingestion', tone: 'text-cyan-600 dark:text-cyan-400', text: 'Audio stream digitized via Web Audio API; Video captured at 30fps for client-side MediaPipe WASM graph.' },
  { label: '02. Inference', tone: 'text-emerald-600 dark:text-emerald-400', text: 'Real-time speech recognition feeds Gemini LLM prompt chains; Face mesh evaluates gaze angles and head tilt.' },
  { label: '03. Synthesis', tone: 'text-blue-600 dark:text-blue-400', text: 'Next question streamed back via native speech synthesis; Telemetry logged into transactional MySQL records.' },
  { label: '04. Dispatch', tone: 'text-violet-600 dark:text-violet-400', text: 'Comprehensive rubric scores + integrity audit packaged into Gmail API payload and delivered to hiring panel.' },
];

const READINESS: { icon: LucideIconName; title: string; body: string; footer: string }[] = [
  {
    icon: 'shield-check',
    title: 'Tenant Data Isolation',
    body: 'Strict logical separation prevents data leakage between recruitment teams. Candidate PII, interview recordings, and scorecards are encrypted in transit via TLS 1.3 and at rest with AES-256. Candidate voice data is never used to train public foundation models.',
    footer: 'Encrypted in transit and at rest',
  },
  {
    icon: 'zap',
    title: 'Client-Side Edge Inference',
    body: 'By compiling MediaPipe facial tracking and Web Speech synthesis into browser-native WebAssembly pipelines, camera video streams never need to leave the client device for anti-cheat verification, preserving candidate privacy and slashing server bandwidth costs.',
    footer: '<30ms Edge Vision Latency',
  },
  {
    icon: 'calendar-clock',
    title: 'Rapid Time-to-Hire Impact',
    body: 'Candidates book and complete the first round on their own schedule, without waiting for a recruiter to call. Strong candidates surface quickly instead of sitting in a queue while competing offers arrive.',
    footer: 'Faster First Round, No Scheduling Lag',
  },
];

const launchDemo = { label: 'Launch Live Demo', href: DEMO_URL, external: true };

interface AiHiringCaseStudyPageProps {
  navigate: (page: any, id?: number) => void;
}

const heroDemo: HeroDemoData = {
  kind: 'call',
  title: 'Round 1 interview',
  status: 'AI interviewer · live transcript',
  labels: ['AI interviewer', 'Candidate'],
  messages: [
    { from: 'b', text: 'Thanks for joining. Tell me about a recent project.', meta: '10:02 am' },
    { from: 'u', text: 'A React dashboard with a Node API.', meta: '10:03 am' },
    { from: 'b', text: 'How did you handle authentication on that API?', meta: '10:03 am' },
    { from: 'u', text: 'JWTs with refresh tokens.', meta: '10:04 am' },
    { from: 'b', text: 'Thanks, round 1 is done. Your results go to the hiring team.', meta: '10:12 am' },
  ],
  toasts: [
    { icon: 'calendar-check', title: 'Interview booked', sub: 'Google Calendar & Meet invite sent', tone: 'emerald' },
    { icon: 'shield-check', title: 'Integrity monitored', sub: 'face tracking & tab-switch logs', tone: 'indigo' },
    { icon: 'send', title: 'Scorecard sent', sub: 'to the hiring panel', tone: 'amber' },
  ],
};

const calc: CalculatorConfig = {
  title: 'What is first-round screening',
  accent: 'costing you?',
  lead: 'Move the sliders to match your hiring. It takes 20 seconds.',
  inputs: [
    { id: 'candidates', label: 'Candidates screened per month', min: 10, max: 500, step: 10, default: 60 },
    { id: 'minutes', label: 'Recruiter time per round-1 screen (incl. scheduling)', min: 15, max: 120, step: 5, default: 45, unit: 'minutes' },
    { id: 'rate', label: 'Recruiter cost per hour', min: 15, max: 150, step: 5, default: 35, unit: 'money' },
  ],
  compute: (v) => {
    const hours = (v.candidates * v.minutes) / 60;
    const monthly = hours * v.rate;
    return {
      label: 'Estimated recruiter time spent on round 1 per year',
      yearly: monthly * 12,
      monthly,
      count: hours * 12,
      sub: '{month} every month · {count} recruiter hours a year',
      recover: 'Automate just half of round 1 and you save {half} a year.',
      tone: 'loss',
    };
  },
  cta: { label: 'Book a Strategy Call', href: BOOKING_URL, external: true },
  footnote: 'Estimate based on your slider values. On the call we use your real hiring volume.',
};

export function AiHiringCaseStudyPage({ navigate }: AiHiringCaseStudyPageProps) {
  const [activeScreenIndex, setActiveScreenIndex] = useState<number>(0);
  const activeScreen = UI_SCREENS[activeScreenIndex];

  return (
    <CaseStudyShell>
      <CaseStudyHero
        navigate={navigate}
        crumb="AI Hiring Agent"
        badge="Autonomous voice & vision AI"
        title="Autonomous AI Hiring &"
        accent="Proctoring Agent"
        lead={
          <p>
            An end-to-end recruitment platform conducting dynamic voice interviews, real-time computer vision proctoring, and automated
            candidate evaluations at scale.
          </p>
        }
        primary={launchDemo}
        secondary={{ label: 'Book a Strategy Call', href: BOOKING_URL, external: true }}
        checks={['No Login Required for Demo', 'Real-Time Voice & Vision', 'Production Deployed']}
        demo={heroDemo}
      />

      {/* PROBLEM */}
      <Section labelledBy="hire-problem">
        <SectionHeading
          id="hire-problem"
          pill="Industry challenge"
          title="The Broken First Round:"
          accent="Recruiter Burnout & Proxy Cheating"
          lead="In modern remote engineering hiring, talent teams receive hundreds of applications per open role. Screening candidates manually creates severe organizational drag, subjective bias, and vulnerability to AI-assisted cheating."
        />
        <CardGrid cols={4}>
          {PROBLEMS.map((p) => (
            <Reveal key={p.title}>
              <IconCard icon={p.icon} tone="rose" badge={p.badge} title={p.title} body={p.problem} />
            </Reveal>
          ))}
        </CardGrid>
        <Reveal>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/70">
            <div className="p-6 sm:p-8">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-rose-600 dark:text-rose-400">Before: Legacy Hiring Funnel</span>
              <p className="mt-3 text-sm sm:text-base leading-7 text-[#475569] dark:text-slate-400">
                Weeks of email back-and-forth, hours of recruiter screen time per hire, zero anti-cheat verification, and high candidate drop-off.
              </p>
            </div>
            <div className="p-6 sm:p-8 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 bg-blue-50/70 dark:bg-blue-500/[0.06]">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400">After: Autonomous AI Voice &amp; Vision Agent</span>
              <p className="mt-3 text-sm sm:text-base leading-7 font-semibold text-[#0B192C] dark:text-white">
                Instant 24/7 candidate interview bookings, 100% automated voice questioning with adaptive AI follow-ups, continuous computer vision proctoring, and automatically generated scorecards.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* HOW IT WORKS */}
      <Section id="how-it-works" labelledBy="hire-how">
        <SectionHeading
          id="hire-how"
          pill="How it works"
          title="Candidate &"
          accent="Recruiter Journey"
          lead="From initial job configuration to panel-ready scorecards, the entire cycle operates autonomously while keeping recruiters fully in control."
        />
        <CardGrid cols={4}>
          {WORKFLOW_STEPS.map((step, i) => (
            <Reveal key={step.step}>
              <StepCard n={i + 1} icon={STEP_ICONS[i]} title={step.title} tag={step.actor} body={step.summary} points={[step.details]} />
            </Reveal>
          ))}
        </CardGrid>
      </Section>

      <Calculator config={calc} />

      {/* RESULTS */}
      <Section labelledBy="hire-results">
        <SectionHeading id="hire-results" pill="Executive summary & ROI" title="Accelerating Tech Hiring with" accent="Autonomous Precision" />
        <ResultsPanel
          eyebrow="Executive summary"
          title="Round 1, without the recruiter hours."
          body={
            <p>
              Traditional technical recruitment stalls at Round 1: recruiters spend countless hours scheduling, screening, and evaluating candidate basics.
              This platform deploys an autonomous AI agent to conduct interactive spoken interviews, monitor exam integrity with computer vision, and
              deliver calibrated scorecards instantly.
            </p>
          }
          stats={METRICS.map((m) => ({ value: <AnimatedStat value={m.value} />, label: m.label, note: m.subtext }))}
        />
      </Section>

      {/* ARCHITECTURE */}
      <Section labelledBy="hire-arch">
        <SectionHeading
          id="hire-arch"
          pill="System architecture"
          title="Engineering the"
          accent="Autonomous Subsystems"
          lead="The platform unites dynamic conversational AI, client-side computer vision edge inference, and Google Cloud Workspace APIs into an enterprise-grade recruiting engine."
        />
        <CardGrid cols={2}>
          {ARCHITECTURAL_SUBSYSTEMS.map((s, i) => (
            <Reveal key={s.name}>
              <div className="h-full flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/70 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-3">
                  <IconBox icon={SUBSYSTEM_ICONS[i]} tone="violet" />
                  <span className="rounded-md border border-cyan-600/25 dark:border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                    {s.badge}
                  </span>
                </div>
                <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600 dark:text-indigo-400">Subsystem {s.number}</p>
                <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#0B192C] dark:text-white" style={heading}>{s.name}</h3>
                <p className="mt-3 text-sm leading-6 text-[#475569] dark:text-slate-400">{s.description}</p>
                <ul className="mt-5 space-y-2.5" aria-label={`${s.name} capabilities`}>
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-sm text-[#334155] dark:text-slate-300">
                      <CheckCircle />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-5">
                    <TagList items={s.tech} label="Core technologies" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </CardGrid>
        <Reveal>
          <div className="mt-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/70 p-6 sm:p-8">
            <h3 className="text-lg font-bold text-[#0B192C] dark:text-white" style={heading}>High-Level Data Flow &amp; Inference Pipeline</h3>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {DATA_FLOW.map((d) => (
                <div key={d.label} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1120] p-4">
                  <div className={`text-xs font-bold font-mono-tech ${d.tone}`}>{d.label}</div>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600 dark:text-slate-400">{d.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* UI SHOWCASE */}
      <Section labelledBy="hire-ui">
        <SectionHeading
          id="hire-ui"
          pill="UI showcase & interactive gallery"
          title="Recruiter &"
          accent="Platform Interfaces"
          lead="Explore the actual production screens built for talent acquisition teams: from global pipeline management and automated interview limits to seamless Google Calendar syncing."
        />
        <Reveal>
          <div className="mx-auto mb-6 flex max-w-4xl flex-wrap justify-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#111827]/70 p-2" role="group" aria-label="Choose a screen">
            {UI_SCREENS.map((screen, idx) => {
              const isActive = activeScreenIndex === idx;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setActiveScreenIndex(idx)}
                  aria-pressed={isActive}
                  className={`flex-1 min-w-[160px] rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                      : 'text-slate-600 dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {screen.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-[#0B1020] shadow-2xl">
            <div className="flex items-center gap-3 border-b border-white/10 bg-[#111a33] px-4 sm:px-6 py-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              </div>
              <span className="truncate text-[11px] font-mono-tech text-slate-400">{DEMO_URL}</span>
              <span className="ml-auto hidden sm:inline shrink-0 text-[10px] font-bold uppercase tracking-wider text-cyan-400">{activeScreen.badge}</span>
            </div>
            <div className="flex items-center justify-center p-2 sm:p-4 lg:p-6">
              <img
                key={activeScreen.src}
                src={activeScreen.src}
                alt={activeScreen.alt}
                className="w-full h-auto max-h-[820px] object-contain rounded-lg border border-slate-800/80"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="border-t border-slate-800 bg-[#0F172A] p-6 text-slate-300">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="max-w-3xl">
                  <p className="flex items-center gap-2 text-xs font-bold text-cyan-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
                    {activeScreen.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{activeScreen.description}</p>
                </div>
                <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300">
                  Launch in Live Environment <span aria-hidden="true">↗</span>
                </a>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2 border-t border-slate-800 pt-4">
                {activeScreen.features.map((feat) => (
                  <li key={feat} className="rounded-full border border-slate-700/60 bg-slate-800/80 px-3 py-1 text-xs text-slate-300">✓ {feat}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ENTERPRISE READINESS */}
      <Section labelledBy="hire-ready">
        <SectionHeading
          id="hire-ready"
          pill="Enterprise readiness"
          title="Security, Data Isolation &"
          accent="Zero Latency"
          lead="Engineered specifically for corporate compliance, confidential hiring data protection, and low-latency global candidate experience."
        />
        <CardGrid cols={3}>
          {READINESS.map((r) => (
            <Reveal key={r.title}>
              <IconCard
                icon={r.icon}
                tone="emerald"
                title={r.title}
                body={
                  <>
                    <p>{r.body}</p>
                    <p className="mt-5 border-t border-slate-200 dark:border-slate-800 pt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-600 dark:text-emerald-400">{r.footer}</p>
                  </>
                }
              />
            </Reveal>
          ))}
        </CardGrid>
      </Section>

      <WorksWellWith current="ai-hiring-agent" navigate={navigate} />

      <FinalCta
        icon="user-check"
        title="Ready to eliminate screening bottlenecks"
        accent="in your organization?"
        lead="Test the live recruitment demo immediately or schedule a consultation with the Websoul engineering practice to build custom AI voice agents, computer vision proctoring, or Google Cloud workflow automations tailored to your business."
        primary={launchDemo}
        secondary={{ label: 'Book an Automation Strategy Call', href: BOOKING_URL, external: true }}
        checks={['No Login Required for Demo', 'Real-Time Voice & Vision', 'Production Deployed']}
      />
    </CaseStudyShell>
  );
}
