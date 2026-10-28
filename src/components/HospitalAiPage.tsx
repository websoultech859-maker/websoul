import React, { useEffect, useRef, useState } from 'react';

const BOOKING_URL = 'https://websoul.trafft.com';
const IMG = '/automations/hospital-ai';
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
        <img src={src} alt={alt} loading="lazy" decoding="async" width={1440} height={900} className="block w-full h-auto" />
      </div>
      <figcaption className="mt-3 text-sm text-[#475569] dark:text-slate-400">{caption}</figcaption>
    </figure>
  );
}

function Phone({ src, alt, caption, width, height }: { src: string; alt: string; caption: string; width: number; height: number }) {
  return (
    <figure className="min-w-0 mx-auto w-full max-w-[340px]">
      <div className="rounded-[2rem] border-[10px] border-[#0B192C] dark:border-slate-700 bg-[#0B192C] shadow-xl overflow-hidden">
        <img src={src} alt={alt} loading="lazy" decoding="async" width={width} height={height} className="block w-full h-auto" />
      </div>
      <figcaption className="mt-3 text-sm text-center text-[#475569] dark:text-slate-400">{caption}</figcaption>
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
  { value: '24/7', label: 'patient replies', note: 'on WhatsApp, or SMS for US practices' },
  { value: '57 / 57', label: 'end-to-end checks passed', note: 'in a real browser, on a new and an upgraded database, Oct 2026' },
  { value: '2', label: 'reminders per visit', note: 'a day before and 2 hours before; each can be switched off' },
  { value: '0', label: 'cross-clinic reads', note: 'in every isolation attack we ran' },
];

const problems = [
  {
    title: 'Messages arrive after the desk closes',
    body: 'Patients message at night and on weekends. If nobody answers within minutes, many book with the next clinic that does.',
  },
  {
    title: 'Missed appointments leave empty slots',
    body: 'Patients forget, and there is rarely time to call everyone the day before. Each no-show is a slot another patient could have used.',
  },
  {
    title: 'The front desk lives on the phone',
    body: 'Which doctor is in today, what the fee is, whether a report is ready: the same questions, all day, while patients wait at the counter.',
  },
  {
    title: 'Unhappy patients go straight to Google',
    body: 'Without asking for feedback after every visit, a clinic hears about a bad experience only when it shows up as a public review.',
  },
];

const steps = [
  { name: 'Find the clinic', detail: 'From the WhatsApp or SMS number the patient wrote to, so one system can serve many clinics without mixing their data' },
  { name: 'Use the real schedule', detail: 'That clinic\'s doctors, fees, sittings, leave and booked slots; it never invents a doctor or a time' },
  { name: 'Confirm, then act', detail: 'Repeats the doctor, date and time and waits for a clear yes before booking, moving or cancelling' },
  { name: 'Hand to a person', detail: 'Complaints, billing, anything clinical and every possible emergency go to staff, marked urgent where needed' },
];

const features = [
  { title: 'Booking by chat', body: 'Patients see free times for the right doctor and book, move or cancel in a few messages, in the language they write in.' },
  { title: 'Reminders', body: 'An automatic message a day before and 2 hours before each visit. Patients can reply to move or cancel, which frees the slot.' },
  { title: 'Ratings and reviews', body: 'After the visit the patient rates it 1 to 5. A 4 or 5 gets the clinic\'s Google review link; a 1 to 3 gets an apology and alerts the clinic.' },
  { title: 'Real clinic schedules', body: 'Up to three sittings a day per doctor (morning and evening OPD), leave days and clinic holidays. Patients are never offered those times.' },
  { title: 'Lab report notices', body: 'When the lab system sends a report, the patient is told it is ready and critical results alert the clinic at once. Results never go in the chat.' },
  { title: 'WhatsApp or SMS', body: 'Pakistan runs on WhatsApp; US practices can add a text-message number. Each patient is messaged on the channel they use, and STOP is respected.' },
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

const safety = [
  { title: 'Never medical advice', body: 'The assistant does not diagnose, suggest medicines or explain results. It says that is for the doctor and offers to book.' },
  { title: 'Emergencies go to a person', body: 'Chest pain, breathing trouble, heavy bleeding and similar messages get an instruction to seek emergency care and an urgent alert to the clinic.' },
  { title: 'Each clinic\'s data kept apart', body: 'Every record carries its clinic, links between records cannot cross clinics, and staff can only read their own clinic.' },
  { title: 'Secrets handled carefully', body: 'Clinic WhatsApp tokens are encrypted, lab-system secrets are stored only as a fingerprint, and every webhook is signature-checked.' },
];

const audiences = [
  { title: 'Private clinics in Pakistan', body: 'Multi-doctor clinics and small hospitals with busy OPDs, where patients already message on WhatsApp in English or Urdu.' },
  { title: 'Specialist practices', body: 'Dental, skin, gynae, paediatrics, eye, physiotherapy and fertility clinics that run on appointments.' },
  { title: 'Independent US practices', body: 'Family, pediatric, dental and urgent-care practices, on WhatsApp for Spanish-speaking patients and SMS for everyone else.' },
  { title: 'Clinic groups', body: 'Each clinic has its own number, schedule, staff and settings, and the operator sees every clinic\'s health and usage in one console.' },
];

const faqs = [
  { q: 'Does the assistant give medical advice?', a: 'No. It answers questions about doctors, timings, fees, appointments and reports, and passes anything clinical to the clinic\'s staff.' },
  { q: 'Do patients need to install anything?', a: 'No. Patients write to the clinic\'s WhatsApp number, or text its SMS number, exactly as they would message a person.' },
  { q: 'Which languages does it speak?', a: 'It replies in the language the patient writes in, including English, Urdu and Spanish. Reminder templates use one language per clinic once Meta approves them.' },
  { q: 'What about HIPAA for US practices?', a: 'US practices get a separate setup in which every provider holding patient data signs a Business Associate Agreement, and we sign one with the practice before any patient data flows. Meta does not sign one for WhatsApp, so patients opt in to WhatsApp in writing.' },
  { q: 'Can it connect to our practice software?', a: 'Not yet. It runs on its own schedule and dashboard today. Integration with a hospital or practice system can be quoted as a separate project.' },
  { q: 'Who can see our patients\' information?', a: 'Your own staff, through their logins, and the Websoul team operating the service. Our owner console shows health and billing, never patient details.' },
];

const stack = ['n8n (self-hosted)', 'WhatsApp Cloud API', 'Twilio SMS', 'Google Gemini', 'Supabase Postgres', 'Row-level security', 'Next.js dashboard', 'Vercel', 'AWS'];

export function HospitalAiPage({ navigate }: { navigate: (page: any, id?: number) => void }) {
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
              <Eyebrow>Product build · Healthcare</Eyebrow>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#0B192C] dark:text-white tracking-tight leading-[1.08]" style={heading}>
                A clinic front desk that answers every patient, day and night.
              </h1>
              <p className="mt-6 text-base sm:text-lg leading-8 text-[#475569] dark:text-slate-400">
                Hospital AI is the assistant and dashboard we built for clinics. Patients message the clinic on WhatsApp or by text; the
                assistant books, moves and cancels appointments from the clinic&apos;s real schedule, reminds patients before the visit and
                asks for a rating after it. Anything it should not handle goes to a person at the front desk.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0B192C] dark:bg-blue-600 hover:bg-[#1E3A8A] dark:hover:bg-blue-500 text-white font-semibold rounded-xl px-6 py-3.5 transition-colors"
                  style={heading}
                >
                  Book a free demo →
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
                src={`${IMG}/dashboard-today.webp`}
                alt="Demo data. Clinic dashboard Today page: a needs-attention list with an urgent handoff, a critical lab report and a low rating, above the day sheet for four doctors"
                caption="The clinic's Today page: what needs a person now, and every doctor's day."
                url="clinic-desk/today"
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
        <section className="py-16 sm:py-24" aria-labelledby="hai-problem">
          <Reveal>
            <div id="hai-problem">
              <SectionTitle
                eyebrow="The problem"
                title="Patients message when the clinic is busy, or closed."
                lead="Most clinics already get bookings on WhatsApp, answered by whoever has a free hand. It works until the queue builds, the desk goes home, or a patient forgets the visit."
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
        <section id="how-it-works" className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800 scroll-mt-24" aria-labelledby="hai-how">
          <Reveal>
            <div id="hai-how">
              <SectionTitle
                eyebrow="How it works"
                title="From a patient's message to a booked slot on the desk's screen."
                lead="Every message goes through the same four steps. The patient gets an answer in seconds, and the front desk sees the result on the dashboard straight away."
              />
            </div>
          </Reveal>
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.5fr_auto_1fr] gap-4 lg:gap-3 items-stretch">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 sm:p-5 bg-[#F8FAFC] dark:bg-slate-800/40">
                <h3 className="text-xs font-mono-tech uppercase tracking-widest text-[#64748B] dark:text-slate-400 mb-3">Patient</h3>
                <ul className="space-y-2.5">
                  {[
                    ['WhatsApp', 'Pakistan and the US'],
                    ['SMS', 'US practices, by Twilio'],
                    ['Lab system', 'Reports posted securely'],
                  ].map(([n, d]) => (
                    <li key={n} className="rounded-lg bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3 py-2.5">
                      <span className="block text-sm font-semibold text-[#0B192C] dark:text-white">{n}</span>
                      <span className="block text-xs text-[#64748B] dark:text-slate-400">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-center text-blue-600 dark:text-blue-400" aria-hidden="true">
                <span className="text-2xl lg:rotate-0 rotate-90">→</span>
              </div>
              <div className="rounded-xl border-2 border-blue-600/70 dark:border-blue-500/70 p-4 sm:p-5 bg-blue-50/60 dark:bg-blue-500/10">
                <h3 className="text-xs font-mono-tech uppercase tracking-widest text-blue-700 dark:text-blue-300 mb-3">The assistant</h3>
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
                <h3 className="text-xs font-mono-tech uppercase tracking-widest text-[#64748B] dark:text-slate-400 mb-3">Clinic</h3>
                <ul className="space-y-2.5">
                  {[
                    ['Dashboard', 'Bookings, handoffs, reports, ratings'],
                    ['Email alerts', 'Urgent handoffs and critical reports'],
                    ['Owner console', 'Every clinic\'s health and billing'],
                  ].map(([n, d]) => (
                    <li key={n} className="rounded-lg bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3 py-2.5">
                      <span className="block text-sm font-semibold text-[#0B192C] dark:text-white">{n}</span>
                      <span className="block text-xs text-[#64748B] dark:text-slate-400">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-8 max-w-3xl mx-auto">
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
        </section>

        {/* FEATURES */}
        <section className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800" aria-labelledby="hai-features">
          <Reveal>
            <div id="hai-features">
              <SectionTitle eyebrow="What it does" title="The jobs a busy front desk never has time for." />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 50}>
                <div className="h-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-[#0B192C] dark:text-white" style={heading}>{f.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#475569] dark:text-slate-400">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* DASHBOARD */}
        <section className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800" aria-labelledby="hai-dashboard">
          <Reveal>
            <div id="hai-dashboard">
              <SectionTitle
                eyebrow="The dashboard"
                title="The desk sees everything the assistant did."
                lead="Every booking, handoff, report and rating lands on one dashboard, and every change the desk makes there messages the patient automatically. The screenshots below use demo data."
              />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
            <Reveal>
              <Screenshot
                src={`${IMG}/doctor-week.webp`}
                alt="Doctor editor with a weekly schedule: Monday has a morning sitting 9 to 1 and an evening sitting 5 to 9, other weekdays 9 to 5, Sunday off"
                caption="Doctors: each doctor's week, with morning and evening sittings. Leave and holidays are added the same way."
                url="clinic-desk/doctors"
              />
            </Reveal>
            <Reveal delay={80}>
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
        </section>

        {/* PROOF */}
        <section className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800" aria-labelledby="hai-proof">
          <Reveal>
            <div id="hai-proof">
              <SectionTitle
                eyebrow="Tested, not promised"
                title="57 end-to-end checks in a real browser. 57 passed."
                lead="Each check drives the real dashboard against a real database: staff workflows, the owner console, and deliberate attempts to reach another clinic's data. The same checks run on a fresh database and on one upgraded from the first version. Every path of the messaging workflow was run with sample data."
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

        {/* SAFETY */}
        <section className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800" aria-labelledby="hai-safety">
          <Reveal>
            <div id="hai-safety">
              <SectionTitle eyebrow="Safety and privacy" title="Patient messages are sensitive. The system is built that way." />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {safety.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <div className="h-full rounded-xl border border-slate-200 dark:border-slate-700 p-5 sm:p-6 bg-[#F8FAFC] dark:bg-slate-800/40">
                  <h3 className="text-lg font-bold text-[#0B192C] dark:text-white" style={heading}>{s.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#475569] dark:text-slate-400">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* AUDIENCE */}
        <section className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800" aria-labelledby="hai-audience">
          <Reveal>
            <div id="hai-audience">
              <SectionTitle eyebrow="Who it's for" title="Clinics that run on appointments." />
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
        <section id="pricing" className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800 scroll-mt-24" aria-labelledby="hai-pricing">
          <Reveal>
            <div id="hai-pricing">
              <SectionTitle
                eyebrow="Pricing"
                title="A flat monthly plan, sized by your clinic."
                lead="Plans are set by the number of appointments and assistant replies a month. A one-time setup fee covers connecting your number, entering your doctors' schedules and training your staff."
              />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl">
            {[
              {
                name: 'Clinics in Pakistan',
                price: 'From PKR 17,999',
                setup: 'Setup from PKR 30,000',
                points: ['WhatsApp assistant, reminders and ratings', 'Dashboard and staff logins', 'Monthly billing, 14-day trial', 'WhatsApp message fees are billed by Meta to the clinic'],
              },
              {
                name: 'Practices in the US',
                price: 'From USD 349',
                setup: 'Setup from USD 1,000 · 12-month agreement',
                points: ['WhatsApp and SMS, English and Spanish', 'Message fees included up to the plan limits', 'Dashboard and staff logins', 'HIPAA setup and BAA arranged before go-live'],
              },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i * 70}>
                <div className="h-full flex flex-col rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40">
                  <h3 className="text-xl font-bold text-[#0B192C] dark:text-white" style={heading}>{p.name}</h3>
                  <p className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-bold text-[#0B192C] dark:text-white" style={heading}>{p.price}</span>
                    <span className="text-sm text-[#64748B] dark:text-slate-400">/ month</span>
                  </p>
                  <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">{p.setup}</p>
                  <ul className="mt-6 space-y-2.5 flex-1">
                    {p.points.map((f) => (
                      <li key={f} className="flex gap-2 text-sm text-[#334155] dark:text-slate-300"><Check />{f}</li>
                    ))}
                  </ul>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold transition-colors border border-slate-300 dark:border-slate-600 text-[#0B192C] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800"
                    style={heading}
                  >
                    Book a demo
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#64748B] dark:text-slate-500">Prices exclude taxes. Your exact plan and setup fee are confirmed in a written quote after a short call.</p>
        </section>

        {/* FAQ */}
        <section className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800" aria-labelledby="hai-faq">
          <Reveal>
            <div id="hai-faq">
              <SectionTitle eyebrow="Questions" title="What clinics ask first." />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 max-w-5xl">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-base font-bold text-[#0B192C] dark:text-white" style={heading}>{f.q}</h3>
                <p className="mt-2 text-sm leading-7 text-[#475569] dark:text-slate-400">
                  {f.a}
                  {f.q.startsWith('Who can see') ? (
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
                See it with your own doctors.
              </h2>
              <p className="mt-4 max-w-2xl text-slate-300 leading-7">
                On a 15-minute call we load your doctors and timings into a demo clinic, book an appointment by WhatsApp from your phone, and
                show you what your front desk would see.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-500 px-6 py-3.5 font-semibold transition-colors"
                  style={heading}
                >
                  Book a free demo →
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
