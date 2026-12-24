import { useRef, useState } from 'react';
import { trackEvent } from '../../lib/analytics';

export type AuditCluster = 'automation' | 'crm' | 'website' | 'appointments';
const WEBSITE_CATEGORIES = ['web development', 'next.js & react', 'seo & performance', 'ui/ux design', 'e-commerce'];
export function auditClusterFor(category = '', focusKeyword = ''): AuditCluster {
  const k = focusKeyword.toLowerCase();
  if (/crm|lead|integration|webhook|\bapi\b/.test(k)) return 'crm';
  if (/invoice|late pay/.test(k)) return 'automation'; // before 'reminder' and 'template' can claim invoice posts
  if (/appointment|no-show|booking|reminder|clinic/.test(k)) return 'appointments';
  if (WEBSITE_CATEGORIES.includes(category.trim().toLowerCase()) || /website|web design|template|no-code|wordpress|seo/.test(k)) return 'website';
  return 'automation';
}

type Question = { id: string; label: string; multi?: boolean; options: string[] };

const BUSINESS: Question = {
  id: 'business',
  label: 'What type of business are you?',
  options: ['Clinic / healthcare', 'Trades & home services', 'Professional services', 'Retail & e-commerce', 'Agency', 'Other'],
};
const TIMING: Question = {
  id: 'timing',
  label: 'When do you want this live?',
  options: ['ASAP', 'Within 1 month', '1–3 months', 'Just exploring'],
};

const CLUSTERS: Record<AuditCluster, { heading: string; q1: Question; q2: Question }> = {
  automation: {
    heading: 'Your free Automation Audit',
    q1: { id: 'automate', label: 'What do you want to automate? (pick any)', multi: true, options: ['Lead follow-up', 'Invoices & payments', 'Bookings & reminders', 'Reports', 'Copying data between tools', 'Other'] },
    q2: { id: 'tools', label: 'What do you use today?', options: ['Zapier', 'Make', 'n8n', 'Spreadsheets & email', 'Nothing yet', 'Other'] },
  },
  crm: {
    heading: 'Your free Lead-to-CRM Audit',
    q1: { id: 'sources', label: 'Where do your leads come from? (pick any)', multi: true, options: ['Website forms', 'Meta Ads', 'Google Ads', 'WhatsApp', 'Stripe / checkout', 'Other'] },
    q2: { id: 'crm', label: 'Which CRM do you use?', options: ['HubSpot', 'Pipedrive', 'Salesforce', 'Zoho', 'Spreadsheet', 'None yet', 'Other'] },
  },
  website: {
    heading: 'Your free Website Review',
    q1: { id: 'need', label: 'What do you need?', options: ['New website', 'Rebuild', 'Web app', 'Speed & SEO fixes'] },
    q2: { id: 'builtOn', label: 'What is it built on now?', options: ['WordPress', 'Wix / Squarespace', 'Webflow', 'Custom code', 'No site yet', 'Other'] },
  },
  appointments: {
    heading: 'Your free Booking & Reminder Audit',
    q1: { id: 'volume', label: 'Appointments a week?', options: ['Under 50', '50–200', '200–500', '500+'] },
    q2: { id: 'reminders', label: 'How are reminders sent today?', options: ['Not sent', 'Staff phone', 'Text by hand', 'Automated'] },
  },
};

export function auditAnswerLines(questions: Question[], answers: Record<string, string[]>, other: Record<string, string>): string[] {
  return questions.map((q) => {
    const picked = (answers[q.id] || []).map((o) => (o === 'Other' ? `Other (${(other[q.id] || '').trim()})` : o));
    return `${q.label.replace(/ \(pick any\)$/, '')}: ${picked.join(', ')}`;
  });
}

const POINTS = [
  ['A look at your current set-up', 'we go through the tools, forms and hand-offs you use now.'],
  ['Where it breaks or leaks', 'the steps that lose time, leads or bookings.'],
  ["What we'd change", 'a plain plan that uses the tools you already have where possible.'],
  ['A fixed quote', 'scope, timeline and price, yours to keep.'],
];
const TICKS = ['No sales pressure', "Keep the plan even if you don't hire us", 'Reply within 24 hours'];
const CHANNELS = ['WhatsApp', 'Phone call', 'Email'] as const;

const inputCls =
  'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F172A] px-3 py-2.5 text-sm text-[#0B192C] dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600';
const labelCls = 'block text-sm font-semibold text-[#0B192C] dark:text-white mb-1.5';

export function BlogAuditForm({ blog }: { blog: { title: string; slug: string; category?: string; focusKeyword?: string } }) {
  const cluster = auditClusterFor(blog.category, blog.focusKeyword);
  const { heading, q1, q2 } = CLUSTERS[cluster];
  const steps: Question[][] = [[q1, q2], [BUSINESS, TIMING]];

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [channel, setChannel] = useState<(typeof CHANNELS)[number]>('Email');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [notes, setNotes] = useState('');
  const [other, setOther] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ name: string; email: string } | null>(null);
  const [failed, setFailed] = useState(false);
  const started = useRef(false);

  const pick = (q: Question, option: string) => {
    if (!started.current) {
      started.current = true;
      trackEvent('audit_form_start', { cluster, post_slug: blog.slug });
    }
    setAnswers((a) => {
      const cur = a[q.id] || [];
      if (!q.multi) return { ...a, [q.id]: [option] };
      return { ...a, [q.id]: cur.includes(option) ? cur.filter((o) => o !== option) : [...cur, option] };
    });
  };

  const answered = (q: Question) => {
    const cur = answers[q.id] || [];
    return cur.length > 0 && (!cur.includes('Other') || (other[q.id] || '').trim() !== '');
  };
  const stepComplete = step < 2 && steps[step].every(answered);
  const needsPhone = channel !== 'Email';
  const canSend = name.trim() && /\S+@\S+\.\S+/.test(email) && (!needsPhone || phone.trim()) && !sending;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) return;
    setSending(true);
    setFailed(false);
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setFailed(true);
      setSending(false);
      return;
    }
    const answersAsLines = auditAnswerLines(steps.flat(), answers, other);
    const templateParams = {
      to_email: 'contact@websoul.tech',
      from_name: name,
      from_email: email,
      project_type: `Blog audit (${cluster}): ${blog.title}`,
      message: [
        `Page: https://www.websoul.tech/blog/${blog.slug}`,
        ...answersAsLines,
        `Best way to reach: ${channel}`,
        `Mobile: ${phone || '-'}`,
        `Website: ${website || '-'}`,
        `Notes: ${notes || '-'}`,
      ].join('\n'),
    };
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      trackEvent('audit_form_submit', { cluster, post_slug: blog.slug });
      setDone({ name, email });
    } catch (err) {
      console.error('EmailJS submit error:', err);
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  const chip = (q: Question, option: string) => {
    const on = (answers[q.id] || []).includes(option);
    return (
      <button
        key={option}
        type="button"
        role={q.multi ? 'checkbox' : 'radio'}
        aria-checked={on}
        onClick={() => pick(q, option)}
        className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
          on
            ? 'border-blue-600 bg-blue-600 text-white'
            : 'border-slate-300 dark:border-slate-700 text-[#334155] dark:text-slate-300 hover:border-blue-600'
        }`}
      >
        {option}
      </button>
    );
  };

  return (
    <section id="free-audit" className="scroll-mt-28 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-5 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="min-w-0">
          <p className="text-xs font-mono-tech font-bold tracking-widest text-blue-600 dark:text-blue-400 mb-3">FREE · NO OBLIGATION</p>
          <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-[#0B192C] dark:text-white mb-3">{heading}</h2>
          <p className="text-[#475569] dark:text-slate-300 mb-6">
            Tell us how it works today and we'll show you where time or leads are lost and what we'd change, with a clear quote.
          </p>
          <ol className="space-y-3 mb-6">
            {POINTS.map(([title, body], i) => (
              <li key={title} className="flex gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-[#0B192C] dark:bg-blue-600 text-white text-xs font-mono-tech flex items-center justify-center">{i + 1}</span>
                <span className="text-sm text-[#334155] dark:text-slate-300">
                  <strong className="text-[#0B192C] dark:text-white">{title}</strong>: {body}
                </span>
              </li>
            ))}
          </ol>
          <ul className="space-y-1.5 text-sm text-[#334155] dark:text-slate-300">
            {TICKS.map((t) => (
              <li key={t}>
                <span aria-hidden="true" className="text-blue-600 mr-2">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F172A] p-4 sm:p-6">
          {done ? (
            <p role="status" className="text-[#0B192C] dark:text-white font-semibold">
              Thanks, {done.name}. We'll reply to {done.email} within 24 hours.
            </p>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs font-mono-tech text-slate-500 dark:text-slate-400 mb-2">
                <span className="font-bold">STEP {step + 1} OF 3</span>
                <span>About 60 seconds</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 mb-5" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <div key={i} className={`h-1.5 rounded-full ${i <= step ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'}`} />
                ))}
              </div>

              {step < 2 ? (
                <div>
                  {steps[step].map((q) => (
                    <div key={q.id} className="mb-5">
                      <div role={q.multi ? 'group' : 'radiogroup'} aria-label={q.label}>
                        <p className={labelCls}>{q.label}</p>
                        <div className="flex flex-wrap gap-2">{q.options.map((o) => chip(q, o))}</div>
                      </div>
                      {(answers[q.id] || []).includes('Other') && (
                        <div className="mt-3">
                          <label htmlFor={`audit-other-${q.id}`} className={labelCls}>{q.multi ? 'Tell us what else*' : 'Tell us which one*'}</label>
                          <input
                            id={`audit-other-${q.id}`}
                            type="text"
                            required
                            maxLength={100}
                            value={other[q.id] || ''}
                            onChange={(e) => setOther((o) => ({ ...o, [q.id]: e.target.value }))}
                            className={inputCls}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="flex justify-between gap-3">
                    <button
                      type="button"
                      disabled={step === 0}
                      onClick={() => setStep(step - 1)}
                      className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 disabled:opacity-40"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      disabled={!stepComplete}
                      onClick={() => setStep(step + 1)}
                      className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <p className="font-['Space_Grotesk'] text-lg font-bold text-[#0B192C] dark:text-white">Where should we send your audit?</p>
                  <div>
                    <label htmlFor="audit-name" className={labelCls}>Your name*</label>
                    <input id="audit-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="audit-email" className={labelCls}>Work email*</label>
                    <input id="audit-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
                  </div>
                  <div role="radiogroup" aria-label="Best way to reach you">
                    <p className={labelCls}>Best way to reach you</p>
                    <div className="flex flex-wrap gap-2">
                      {CHANNELS.map((c) => (
                        <button
                          key={c}
                          type="button"
                          role="radio"
                          aria-checked={channel === c}
                          onClick={() => setChannel(c)}
                          className={`rounded-full border px-3 py-1.5 text-sm ${
                            channel === c ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 dark:border-slate-700 text-[#334155] dark:text-slate-300'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="audit-phone" className={labelCls}>Mobile / WhatsApp{needsPhone ? '*' : ''}</label>
                    <input id="audit-phone" type="tel" required={needsPhone} placeholder="+44 7…" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="audit-website" className={labelCls}>Website (optional)</label>
                    <input id="audit-website" type="text" placeholder="yourcompany.co.uk" value={website} onChange={(e) => setWebsite(e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="audit-notes" className={labelCls}>Anything we should know? (optional)</label>
                    <textarea id="audit-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className={inputCls} />
                  </div>
                  {failed && (
                    <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                      We couldn't send this. Email us at{' '}
                      <a href="mailto:contact@websoul.tech" className="underline">contact@websoul.tech</a>.
                    </p>
                  )}
                  <div className="flex justify-between gap-3">
                    <button type="button" onClick={() => setStep(1)} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={!canSend}
                      className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {sending ? 'Sending…' : 'Get my free audit →'}
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    We only use your details to reply to you. No spam.{' '}
                    <a href="/privacy" className="underline">Privacy policy</a>
                  </p>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
