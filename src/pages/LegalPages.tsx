import React, { useEffect, useState } from 'react';
import { pathFor, linkClick } from '../lib/links';
import { GA_MEASUREMENT_ID } from '../lib/analytics';

const EFFECTIVE_DATE = 'October 29, 2026';
const EMAIL = 'contact@websoul.tech';
const ADDRESS = '3 Fir Street, Bury BL9 7QG, United Kingdom';
const heading = { fontFamily: "'Space Grotesk', sans-serif" };
export const ANALYTICS_PREF_KEY = 'websoul_analytics';

type Navigate = (page: any, id?: number) => void;
type Section = { id: string; title: string; body: React.ReactNode };

function Mail() {
  return (
    <a href={`mailto:${EMAIL}`} className="text-blue-700 dark:text-blue-400 underline underline-offset-2">
      {EMAIL}
    </a>
  );
}

function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc pl-5 space-y-2">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function LegalLayout({
  eyebrow,
  title,
  intro,
  sections,
  navigate,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: React.ReactNode;
  sections: Section[];
  navigate: Navigate;
  children?: React.ReactNode;
}) {
  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 bg-white dark:bg-[#0F172A] transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-700 dark:text-cyan-400 font-semibold block mb-3">{eyebrow}</span>
        <h1 className="text-4xl sm:text-5xl font-bold text-[#0B192C] dark:text-white tracking-tight" style={heading}>
          {title}
        </h1>
        <p className="mt-3 text-sm font-mono-tech text-[#64748B] dark:text-slate-500">Effective {EFFECTIVE_DATE}</p>
        <div className="mt-6 text-base leading-8 text-[#334155] dark:text-slate-300">{intro}</div>

        {sections.length > 3 ? (
          <nav aria-label="On this page" className="mt-8 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/50 p-5">
            <p className="text-xs font-mono-tech uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-3">On this page</p>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm list-decimal pl-5">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-[#0B192C] dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        {children}

        <div className="mt-10 space-y-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0B192C] dark:text-white mb-3" style={heading}>
                {sections.length > 3 ? `${i + 1}. ` : ''}
                {s.title}
              </h2>
              <div className="space-y-4 text-[15px] leading-7 text-[#334155] dark:text-slate-300">{s.body}</div>
            </section>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a href={pathFor('privacy')} onClick={linkClick(() => navigate('privacy'))} className="text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white cursor-pointer">Privacy Policy</a>
          <a href={pathFor('terms')} onClick={linkClick(() => navigate('terms'))} className="text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white cursor-pointer">Terms of Service</a>
          <a href={pathFor('data-deletion')} onClick={linkClick(() => navigate('data-deletion'))} className="text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white cursor-pointer">Data deletion</a>
          <a href={pathFor('accessibility')} onClick={linkClick(() => navigate('accessibility'))} className="text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white cursor-pointer">Accessibility</a>
        </div>
      </div>
    </div>
  );
}

function AnalyticsChoice() {
  const [state, setState] = useState<'on' | 'off' | 'signal'>('on');

  useEffect(() => {
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (nav.globalPrivacyControl === true || nav.doNotTrack === '1') {
      setState('signal');
      return;
    }
    try {
      setState(localStorage.getItem(ANALYTICS_PREF_KEY) === 'off' ? 'off' : 'on');
    } catch {
      setState('on');
    }
  }, []);

  const toggle = () => {
    const next = state === 'on' ? 'off' : 'on';
    try {
      if (next === 'off') localStorage.setItem(ANALYTICS_PREF_KEY, 'off');
      else localStorage.removeItem(ANALYTICS_PREF_KEY);
    } catch {
      /* storage blocked: the choice applies to this visit only */
    }
    (window as unknown as Record<string, boolean>)[`ga-disable-${GA_MEASUREMENT_ID}`] = next === 'off';
    setState(next);
  };

  return (
    <div className="mt-8 rounded-xl border border-slate-200 dark:border-slate-700 p-5 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
      <div>
        <p className="font-semibold text-[#0B192C] dark:text-white" style={heading}>Analytics on this browser</p>
        <p className="text-sm text-[#475569] dark:text-slate-400 mt-1">
          {state === 'signal'
            ? 'Off. Your browser sends a Global Privacy Control or Do Not Track signal, so we do not load Google Analytics.'
            : state === 'off'
              ? 'Off. Google Analytics will not load on your next visit or page reload.'
              : 'On. We use Google Analytics to understand which pages are useful.'}
        </p>
      </div>
      {state !== 'signal' ? (
        <button
          type="button"
          onClick={toggle}
          className="shrink-0 rounded-xl px-5 py-2.5 font-semibold border border-slate-300 dark:border-slate-600 text-[#0B192C] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          {state === 'on' ? 'Turn off analytics' : 'Turn analytics back on'}
        </button>
      ) : null}
    </div>
  );
}

export function PrivacyPolicyPage({ navigate }: { navigate: Navigate }) {
  const sections: Section[] = [
    {
      id: 'who-we-are',
      title: 'Who we are',
      body: (
        <>
          <p>
            Websoul ("Websoul", "we", "us") is a web development and automation studio. We build websites, web applications and
            automations, and we run automation services for our clients, such as PayloadPipe (delivering leads from ads and forms to a
            CRM), our AI Hiring Agent (interview scheduling and AI-assisted screening) and Hospital AI (a WhatsApp and SMS appointment
            assistant and dashboard for clinics). Our current automations are listed on our{' '}
            <a
              href={pathFor('automations')}
              onClick={linkClick(() => navigate('automations'))}
              className="text-blue-700 dark:text-blue-400 underline underline-offset-2 cursor-pointer"
            >
              Automations page
            </a>
            .
          </p>
          <p>
            Our team works from United Kingdom. Our correspondence address is {ADDRESS}. You can reach us at <Mail /> or +44 7401 890201.
          </p>
        </>
      ),
    },
    {
      id: 'scope',
      title: 'What this policy covers',
      body: (
        <>
          <p>This policy explains how we handle personal information when you:</p>
          <List
            items={[
              'visit websoul.tech or read our blog;',
              'contact us, book a call, or become a client;',
              'are a lead, customer, job applicant, patient or other contact of one of our clients, and your information passes through an automation we build or run for that client.',
            ]}
          />
          <p>
            In the last case we act as a service provider (a "processor") for our client. The client decides why your information is
            collected and what happens to it, and their privacy policy applies. We only process that information on their instructions.
            This policy covers all of our automations, including ones we add in future; if a new automation uses a new kind of personal
            information, we will update this policy before it goes live.
          </p>
        </>
      ),
    },
    {
      id: 'information',
      title: 'Information we collect',
      body: (
        <>
          <p className="font-semibold text-[#0B192C] dark:text-white">Information you give us</p>
          <List
            items={[
              'Contact form: your name, email address, the type of project and your message.',
              'Booking a call: the details you enter in our scheduling tool, such as name, email, phone number and preferred time.',
              'Emails, calls and messages you send us.',
              'Client accounts: your name, business name, business email, login details for your dashboard, and the details we need to invoice you.',
            ]}
          />
          <p className="font-semibold text-[#0B192C] dark:text-white">Information collected automatically</p>
          <List
            items={[
              'Pages you visit, how you reached them, your browser and device type, and an approximate location derived from your IP address, collected through Google Analytics and our hosting provider\'s server logs.',
              'Cookies and similar storage, described in "Cookies and analytics" below.',
            ]}
          />
          <p className="font-semibold text-[#0B192C] dark:text-white">Information we process for our clients</p>
          <p>What we process depends on the automation the client uses.</p>
          <p className="font-medium text-[#0B192C] dark:text-slate-200">Lead and sales automations (such as PayloadPipe)</p>
          <List
            items={[
              'Lead form submissions from Meta (Facebook and Instagram) Lead Ads, Google Ads lead forms, website forms and similar tools: typically name, email address, phone number, the answers given in the form, and campaign and platform identifiers.',
              'Payment events from Stripe when a client enables them: payment identifiers, amounts and the customer email address.',
              'Delivery records: when a lead arrived, where it was delivered, and any delivery errors.',
            ]}
          />
          <p className="font-medium text-[#0B192C] dark:text-slate-200">Hiring automations (such as the AI Hiring Agent)</p>
          <List
            items={[
              'Application details: name, email address, phone number, CV or resume, the role applied for and answers to screening questions.',
              'Scheduling: availability, interview times, calendar invitations and video meeting links.',
              'AI interview: recordings and text transcripts of spoken answers, and the evaluation, scores and notes generated for the hiring team.',
              'Integrity checks: where the employer enables camera-based checks, they run inside the candidate\'s own browser. We keep only the results (for example, that the candidate left the camera view or a second person appeared), not the video. We do not create or keep biometric identifiers such as face geometry or voiceprints.',
            ]}
          />
          <p className="font-medium text-[#0B192C] dark:text-slate-200">Clinic automations (such as Hospital AI)</p>
          <List
            items={[
              'Patient contact details: name and the WhatsApp or mobile number the patient writes from, and whether they have opted out of text messages.',
              'Messages the patient sends to the clinic\'s WhatsApp or SMS number, and the assistant\'s replies.',
              'Appointments: doctor, date and time, status, reminders and booking notes entered by clinic staff.',
              'Visit ratings and comments, requests to speak to a person, and the notes staff add when closing them.',
              'Lab report notices sent by the clinic\'s lab system: the report type, a short note for staff and, where the clinic sends one, a link to the report. The assistant tells the patient a report is ready; it does not send results in the chat.',
              'Clinic staff accounts: name, email, role and an activity log of changes made in the dashboard.',
            ]}
          />
          <p>
            Some of this is health information. The clinic decides what is collected and is responsible for telling its patients; we
            process it only to run the service for that clinic. For clinics in the United States we sign a Business Associate Agreement
            before any protected health information is processed, and only use providers who have signed one with us.
          </p>
          <p className="font-medium text-[#0B192C] dark:text-slate-200">Other automations</p>
          <p>The information the client chooses to send through the automation, as described in that client’s agreement with us.</p>
        </>
      ),
    },
    {
      id: 'use',
      title: 'How we use information',
      body: (
        <>
          <List
            items={[
              'To reply to you, prepare proposals and provide the services you ask for.',
              'To run the automations our clients use, for example delivering leads to their CRM (PayloadPipe), scheduling interviews, running AI-assisted screening interviews and sending scorecards to the hiring team (AI Hiring Agent), or answering patients, booking appointments and sending reminders and rating requests for a clinic (Hospital AI), and to show clients a record of what was processed.',
              'To keep our systems secure, prevent abuse and fix problems.',
              'To understand how our website is used and improve it.',
              'To invoice clients, keep business records and meet legal obligations.',
            ]}
          />
          <p>
            We do not use the information we process for clients (leads, applicants, patients or anything else) for our own marketing or
            advertising, we do not combine it across clients, and we do not use it to train AI models.
          </p>
          <p>
            <strong>We do not sell personal information</strong>, and we do not share it for cross-context behavioral advertising.
          </p>
        </>
      ),
    },
    {
      id: 'ai',
      title: 'AI and automated decisions',
      body: (
        <>
          <p>
            Some of our automations use AI models, such as Google Gemini, to transcribe speech, summarize answers, produce scores or
            reply to patients' booking questions. The AI provider processes this information only to return the result to us, under its
            business terms.
          </p>
          <p>
            AI results are there to support our client’s own decision. Our hiring automations are designed so that a person on the
            employer’s team makes the hiring decision; the automation does not reject or hire anyone by itself. If you are a candidate,
            you can ask the employer for a human review, a reasonable accommodation, or another way to be assessed.
          </p>
          <p>
            Our clinic assistant does not give medical advice or make clinical decisions. It books appointments from the clinic&apos;s own
            schedule after the patient confirms, and passes clinical questions, complaints and possible emergencies to the clinic&apos;s
            staff.
          </p>
        </>
      ),
    },
    {
      id: 'platform-data',
      title: 'Meta and Google platform data',
      body: (
        <>
          <p>
            When a client sends us leads from a Google Ads lead form, or from Facebook and Instagram Lead Ads through a connector the
            client controls, we receive those submissions on the client's behalf. We use this data only to deliver each lead to the destinations that
            client configured and to show the client their delivery history. We do not sell it, use it for advertising or profiling, or
            share it with anyone other than the client and the service providers listed below.
          </p>
          <p>
            When a client connects Google Calendar, Gmail or Google Meet to a hiring automation, we use that access only to check
            availability, create interview invitations and meeting links, and send results to the client’s hiring team. Our use of
            information received from Google APIs adheres to the{' '}
            <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" className="text-blue-700 dark:text-blue-400 underline underline-offset-2">
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>
          <p>
            When a clinic connects its WhatsApp Business number, messages between the clinic and its patients pass through Meta&apos;s
            WhatsApp Business Platform; for clinics that use text messages, through Twilio. We use these messages only to reply to the
            patient on the clinic&apos;s behalf and to show the clinic its own conversations, appointments and alerts. Patients who reply
            STOP to a text message receive no further texts.
          </p>
          <p>
            We handle this data in line with the platform terms that apply to it. To ask for this data to be deleted, see our{' '}
            <a
              href={pathFor('data-deletion')}
              onClick={linkClick(() => navigate('data-deletion'))}
              className="text-blue-700 dark:text-blue-400 underline underline-offset-2 cursor-pointer"
            >
              data deletion instructions
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'sharing',
      title: 'Who we share information with',
      body: (
        <>
          <p>We share personal information only with:</p>
          <List
            items={[
              'Our clients, for the information we process on their behalf, including delivery to the CRMs, calendars, email accounts and other tools they choose.',
              'Service providers that host or run parts of our services: Vercel (website and dashboard hosting), Supabase (database), Amazon Web Services (our automation servers), Google (Gemini AI, Calendar, Gmail and Meet for hiring automations, Analytics, and Firebase for our blog), Meta (WhatsApp Business Platform) and Twilio (text messages) for clinic automations, EmailJS (contact form email delivery), Trafft (call scheduling), Cloudinary (blog images), and the hosting and database providers named in a client\'s agreement for their automation. They may only use the information to provide their service to us.',
              'Authorities or other parties when required by law, or to protect our rights, our clients or the public.',
              'A buyer or successor if our business is reorganized or sold, under the same protections described here.',
            ]}
          />
          <p>We do not disclose personal information to third parties for their own direct marketing.</p>
        </>
      ),
    },
    {
      id: 'cookies',
      title: 'Cookies and analytics',
      body: (
        <>
          <List
            items={[
              'Google Analytics sets cookies (such as _ga) to count visits and see which pages are used. We have turned off Google signals and ad personalization for our Analytics property.',
              'We store your light or dark theme choice, and your analytics choice, in your browser\'s local storage.',
              'People who sign in to a client dashboard for one of our automations (such as PayloadPipe or Hospital AI), clients and Websoul staff, receive a sign-in cookie there. Website visitors do not.',
            ]}
          />
          <p>
            <strong>Your choices.</strong> If your browser sends a Global Privacy Control (GPC) or Do Not Track signal, we do not load
            Google Analytics at all. You can also turn analytics off for this browser below, block cookies in your browser settings, or
            install Google's{' '}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-blue-700 dark:text-blue-400 underline underline-offset-2">
              Analytics opt-out add-on
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'retention',
      title: 'How long we keep information',
      body: (
        <List
          items={[
            'Contact and booking requests: up to 24 months after our last conversation, unless you become a client.',
            'Client account and billing records: for the length of the engagement, and afterwards for as long as tax and accounting laws require.',
            'Information processed for a client (such as leads, applications, interview recordings, transcripts, scores, delivery records, and patient messages, appointments and ratings): for the period set in the client\'s agreement, and no longer than the client uses the service. Clinics can set a retention period after which older records are deleted automatically. The client can ask us to delete it sooner, and we delete it within 30 days after the client\'s service ends.',
            'Analytics data: for the retention period set in our Google Analytics account, no longer than 14 months.',
          ]}
        />
      ),
    },
    {
      id: 'security',
      title: 'How we protect information',
      body: (
        <p>
          Data is sent over HTTPS. Access to our systems requires authentication, and database rules restrict each client to their own
          records. Dashboard passwords are handled by our authentication provider and are never stored in plain text. Access tokens for a
          client&apos;s own accounts are encrypted, and incoming messages are accepted only with a valid signature from the platform that
          sent them. No system is perfectly secure, but if a breach affects your
          personal information we will notify you and the relevant authorities as the law requires.
        </p>
      ),
    },
    {
      id: 'rights',
      title: 'Your privacy rights',
      body: (
        <>
          <p>
            Depending on where you live, you may have the right to ask us to: tell you what personal information we hold about you and
            give you a copy; correct it; delete it; and stop using it for certain purposes. You will not be treated differently for using
            these rights.
          </p>
          <p>
            <strong>United States.</strong> Residents of California and other states with privacy laws (including Virginia, Colorado,
            Connecticut, Utah, Texas and Oregon) can use the rights their state law gives them, including the rights to know, delete and
            correct, and to opt out of sale, sharing or targeted advertising. We do not sell or share personal information or use it for
            targeted advertising. You may use an authorized agent. If we decline a request, you can appeal by replying to our decision.
          </p>
          <p>
            <strong>United Kingdom and European Economic Area.</strong> We rely on your consent (for optional analytics), on performing a
            contract with you, and on our legitimate interests in running and securing our business. You can also complain to the UK
            Information Commissioner's Office or your local data protection authority.
          </p>
          <p>
            <strong>How to make a request.</strong> Email <Mail /> from the address you used with us. We may need to verify your identity
            and will reply within 45 days (30 days for UK and EEA requests). If your information reached us as a lead, applicant,
            patient or customer of one of our clients, please also contact that business; we will help them respond.
          </p>
        </>
      ),
    },
    {
      id: 'children',
      title: 'Children',
      body: <p>Our website and services are for businesses and are not directed to children under 16. We do not knowingly collect their personal information.</p>,
    },
    {
      id: 'transfers',
      title: 'International transfers',
      body: (
        <p>
          We work from United Kingdom and our service providers store data in the United States and other countries. When we transfer personal
          information across borders we rely on our providers' data protection terms and safeguards.
        </p>
      ),
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      body: <p>We will update the effective date above when we change this policy. If a change is significant, we will tell our clients by email before it applies.</p>,
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: (
        <p>
          Questions or requests about privacy: <Mail />. Post: Websoul, {ADDRESS}.
        </p>
      ),
    },
  ];

  return (
    <LegalLayout
      eyebrow="Legal"
      title="Privacy Policy"
      navigate={navigate}
      intro={<p>This policy explains what personal information Websoul collects, why, who we share it with, and the choices and rights you have.</p>}
      sections={sections}
    >
      <AnalyticsChoice />
    </LegalLayout>
  );
}

export function TermsPage({ navigate }: { navigate: Navigate }) {
  const sections: Section[] = [
    {
      id: 'agreement',
      title: 'Agreement',
      body: (
        <p>
          These terms apply when you use websoul.tech or buy services from Websoul. By using the website or our services you agree to them.
          If you are accepting for a business, you confirm you can bind that business.
        </p>
      ),
    },
    {
      id: 'website',
      title: 'Using our website',
      body: (
        <p>
          You may browse and share our website for lawful purposes. Do not attempt to break into, overload or copy our systems, or use
          the site to send spam or harmful code. Content on the site is for general information and may change without notice.
        </p>
      ),
    },
    {
      id: 'projects',
      title: 'Projects and services',
      body: (
        <p>
          Each project is described in a proposal, quote or statement of work ("Order"). The Order sets the scope, price, timeline and
          deliverables. If an Order conflicts with these terms, the Order wins for that project.
        </p>
      ),
    },
    {
      id: 'automations',
      title: 'Automation services and subscriptions',
      body: (
        <>
          <p>
            Our automation services include PayloadPipe, the AI Hiring Agent, Hospital AI and the other automations listed on our Automations page.
            Your Order or plan sets out which automation you use, its features and its limits. This section applies to all of them.
          </p>
          <List
            items={[
              'Fees. Automation services may have a one-time setup fee and a monthly subscription, as shown on our pricing pages or in your Order. Prices are in US dollars unless the pricing page or your Order states another currency, and exclude taxes.',
              'Billing and cancellation. Subscriptions are billed monthly in advance and renew until cancelled. You can cancel at any time by emailing us; service continues to the end of the paid month. Setup fees and partial months are not refunded, except where the law requires.',
              'Your responsibilities. You are responsible for having a lawful basis and any notice or consent needed for the people whose information you send us (for example, to contact leads under the TCPA and CAN-SPAM Act), for your own privacy notice, for following the terms of Meta, Google and any other platform you connect, and for keeping any keys, webhook URLs and logins we give you confidential.',
              'Hiring automations. If you use a hiring automation, you are the employer and you make every hiring decision. You are responsible for telling candidates that AI is used and getting any consent the law requires, for offering reasonable accommodations and an alternative to AI assessment where needed, and for any bias audits, notices or record-keeping that apply to you, for example under the Illinois Artificial Intelligence Video Interview Act, New York City Local Law 144, the ADA and anti-discrimination laws.',
              'Clinic automations. If you use a clinic automation, you remain responsible for patient care and for your patients\' consent to be messaged on WhatsApp or by text. The assistant books appointments and answers administrative questions only; it does not give medical advice, and you must monitor and respond to the handoffs and urgent alerts it sends you. It is not an emergency service.',
              'AI output. AI-generated transcripts, summaries, scores and replies can be wrong or incomplete. Review them before relying on them, and do not use them as the only basis for a hiring decision or any other decision with a significant effect on a person.',
              'Data you must not send. Do not send payment card numbers, Social Security numbers or similar sensitive identifiers through our automations, and do not ask candidates for protected characteristics such as race, religion, disability or age through them. Health information may be sent only through our clinic automations, as set out in your Order and, for clinics in the United States, after we have both signed a Business Associate Agreement.',
              'Service levels. We use reasonable efforts to keep our automations available and to retry when a connected tool is down, but we do not guarantee uninterrupted service unless your Order says so. Changes by third-party platforms or your own tools can affect how an automation works.',
              'Data processing. We process the personal information you send through our automations on your behalf, as described in our Privacy Policy and your Order.',
            ]}
          />
        </>
      ),
    },
    {
      id: 'payment',
      title: 'Payment',
      body: <p>Invoices are due on the terms stated in the Order. We may pause work or services on unpaid accounts after giving you notice.</p>,
    },
    {
      id: 'ip',
      title: 'Intellectual property',
      body: (
        <p>
          When you have paid in full, you own the custom deliverables we create specifically for you, unless the Order says otherwise. We
          keep ownership of our pre-existing tools, code libraries, know-how and services, including PayloadPipe, the AI Hiring Agent, Hospital AI and our other automations, and grant you the right
          to use them as part of your deliverables or subscription. We may describe the work in our portfolio unless you ask us not to.
        </p>
      ),
    },
    {
      id: 'third-party',
      title: 'Third-party services',
      body: <p>Our work often relies on third-party platforms such as hosting, CRMs and advertising networks. Their terms and availability are outside our control, and you are responsible for any fees they charge you.</p>,
    },
    {
      id: 'disclaimers',
      title: 'Disclaimers',
      body: (
        <p>
          Except as stated in an Order, the website and services are provided "as is". To the extent the law allows, we disclaim implied
          warranties of merchantability, fitness for a particular purpose and non-infringement. We do not promise any particular business
          result, such as a number of leads, sales or rankings.
        </p>
      ),
    },
    {
      id: 'liability',
      title: 'Limitation of liability',
      body: (
        <p>
          To the extent the law allows, neither party is liable for indirect or consequential losses, or for lost profits, revenue or data.
          Our total liability for any claim is limited to the fees you paid us in the 12 months before the claim. Nothing in these terms
          limits liability that cannot be limited by law.
        </p>
      ),
    },
    {
      id: 'indemnity',
      title: 'Indemnity',
      body: <p>You agree to cover our reasonable losses from claims arising out of data you send us without the necessary rights or consent, or your breach of a third-party platform's terms.</p>,
    },
    {
      id: 'termination',
      title: 'Ending our agreement',
      body: <p>Either party may end a subscription as described above, or end an Order for serious breach that is not fixed within 14 days of notice. Sections that by their nature should survive, such as payment, ownership and liability, continue after it ends.</p>,
    },
    {
      id: 'law',
      title: 'Governing law',
      body: <p>These terms are governed by the laws of England and Wales, and the courts of England and Wales have jurisdiction. If you are a consumer, you keep any protections the law of your home country or state gives you.</p>,
    },
    {
      id: 'changes',
      title: 'Changes and contact',
      body: (
        <p>
          We may update these terms and will change the effective date above when we do. Changes do not affect Orders already signed.
          Questions: <Mail />, or post to Websoul, {ADDRESS}.
        </p>
      ),
    },
  ];

  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms of Service"
      navigate={navigate}
      intro={<p>The rules for using websoul.tech and for working with Websoul, including our automation services such as PayloadPipe, the AI Hiring Agent and Hospital AI.</p>}
      sections={sections}
    />
  );
}

export function DataDeletionPage({ navigate }: { navigate: Navigate }) {
  const sections: Section[] = [
    {
      id: 'website',
      title: 'If you contacted us or booked a call',
      body: (
        <p>
          Email <Mail /> with the subject "Data deletion request" from the address you used. We will delete your messages and booking
          details, except anything we must keep by law, and confirm by email within 30 days.
        </p>
      ),
    },
    {
      id: 'lead',
      title: 'If a business you dealt with uses one of our automations',
      body: (
        <>
          <p>
            For example, you filled in a form or ad, or applied for a job. Your details were collected by that business, and they decide
            what happens to them, so ask the business first. You can also email us with your name, the email or phone number you used, and
            the business name. Within 30 days we will delete the records we hold for that business (such as lead records, applications,
            interview recordings, transcripts and scores) and let the business know.
          </p>
          <p>If you applied for a job, the employer may need to keep some records by law; we will pass your request to them.</p>
        </>
      ),
    },
    {
      id: 'patients',
      title: 'If you messaged a clinic that uses Hospital AI',
      body: (
        <>
          <p>
            The clinic decides what happens to your messages, appointments and ratings, so ask the clinic first; its staff can see your
            records. You can also email <Mail /> with your name, the phone number you used and the clinic&apos;s name. Within 30 days we
            will delete the records we hold for you at that clinic and let the clinic know, except anything the clinic must keep by law,
            such as appointment records.
          </p>
          <p>To stop text messages at any time, reply STOP to any text from the clinic.</p>
        </>
      ),
    },
    {
      id: 'meta',
      title: 'If your Facebook or Instagram leads are routed through PayloadPipe',
      body: (
        <>
          <List
            items={[
              <>Email <Mail /> with the subject "Data deletion request" and the Page or ad account name.</>,
              'We stop processing leads for that Page as soon as the client or you ask, and delete the lead records and delivery logs we hold for it within 30 days. We confirm by email when it is done.',
            ]}
          />
        </>
      ),
    },
    {
      id: 'clients',
      title: 'If you are a client of one of our automations',
      body: <p>Email us to close your account or to delete specific records. When your service ends, we delete the data we processed for you within 30 days.</p>,
    },
  ];

  return (
    <LegalLayout
      eyebrow="Your data"
      title="Data deletion"
      navigate={navigate}
      intro={<p>How to ask Websoul to delete personal information we hold about you. You do not need an account to make a request.</p>}
      sections={sections}
    />
  );
}

export function AccessibilityPage({ navigate }: { navigate: Navigate }) {
  const sections: Section[] = [
    {
      id: 'goal',
      title: 'Our goal',
      body: (
        <p>
          We want websoul.tech to be usable by everyone, including people who use screen readers, keyboard navigation or zoom. We aim to
          meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA, and we check new pages in both light and dark themes.
        </p>
      ),
    },
    {
      id: 'limits',
      title: 'Known limitations',
      body: <p>Some older portfolio images and animated sections may not yet meet every guideline. We are reviewing them and fixing issues as we find them.</p>,
    },
    {
      id: 'feedback',
      title: 'Tell us about a problem',
      body: (
        <p>
          If something on our site is hard to use, email <Mail /> with the page address and what happened. We will reply within 5 business
          days and can send the information you need in another format.
        </p>
      ),
    },
  ];

  return (
    <LegalLayout
      eyebrow="Accessibility"
      title="Accessibility statement"
      navigate={navigate}
      intro={<p>Our commitment to making this website work for everyone.</p>}
      sections={sections}
    />
  );
}
