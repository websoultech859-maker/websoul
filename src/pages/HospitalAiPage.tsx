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
  Screenshot,
  Phone,
  PlanCard,
  FaqList,
  TagList,
  WorksWellWith,
  FinalCta,
  internalCta,
} from '../components/caseStudy/CaseStudyKit';

const IMG = '/automations/hospital-ai';

const keyFacts = [
  { value: '24/7', label: 'patient replies', note: 'on WhatsApp or SMS' },
  { value: '57 / 57', label: 'end-to-end checks passed', note: 'in a real browser, on a new and an upgraded database, Oct 2026' },
  { value: '2', label: 'reminders per visit', note: 'a day before and 2 hours before; each can be switched off' },
  { value: '0', label: 'cross-clinic reads', note: 'in every isolation attack we ran' },
];

const problems: { icon: LucideIconName; title: string; body: string }[] = [
  {
    icon: 'message-square',
    title: 'Messages arrive after the desk closes',
    body: 'Patients message at night and on weekends. If nobody answers within minutes, many book with the next clinic that does.',
  },
  {
    icon: 'calendar-clock',
    title: 'Missed appointments leave empty slots',
    body: 'Patients forget, and there is rarely time to call everyone the day before. Each no-show is a slot another patient could have used.',
  },
  {
    icon: 'phone-call',
    title: 'The front desk lives on the phone',
    body: 'Which doctor is in today, what the fee is, whether a report is ready: the same questions, all day, while patients wait at the counter.',
  },
  {
    icon: 'trending-up',
    title: 'Unhappy patients go straight to Google',
    body: 'Without asking for feedback after every visit, a clinic hears about a bad experience only when it shows up as a public review.',
  },
];

const steps: { icon: LucideIconName; tag: string; name: string; detail: string }[] = [
  { icon: 'search-code', tag: 'Routing', name: 'Find the clinic', detail: 'From the WhatsApp or SMS number the patient wrote to, so one system can serve many clinics without mixing their data' },
  { icon: 'calendar-check', tag: 'Live schedule', name: 'Use the real schedule', detail: 'That clinic\'s doctors, fees, sittings, leave and booked slots; it never invents a doctor or a time' },
  { icon: 'check-circle', tag: 'Confirmation', name: 'Confirm, then act', detail: 'Repeats the doctor, date and time and waits for a clear yes before booking, moving or cancelling' },
  { icon: 'users', tag: 'Human handoff', name: 'Hand to a person', detail: 'Complaints, billing, anything clinical and every possible emergency go to staff, marked urgent where needed' },
];

const patientSide = [
  { name: 'WhatsApp', detail: 'UK patients' },
  { name: 'SMS', detail: 'UK mobile numbers, by Twilio' },
  { name: 'Lab system', detail: 'Reports posted securely' },
];

const clinicSide = [
  { name: 'Dashboard', detail: 'Bookings, handoffs, reports, ratings' },
  { name: 'Email alerts', detail: 'Urgent handoffs and critical reports' },
  { name: 'Owner console', detail: 'Every clinic\'s health and billing' },
];

const features: { icon: LucideIconName; title: string; body: string }[] = [
  { icon: 'message-square', title: 'Booking by chat', body: 'Patients see free times for the right doctor and book, move or cancel in a few messages, in the language they write in.' },
  { icon: 'calendar-clock', title: 'Reminders', body: 'An automatic message a day before and 2 hours before each visit. Patients can reply to move or cancel, which frees the slot.' },
  { icon: 'trending-up', title: 'Ratings and reviews', body: 'After the visit the patient rates it 1 to 5. A 4 or 5 gets the clinic\'s Google review link; a 1 to 3 gets an apology and alerts the clinic.' },
  { icon: 'calendar-check', title: 'Real clinic schedules', body: 'Up to three sittings a day per doctor (for example morning and evening clinics), leave days and clinic holidays. Patients are never offered those times.' },
  { icon: 'file-scan', title: 'Lab report notices', body: 'When the lab system sends a report, the patient is told it is ready and critical results alert the clinic at once. Results never go in the chat.' },
  { icon: 'smartphone', title: 'WhatsApp or SMS', body: 'Most UK patients already use WhatsApp, and SMS covers everyone else. Each patient is messaged on the channel they use, and STOP is respected.' },
];

const proofs = [
  { title: 'A second clinic\'s admin signs in', result: 'Sees only their own clinic', body: 'Patients, visits, doctors and staff of every other clinic stay invisible, enforced by the database rather than the screen.' },
  { title: 'Actions replayed with another clinic\'s IDs', result: 'Refused', body: 'Every change is checked on the server against the signed-in person\'s clinic, so a copied request cannot touch someone else\'s data.' },
  { title: 'Direct database calls with a staff login', result: 'Only that clinic\'s rows', body: 'Row-level security and clinic-scoped keys mean even a hand-crafted request returns nothing from other clinics.' },
  { title: 'Unsigned WhatsApp or SMS webhook', result: 'Rejected (401 / 403)', body: 'Messages are accepted only with a valid Meta or Twilio signature. Checked against the live system after release.' },
  { title: 'Booking on a doctor\'s day off', result: 'Never offered', body: 'Leave, clinic holidays and the gap between two sittings are excluded, and the patient is not told the private reason.' },
  { title: 'A clinic stops paying', result: 'Paused, nothing deleted', body: 'Staff see a paused screen and patients get one message a day asking them to call the clinic, until payment is recorded.' },
];

const testAreas = ['Booking', 'Rescheduling', 'Reminders', 'Ratings', 'Handoffs', 'Leave and sittings', 'SMS channel', 'Staff roles', 'Clinic isolation', 'Owner console', 'Password reset', 'Accessibility'];

const safety: { icon: LucideIconName; title: string; body: string }[] = [
  { icon: 'shield-check', title: 'Never medical advice', body: 'The assistant does not diagnose, suggest medicines or explain results. It says that is for the doctor and offers to book.' },
  { icon: 'zap', title: 'Emergencies go to a person', body: 'Chest pain, breathing trouble, heavy bleeding and similar messages get an instruction to seek emergency care and an urgent alert to the clinic.' },
  { icon: 'database', title: 'Each clinic\'s data kept apart', body: 'Every record carries its clinic, links between records cannot cross clinics, and staff can only read their own clinic.' },
  { icon: 'cog', title: 'Secrets handled carefully', body: 'Clinic WhatsApp tokens are encrypted, lab-system secrets are stored only as a fingerprint, and every webhook is signature-checked.' },
];

const audiences: { icon: LucideIconName; title: string; body: string }[] = [
  { icon: 'door-open', title: 'Independent UK clinics', body: 'Private GP, dental, physiotherapy and specialist clinics with busy appointment books, where patients would rather message than phone.' },
  { icon: 'briefcase', title: 'Specialist practices', body: 'Dental, skin, gynae, paediatrics, eye, physiotherapy and fertility clinics that run on appointments.' },
  { icon: 'boxes', title: 'Clinic groups', body: 'Each clinic has its own number, schedule, staff and settings, and the operator sees every clinic\'s health and usage in one console.' },
];

const faqs = [
  { q: 'Does the assistant give medical advice?', a: 'No. It answers questions about doctors, timings, fees, appointments and reports, and passes anything clinical to the clinic\'s staff.' },
  { q: 'Do patients need to install anything?', a: 'No. Patients write to the clinic\'s WhatsApp number, or text its SMS number, exactly as they would message a person.' },
  { q: 'Which languages does it speak?', a: 'It replies in the language the patient writes in. Reminder templates use one language per clinic once Meta approves them.' },
  { q: 'Can it connect to our practice software?', a: 'Not yet. It runs on its own schedule and dashboard today. Integration with a hospital or practice system can be quoted as a separate project.' },
  { q: 'Who can see our patients\' information?', a: 'Your own staff, through their logins, and the Websoul team operating the service. Our owner console shows health and billing, never patient details.' },
];

const stack = ['n8n (self-hosted)', 'WhatsApp Cloud API', 'Twilio SMS', 'Google Gemini', 'Supabase Postgres', 'Row-level security', 'Next.js dashboard', 'Vercel', 'AWS'];

const bookDemo = { label: 'Book a free demo', href: BOOKING_URL, external: true };

const heroDemo: HeroDemoData = {
  kind: 'chat',
  title: 'City Care Clinic',
  status: '● AI assistant on WhatsApp',
  messages: [
    { from: 'u', text: 'Hi, I need a heart doctor tomorrow', meta: '9:41 pm' },
    { from: 'b', text: 'Dr. Mitchell (Cardiology) is free at 10:00, 11:30 or 2:00. Which suits you?', meta: '9:41 pm · replied in seconds' },
    { from: 'u', text: '11:30', meta: '9:42 pm' },
    { from: 'b', text: 'To confirm: Dr. Mitchell, Thursday 11:30. Shall I book it?', meta: '9:42 pm' },
    { from: 'u', text: 'Yes please', meta: '9:42 pm' },
    { from: 'b', text: "Booked ✅ I'll remind you a day before and 2 hours before.", meta: '9:42 pm' },
  ],
  toasts: [
    { icon: 'message-square', title: 'Patient message answered', sub: 'after the desk closed', tone: 'emerald' },
    { icon: 'calendar-check', title: 'Booked: Thu 11:30', sub: "on the desk's dashboard", tone: 'indigo' },
    { icon: 'calendar-clock', title: 'Reminders scheduled', sub: 'a day before and 2 hours before', tone: 'amber' },
  ],
};

const calc: CalculatorConfig = {
  title: 'What are unanswered patient messages',
  accent: 'costing you?',
  lead: 'Move the sliders to match your clinic. It takes 20 seconds.',
  inputs: [
    { id: 'messages', label: 'Patient messages per month', min: 50, max: 2000, step: 50, default: 300 },
    { id: 'missed', label: '% not answered quickly (busy or closed)', min: 5, max: 80, step: 5, default: 30, unit: 'percent' },
    { id: 'book', label: '% of answered patients who book', min: 10, max: 90, step: 5, default: 40, unit: 'percent' },
    { id: 'value', label: 'Average visit value', min: 20, max: 500, step: 10, default: 80, unit: 'money' },
  ],
  compute: (v) => {
    const lost = v.messages * (v.missed / 100) * (v.book / 100);
    const monthly = lost * v.value;
    return {
      label: 'Estimated revenue lost to unanswered messages per year',
      yearly: monthly * 12,
      monthly,
      count: lost * 12,
      sub: '{month} every month · {count} patients lost a year',
      recover: 'Answer just half of those messages and you gain {half} a year.',
      tone: 'loss',
    };
  },
  cta: { label: 'Book a free demo', href: BOOKING_URL, external: true },
  footnote: "Estimate based on your slider values. On the demo call we replace it with your clinic's real numbers.",
};

export function HospitalAiPage({ navigate }: { navigate: (page: any, id?: number) => void }) {
  return (
    <CaseStudyShell>
      <CaseStudyHero
        navigate={navigate}
        crumb="Hospital AI"
        badge="Product build · Healthcare"
        title="A clinic front desk that answers every patient,"
        accent="day and night."
        lead={
          <p>
            Hospital AI is the assistant and dashboard we built for clinics. Patients message the clinic on WhatsApp or by text; the
            assistant books, moves and cancels appointments from the clinic&apos;s real schedule, reminds patients before the visit and
            asks for a rating after it. Anything it should not handle goes to a person at the front desk.
          </p>
        }
        primary={bookDemo}
        secondary={{ label: 'See how it works', href: '#how-it-works' }}
        checks={['24/7 patient replies', 'Books from the real schedule', 'Hands off to a person']}
        demo={heroDemo}
      />

      {/* PROBLEM */}
      <Section labelledBy="hai-problem">
        <SectionHeading
          id="hai-problem"
          pill="The problem"
          title="Patients message when the clinic is busy,"
          accent="or closed."
          lead="Most clinics already get bookings on WhatsApp, answered by whoever has a free hand. It works until the queue builds, the desk goes home, or a patient forgets the visit."
        />
        <CardGrid cols={4}>
          {problems.map((p) => (
            <Reveal key={p.title}>
              <IconCard icon={p.icon} tone="rose" title={p.title} body={p.body} />
            </Reveal>
          ))}
        </CardGrid>
      </Section>

      {/* HOW IT WORKS */}
      <Section id="how-it-works" labelledBy="hai-how">
        <SectionHeading
          id="hai-how"
          pill="How it works"
          title="From a patient's message to a booked slot"
          accent="on the desk's screen."
          lead="Every message goes through the same four steps. The patient gets an answer in seconds, and the front desk sees the result on the dashboard straight away."
        />
        <CardGrid cols={4}>
          {steps.map((s, i) => (
            <Reveal key={s.name}>
              <StepCard n={i + 1} icon={s.icon} title={s.name} tag={s.tag} body={s.detail} />
            </Reveal>
          ))}
        </CardGrid>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <Reveal>
            <ListCard icon="smartphone" tone="cyan" title="Patient" items={patientSide} />
          </Reveal>
          <Reveal>
            <ListCard icon="layout-dashboard" tone="emerald" title="Clinic" items={clinicSide} />
          </Reveal>
        </div>
        <Reveal>
          <div className="mt-14 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-8 max-w-3xl mx-auto">
            <Phone
              src={`${IMG}/chat-book.webp`}
              alt="Example WhatsApp conversation: a patient asks for a heart doctor tomorrow, gets four free times, picks 11:30, confirms, and is booked with reminders promised"
              caption="Booking in under a minute (example)."
              width={800}
              height={1246}
            />
            <Phone
              src={`${IMG}/chat-after.webp`}
              alt="Example WhatsApp conversation: a reminder before the visit, then a rating request after it; the patient rates 5 and receives the clinic's review link"
              caption="Reminder before, rating after (example)."
              width={800}
              height={1112}
            />
          </div>
        </Reveal>
      </Section>

      <Calculator config={calc} />

      {/* RESULTS + PROOF */}
      <Section labelledBy="hai-proof">
        <SectionHeading
          id="hai-proof"
          pill="Tested, not promised"
          title="57 end-to-end checks in a real browser."
          accent="57 passed."
          lead="Each check drives the real dashboard against a real database: staff workflows, the owner console, and deliberate attempts to reach another clinic's data. The same checks run on a fresh database and on one upgraded from the first version. Every path of the messaging workflow was run with sample data."
        />
        <ResultsPanel
          eyebrow="Results"
          title="What the clinic gets, in numbers."
          body={<TagList items={testAreas} label="Areas covered by the checks" />}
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

      {/* FEATURES */}
      <Section labelledBy="hai-features">
        <SectionHeading id="hai-features" pill="What it does" title="The jobs a busy front desk" accent="never has time for." />
        <CardGrid cols={3}>
          {features.map((f) => (
            <Reveal key={f.title}>
              <IconCard icon={f.icon} tone="blue" title={f.title} body={f.body} />
            </Reveal>
          ))}
        </CardGrid>
      </Section>

      {/* DASHBOARD */}
      <Section labelledBy="hai-dashboard">
        <SectionHeading
          id="hai-dashboard"
          pill="The dashboard"
          title="The desk sees everything"
          accent="the assistant did."
          lead="Every booking, handoff, report and rating lands on one dashboard, and every change the desk makes there messages the patient automatically. The screenshots below use demo data."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Reveal className="lg:col-span-2">
            <Screenshot
              src={`${IMG}/dashboard-today.webp`}
              alt="Demo data. Clinic dashboard Today page: a needs-attention list with an urgent handoff, a critical lab report and a low rating, above the day sheet for four doctors"
              caption="The clinic's Today page: what needs a person now, and every doctor's day."
              url="clinic-desk/today"
            />
          </Reveal>
          <Reveal>
            <Screenshot
              src={`${IMG}/doctor-week.webp`}
              alt="Doctor editor with a weekly schedule: Monday has a morning sitting 9 to 1 and an evening sitting 5 to 9, other weekdays 9 to 5, Sunday off"
              caption="Doctors: each doctor's week, with morning and evening sittings. Leave and holidays are added the same way."
              url="clinic-desk/doctors"
            />
          </Reveal>
          <Reveal>
            <Screenshot
              src={`${IMG}/patient-channel.webp`}
              alt="Patient page showing the patient's upcoming visit, visit history and a critical lab report, with a Messages by selector set to SMS"
              caption="Patients: history, reports and handoffs, and whether this patient is messaged by WhatsApp or SMS."
              url="clinic-desk/patients"
            />
          </Reveal>
          <Reveal className="lg:col-span-2">
            <Screenshot
              src={`${IMG}/owner-console.webp`}
              alt="Owner console listing clinics with revenue, payment status, channels, usage this month against the plan, and alerts such as an overdue payment and the automation not checking in"
              caption="Owner console: every clinic's payments, usage against its plan and health, including an alert when the automation stops checking in. No patient data is shown here."
              url="clinic-desk/operator"
            />
          </Reveal>
        </div>
      </Section>

      {/* SAFETY */}
      <Section labelledBy="hai-safety">
        <SectionHeading id="hai-safety" pill="Safety and privacy" title="Patient messages are sensitive." accent="The system is built that way." />
        <CardGrid cols={4}>
          {safety.map((s) => (
            <Reveal key={s.title}>
              <IconCard icon={s.icon} tone="emerald" title={s.title} body={s.body} />
            </Reveal>
          ))}
        </CardGrid>
      </Section>

      {/* AUDIENCE */}
      <Section labelledBy="hai-audience">
        <SectionHeading id="hai-audience" pill="Who it's for" title="Clinics that run on" accent="appointments." />
        <CardGrid cols={3}>
          {audiences.map((a) => (
            <Reveal key={a.title}>
              <IconCard icon={a.icon} tone="cyan" title={a.title} body={a.body} />
            </Reveal>
          ))}
        </CardGrid>
      </Section>

      {/* PRICING */}
      <Section id="pricing" labelledBy="hai-pricing">
        <SectionHeading
          id="hai-pricing"
          pill="Pricing"
          title="A flat monthly plan,"
          accent="sized by your clinic."
          lead="Plans are set by the number of appointments and assistant replies a month. A one-time setup fee covers connecting your number, entering your doctors' schedules and training your staff."
        />
        <Reveal className="mx-auto max-w-md">
          <PlanCard
            name="UK clinics"
            price="From £549"
            setup="Setup from £1,495"
            points={['WhatsApp and SMS assistant, reminders and ratings', 'Up to 400 appointments and 300 SMS a month', 'Dashboard and staff logins', 'Prices exclude VAT; WhatsApp message fees are billed by Meta to the clinic']}
            featured
            cta={{ label: 'Book a demo', href: BOOKING_URL, external: true }}
          />
        </Reveal>
        <p className="mt-5 text-center text-xs text-[#64748B] dark:text-slate-500">Prices exclude taxes. Your exact plan and setup fee are confirmed in a written quote after a short call.</p>
      </Section>

      {/* FAQ */}
      <Section labelledBy="hai-faq">
        <SectionHeading id="hai-faq" pill="FAQ" title="What clinics" accent="ask first." />
        <FaqList
          items={faqs.map((f) => ({
            q: f.q,
            a: f.q.startsWith('Who can see') ? (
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

      <WorksWellWith current="hospital-ai" navigate={navigate} />

      <FinalCta
        icon="calendar-check"
        title="See it with"
        accent="your own doctors."
        lead="On a 15-minute call we load your doctors and timings into a demo clinic, book an appointment by WhatsApp from your phone, and show you what your front desk would see."
        primary={bookDemo}
        secondary={internalCta('Send us a message', 'contact', navigate)}
        checks={['15-minute call', 'Your doctors and timings', 'Book by WhatsApp from your phone']}
      />
    </CaseStudyShell>
  );
}
