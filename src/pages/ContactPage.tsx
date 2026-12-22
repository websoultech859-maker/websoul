import { useState } from 'react';
import { Reveal } from '../motion';
import { LucideIcon } from '../components/services/ServiceIcons';
import { MultiStepAuditForm } from '../components/audit/MultiStepAuditForm';

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('contact@websoul.tech');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('44 7401890201');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <div className="relative overflow-hidden pt-24 sm:pt-32 pb-16 sm:pb-24 bg-white dark:bg-[#060B16] transition-colors duration-300">
      {/* Subtle ambient purple & cyan background glows */}
      <div
        className="pointer-events-none absolute -top-24 right-[6%] w-80 h-80 rounded-full blur-3xl opacity-35 dark:opacity-28 bg-violet-400/25 dark:bg-violet-600/30"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 left-[4%] w-72 h-72 rounded-full blur-3xl opacity-30 dark:opacity-22 bg-cyan-400/20 dark:bg-cyan-500/25"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Agency Positioning, Direct Channels & Next Steps */}
          <Reveal className="lg:col-span-5">
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono-tech bg-violet-50 dark:bg-violet-500/12 border border-violet-200/80 dark:border-violet-400/30 text-violet-800 dark:text-cyan-300 font-semibold mb-4">
                  <span className="w-2 h-2 rounded-full bg-violet-600 dark:bg-cyan-400 animate-pulse shrink-0" />
                  <span>Free 60-Second Audit · Reply &lt; 24h</span>
                </div>

                <h1
                  className="text-3xl sm:text-4xl md:text-[2.85rem] font-bold leading-[1.08] tracking-tight text-[#0B192C] dark:text-white mb-4"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Let&apos;s build something{' '}
                  <span className="svc-gradient-text">extraordinary.</span>
                </h1>

                <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300/90 leading-relaxed">
                  Complete the quick 3-step audit form to receive a tailored AI automation or
                  digital engineering blueprint — or reach out directly using our channels below.
                </p>
              </div>

              {/* Instant Meeting Card */}
              <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-[#0B192C] to-[#171c42] dark:from-[#0E1630] dark:to-[#0A1022] border border-slate-800 dark:border-purple-500/30 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-mono-tech uppercase tracking-wider text-cyan-300 font-semibold">
                    Prefer a live call?
                  </div>
                  <div
                    className="text-sm sm:text-base font-bold mt-0.5"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Book a Free 20-Min Strategy Call
                  </div>
                </div>
                <a
                  href="https://websoul.trafft.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 transition-colors shrink-0"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>Book Meeting</span>
                  <LucideIcon name="external-link" className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Direct Contact Channels */}
              <div className="space-y-3">
                <div className="p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1224] flex items-center justify-between gap-3 hover:border-violet-300 dark:hover:border-purple-500/40 transition-colors">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 flex items-center justify-center text-violet-700 dark:text-cyan-400 shrink-0 shadow-2xs">
                      <LucideIcon name="mail-check" className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono-tech font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">
                        Direct Email
                      </div>
                      <a
                        href="mailto:contact@websoul.tech"
                        className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-slate-100 hover:text-violet-700 dark:hover:text-cyan-400 transition-colors break-all"
                      >
                        contact@websoul.tech
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono-tech font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all cursor-pointer shrink-0"
                    title="Copy email to clipboard"
                  >
                    {copied ? '✓ Copied' : 'Copy'}
                  </button>
                </div>

                <div className="p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1224] flex items-center justify-between gap-3 hover:border-violet-300 dark:hover:border-purple-500/40 transition-colors">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 flex items-center justify-center text-violet-700 dark:text-cyan-400 shrink-0 shadow-2xs">
                      <LucideIcon name="phone-call" className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono-tech font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">
                        Phone
                      </div>
                      <a
                        href="tel:+447401890201"
                        className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-slate-100 hover:text-violet-700 dark:hover:text-cyan-400 transition-colors"
                      >
                        +44 7401 890201
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono-tech font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all cursor-pointer shrink-0"
                    title="Copy phone number to clipboard"
                  >
                    {copiedPhone ? '✓ Copied' : 'Copy'}
                  </button>
                </div>

                <div className="p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1224] flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 flex items-center justify-center text-violet-700 dark:text-cyan-400 shrink-0 shadow-2xs">
                    <LucideIcon name="globe" className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono-tech font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">
                      HQ Location
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-slate-100">
                      3 Fir Street, Bury, BL9 7QG, UK{' '}
                      <span className="font-normal text-slate-500 dark:text-slate-400 text-xs">
                        (Remote Worldwide)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1224] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-[11px] font-mono-tech font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">
                    Social Channels
                  </div>
                  <div className="flex flex-wrap gap-2 font-mono-tech text-xs">
                    <a
                      href="https://github.com/websoultech859-maker"
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:border-violet-500 dark:hover:border-cyan-400 transition-colors"
                    >
                      GitHub
                    </a>
                    <a
                      href="https://www.upwork.com/freelancers/~01d7d412bcc5a680b1"
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:border-violet-500 dark:hover:border-cyan-400 transition-colors"
                    >
                      Upwork
                    </a>
                    <a
                      href="https://www.linkedin.com/company/websoultech/"
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:border-violet-500 dark:hover:border-cyan-400 transition-colors"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              {/* What Happens Next Strip */}
              <div className="rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1224] space-y-3">
                <div className="text-[11px] font-mono-tech uppercase tracking-wider text-cyan-700 dark:text-cyan-400 font-semibold">
                  What Happens Next
                </div>
                <ol className="space-y-2.5 text-xs text-[#475569] dark:text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 font-mono-tech font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <span>An engineer reviews your audit answers and replies within 24 hours.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 font-mono-tech font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <span>You get a clear opportunity breakdown &amp; recommended first build.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 font-mono-tech font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <span>Optional call with fixed pricing and timeline — zero pressure.</span>
                  </li>
                </ol>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Complete 3-Step Interactive Audit Form */}
          <Reveal delay={90} className="lg:col-span-7">
            <MultiStepAuditForm serviceKey="ai-automation" allowServiceSelector />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
