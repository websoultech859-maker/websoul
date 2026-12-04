import React, { useState } from 'react';
import { Reveal } from '../motion';
import { ButtonSecondary } from '../components/ui/Buttons';

// NOTE: Pricing / Budget field has been REMOVED.
// AI-related project types are prioritized at the top of the dropdown.
export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState({ name: '', email: '' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Website',
    message: '',
  });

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setErrorMessage(null);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setErrorMessage('Contact service is not configured. Please reach out to contact@websoul.tech directly.');
      setLoading(false);
      return;
    }

    // NOTE: `budget` has been removed from template params.
    // Make sure your EmailJS template no longer references {{budget}}.
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      project_type: formData.projectType,
      message: formData.message,
    };

    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      setSubmittedInfo({ name: formData.name, email: formData.email });
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        projectType: 'Website',
        message: '',
      });
    } catch (err) {
      console.error('EmailJS submit error:', err);
      setErrorMessage('Unable to send message at this time. Please try again or reach out to contact@websoul.tech directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 bg-white dark:bg-[#0F172A] transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <Reveal className="lg:col-span-5">
          <div className="flex flex-col justify-between h-full">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono-tech bg-[#0B192C]/5 dark:bg-blue-950/50 border border-[#0B192C]/15 dark:border-blue-500/30 text-[#0B192C] dark:text-blue-300 font-semibold mb-4">
                <span className="w-2 h-2 rounded-full bg-[#0B192C] dark:bg-blue-400 animate-pulse shrink-0" />
                <span>Get In Touch</span>
              </div>

              <h1
                className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight text-[#0B192C] dark:text-white mb-4 sm:mb-6"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Let's build something <span className="gradient-text">extraordinary.</span>
              </h1>

              <p className="text-xs sm:text-base text-[#475569] dark:text-slate-400 leading-relaxed mb-8 sm:mb-10 font-normal">
                Have a new project, refactor need, or enterprise inquiry? Fill out the form or reach out directly. We respond within 24 hours with a clear roadmap.
              </p>

              <div className="space-y-4 mb-8 sm:mb-10">
                <div className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 flex items-center justify-between gap-3 group hover:border-[#0B192C]/30 dark:hover:border-blue-500/40 transition-all">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 flex items-center justify-center text-[#0B192C] dark:text-blue-400 shrink-0 shadow-2xs">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[11px] font-mono-tech font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">Direct Email</div>
                      <a href="mailto:contact@websoul.tech" className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all">
                        contact@websoul.tech
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono-tech font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:bg-[#0B192C] hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all cursor-pointer shadow-2xs shrink-0"
                    title="Copy email to clipboard"
                  >
                    {copied ? '✓ Copied' : 'Copy'}
                  </button>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 flex items-center justify-between gap-3 group hover:border-[#0B192C]/30 dark:hover:border-blue-500/40 transition-all">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 flex items-center justify-center text-[#0B192C] dark:text-blue-400 shrink-0 shadow-2xs">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.684l1.5 4.5a1 1 0 01-.5 1.21l-2.2 1.1a11.04 11.04 0 005.47 5.47l1.1-2.2a1 1 0 011.21-.5l4.5 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.163 21 3 14.837 3 7V5z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[11px] font-mono-tech font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">Phone</div>
                      <a href="tel:+447401890201" className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        44 7401890201
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono-tech font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:bg-[#0B192C] hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all cursor-pointer shadow-2xs shrink-0"
                    title="Copy phone number to clipboard"
                  >
                    {copiedPhone ? '✓ Copied' : 'Copy'}
                  </button>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 flex items-center justify-center text-[#0B192C] dark:text-blue-400 shrink-0 shadow-2xs">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[11px] font-mono-tech font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">HQ Location</div>
                    <div className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-slate-100">
                      UK, 3 Fir street Bury BL9 7QG <span className="font-normal text-slate-500 text-xs">(Remote Worldwide)</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 flex items-center justify-center text-[#0B192C] dark:text-blue-400 shrink-0 shadow-2xs">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                    </div>
                    <div className="text-[11px] font-mono-tech font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">Social Channels</div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 font-mono-tech text-xs">
                    <a href="https://github.com/websoultech859-maker" target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:border-[#0B192C] dark:hover:border-blue-400 transition-colors">
                      GitHub
                    </a>
                    <a href="https://www.upwork.com/freelancers/~01d7d412bcc5a680b1" target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:border-[#0B192C] dark:hover:border-blue-400 transition-colors">
                      Upwork
                    </a>
                    <a href="https://www.linkedin.com/company/websoultech/" target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0B192C] dark:text-slate-200 hover:border-[#0B192C] dark:hover:border-blue-400 transition-colors">
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-3 text-center font-mono-tech">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">Response</div>
                  <div className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-white">&lt; 24 Hours</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">Pricing</div>
                  <div className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-white">Fixed Quotes</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">Guarantee</div>
                  <div className="text-xs sm:text-sm font-bold text-[#0B192C] dark:text-white">100% Quality</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <div className="bg-white dark:bg-[#131C2D] rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 dark:border-slate-800 shadow-[0_20px_50px_rgba(11,25,44,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.35)] relative overflow-hidden transition-all">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0B192C] via-blue-500 to-[#0B192C] dark:from-blue-600 dark:via-cyan-400 dark:to-blue-600" />

            {submitted ? (
              <div className="text-center py-10 sm:py-14 px-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-3xl sm:text-4xl mx-auto mb-6 font-bold shadow-lg animate-bounce">
                  ✓
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0B192C] dark:text-white mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Message Received!
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 max-w-md mx-auto mb-8 leading-relaxed font-normal">
                  Thank you, <span className="font-semibold text-[#0B192C] dark:text-white">{submittedInfo.name || 'there'}</span>! We've received your request and will review your project details. Expect a reply at <span className="font-semibold text-blue-600 dark:text-blue-400">{submittedInfo.email || 'your email'}</span> within 24 hours.
                </p>
                <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                  <ButtonSecondary
                    onClick={() => {
                      setSubmitted(false);
                      setErrorMessage(null);
                      setFormData({
                        name: '',
                        email: '',
                        projectType: 'Website',
                        message: '',
                      });
                    }}
                    className="mx-auto text-xs sm:text-sm"
                  >
                    ← Send Another Message
                  </ButtonSecondary>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                <div className="mb-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Start Your Project
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-tech mt-1">
                    Fill out the scope details below to get a custom proposal.
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-red-700 dark:text-red-300 text-xs sm:text-sm flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 shrink-0 text-red-500 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{errorMessage}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setErrorMessage(null)}
                      className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-200 font-bold text-base cursor-pointer"
                      title="Dismiss error"
                    >
                      ✕
                    </button>
                  </div>
                )}

                {/* 2-Column Row: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="group">
                    <label className="flex items-center gap-1.5 text-[11px] font-mono-tech text-[#0B192C]/80 dark:text-slate-300 uppercase tracking-wider mb-2 font-semibold transition-colors duration-200 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 group-hover:text-[#0B192C]">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 group-focus-within:bg-blue-600 dark:group-focus-within:bg-blue-400 group-focus-within:scale-125 transition-all duration-200" />
                      <span>Your Name</span>
                      <span className="text-blue-600 dark:text-blue-400">*</span>
                    </label>
                    <input
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Smith"
                      className="contact-input-field w-full bg-[#F8FAFC] dark:bg-[#0F172A]/90 border border-slate-200/90 dark:border-slate-700/80 rounded-xl px-4 py-3.5 text-[#0B192C] dark:text-white placeholder-[#94A3B8] dark:placeholder-slate-500 text-xs sm:text-sm font-normal shadow-2xs hover:shadow-md hover:border-blue-400/50 dark:hover:border-slate-600 focus:outline-none focus:bg-white dark:focus:bg-[#0F172A] focus:border-[#0B192C] dark:focus:border-blue-500 focus:ring-4 focus:ring-[#0B192C]/10 dark:focus:ring-blue-500/20 focus:shadow-lg focus:shadow-[#0B192C]/5 dark:focus:shadow-blue-500/10"
                    />
                  </div>

                  <div className="group">
                    <label className="flex items-center gap-1.5 text-[11px] font-mono-tech text-[#0B192C]/80 dark:text-slate-300 uppercase tracking-wider mb-2 font-semibold transition-colors duration-200 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 group-hover:text-[#0B192C]">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 group-focus-within:bg-blue-600 dark:group-focus-within:bg-blue-400 group-focus-within:scale-125 transition-all duration-200" />
                      <span>Email Address</span>
                      <span className="text-blue-600 dark:text-blue-400">*</span>
                    </label>
                    <input
                      type="email"
                      autoComplete="email"
                      spellCheck={false}
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@company.com"
                      className="contact-input-field w-full bg-[#F8FAFC] dark:bg-[#0F172A]/90 border border-slate-200/90 dark:border-slate-700/80 rounded-xl px-4 py-3.5 text-[#0B192C] dark:text-white placeholder-[#94A3B8] dark:placeholder-slate-500 text-xs sm:text-sm font-normal shadow-2xs hover:shadow-md hover:border-blue-400/50 dark:hover:border-slate-600 focus:outline-none focus:bg-white dark:focus:bg-[#0F172A] focus:border-[#0B192C] dark:focus:border-blue-500 focus:ring-4 focus:ring-[#0B192C]/10 dark:focus:ring-blue-500/20 focus:shadow-lg focus:shadow-[#0B192C]/5 dark:focus:shadow-blue-500/10"
                    />
                  </div>
                </div>

                {/* Project Type (full-width row — Budget field removed) */}
                <div className="group">
                  <label className="flex items-center gap-1.5 text-[11px] font-mono-tech text-[#0B192C]/80 dark:text-slate-300 uppercase tracking-wider mb-2 font-semibold transition-colors duration-200 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 group-hover:text-[#0B192C]">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 group-focus-within:bg-blue-600 dark:group-focus-within:bg-blue-400 group-focus-within:scale-125 transition-all duration-200" />
                    <span>Project Type</span>
                    <span className="text-blue-600 dark:text-blue-400">*</span>
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="contact-input-field w-full bg-[#F8FAFC] dark:bg-[#0F172A]/90 border border-slate-200/90 dark:border-slate-700/80 rounded-xl px-4 py-3.5 pr-10 text-[#0B192C] dark:text-white text-xs sm:text-sm font-normal shadow-2xs hover:shadow-md hover:border-blue-400/50 dark:hover:border-slate-600 focus:outline-none focus:bg-white dark:focus:bg-[#0F172A] focus:border-[#0B192C] dark:focus:border-blue-500 focus:ring-4 focus:ring-[#0B192C]/10 dark:focus:ring-blue-500/20 focus:shadow-lg focus:shadow-[#0B192C]/5 dark:focus:shadow-blue-500/10 cursor-pointer appearance-none"
                    >
                      <option value="AI Automation">AI Automation</option>
                      <option value="AI Chatbot">AI Chatbot</option>
                      <option value="Agentic AI">Agentic AI</option>
                      <option value="Website">Website</option>
                      <option value="Landing Page">Landing Page</option>
                      <option value="E-commerce Store">E-commerce Store</option>
                      <option value="Web Application">Web Application</option>
                      <option value="Redesign & Rebuild">Redesign & Rebuild</option>
                      <option value="Maintenance & Support">Maintenance & Support</option>
                      <option value="Other">Other</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 group-focus-within:rotate-180 transition-all duration-300">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="group">
                  <label className="flex items-center gap-1.5 text-[11px] font-mono-tech text-[#0B192C]/80 dark:text-slate-300 uppercase tracking-wider mb-2 font-semibold transition-colors duration-200 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 group-hover:text-[#0B192C]">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 group-focus-within:bg-blue-600 dark:group-focus-within:bg-blue-400 group-focus-within:scale-125 transition-all duration-200" />
                    <span>Project Goals & Requirements</span>
                    <span className="text-blue-600 dark:text-blue-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your audience, key features, design preferences or launch date…"
                    className="contact-input-field w-full bg-[#F8FAFC] dark:bg-[#0F172A]/90 border border-slate-200/90 dark:border-slate-700/80 rounded-xl px-4 py-3.5 text-[#0B192C] dark:text-white placeholder-[#94A3B8] dark:placeholder-slate-500 text-xs sm:text-sm font-normal leading-relaxed resize-none shadow-2xs hover:shadow-md hover:border-blue-400/50 dark:hover:border-slate-600 focus:outline-none focus:bg-white dark:focus:bg-[#0F172A] focus:border-[#0B192C] dark:focus:border-blue-500 focus:ring-4 focus:ring-[#0B192C]/10 dark:focus:ring-blue-500/20 focus:shadow-lg focus:shadow-[#0B192C]/5 dark:focus:shadow-blue-500/10"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 bg-[#0B192C] dark:bg-blue-600 hover:bg-[#1E3A8A] dark:hover:bg-blue-500 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold text-sm sm:text-base rounded-xl transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 disabled:translate-y-0 flex items-center justify-center gap-2.5 group min-h-[48px]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Project Message</span>
                      <svg
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 font-mono-tech">
                  We only use your details to reply to you. No spam. See our{' '}
                  <a href="/privacy" className="underline underline-offset-2 hover:text-[#0B192C] dark:hover:text-white">Privacy Policy</a>.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
