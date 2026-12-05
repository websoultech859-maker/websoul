import React, { useState } from 'react';
import {
  ECOSYSTEM_ITEMS,
  type IntegrationCategory,
} from '../../data/servicesData';
import { Reveal } from '../../motion';

const CATEGORIES: IntegrationCategory[] = [
  'All',
  'AI & Models',
  'Automation',
  'Workspace & Messaging',
  'Cloud & Data',
];

function TechGlyph({ glyph }: { glyph: string }) {
  const cls = 'w-5 h-5 shrink-0';
  switch (glyph) {
    case 'openai':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="#10A37F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3a4.5 4.5 0 0 1 4.1 2.65A4.5 4.5 0 0 1 19.5 13a4.5 4.5 0 0 1-3.4 4.35A4.5 4.5 0 0 1 12 21a4.5 4.5 0 0 1-4.1-2.65A4.5 4.5 0 0 1 4.5 11a4.5 4.5 0 0 1 3.4-4.35A4.5 4.5 0 0 1 12 3Z" />
          <polygon points="12 8.2 15.3 10.1 15.3 13.9 12 15.8 8.7 13.9 8.7 10.1" />
        </svg>
      );
    case 'gemini':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10Z" fill="url(#gemGrad)" />
          <defs>
            <linearGradient id="gemGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4285F4" />
              <stop offset="0.55" stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'n8n':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 4h4v4H7V4Zm6 6h4v4h-4v-4ZM3 16h4v4H3v-4Zm14 0h4v4h-4v-4Z" fill="#EA4B71" />
          <path d="M11 6h2v6h-2V6Zm-4 6h6v2H7v-2Zm10 0h2v4h-2v-4Zm-10 2h2v2H7v-2Z" fill="#EA4B71" />
        </svg>
      );
    case 'make':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 6h4.2l2.1 6L11.4 6h3.2l2.1 6L18.8 6H21l-3.2 12h-3.1l-1.7-5.8L11.3 18H8.1L3 6Z" fill="#7C3AED" />
        </svg>
      );
    case 'zapier':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M11 2h2v7.1l5.02-5.02 1.4 1.42L14.4 10.5h7.1v2h-7.1l5.02 5-1.4 1.42L13 13.9V21h-2v-7.1l-5.02 5.02-1.4-1.42 5.02-5H2v-2h7.6L4.58 5.5l1.4-1.42L11 9.1V2Z" fill="#FF4A00" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Z" fill="#25D366" fillOpacity="0.16" stroke="#25D366" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M9.3 8.8c-.2-.5-.4-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1-1.1 2.5s1.1 2.9 1.3 3.1c.2.2 2.2 3.5 5.4 4.7 2.7 1 3.2.8 3.8.8.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.4l-2-1c-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1Z" fill="#25D366" />
        </svg>
      );
    case 'workspace':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="2" fill="#4285F4" />
          <rect x="13" y="3" width="8" height="8" rx="2" fill="#EA4335" />
          <rect x="3" y="13" width="8" height="8" rx="2" fill="#FBBC05" />
          <rect x="13" y="13" width="8" height="8" rx="2" fill="#34A853" />
        </svg>
      );
    case 'gmail':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="5" width="19" height="14" rx="2.5" stroke="#EA4335" strokeWidth="1.9" />
          <path d="m3.5 7 8.5 6 8.5-6" stroke="#EA4335" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'calendar':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="17" rx="2.5" stroke="#1A73E8" strokeWidth="1.9" />
          <path d="M3 9.5h18M8 2.5v3M16 2.5v3" stroke="#1A73E8" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M9.5 14h2.5v3.5M14.5 14h.01" stroke="#34A853" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'api':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m18 16 4-4-4-4" />
          <path d="m6 8-4 4 4 4" />
          <path d="m14.5 4-5 16" />
        </svg>
      );
    case 'firebase':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3.89 15.672L6.16 3.428c.067-.36.544-.454.747-.156l2.973 4.364L3.89 15.672z" fill="#FFA000" />
          <path d="M13.435 8.784l-2.457-4.664a.434.434 0 00-.776 0L3.84 15.68l9.595-6.896z" fill="#F57C00" />
          <path d="M20.16 15.672l-2.585-13.43c-.073-.38-.58-.456-.757-.113l-3.383 6.643 6.725 6.9z" fill="#FFCA28" />
          <path d="M3.84 15.68l7.632 4.4a1.87 1.87 0 001.888 0l7.632-4.4-8.576 5.07a.936.936 0 01-.952 0L3.84 15.68z" fill="#FFCA28" />
        </svg>
      );
    case 'stripe':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C17.712.748 15.223.23 12.607.23 6.945.23 3.02 3.195 3.02 8.01c0 7.377 10.158 6.208 10.158 9.388 0 1.054-.925 1.547-2.28 1.547-2.613 0-5.385-1.163-7.25-2.164l-.946 5.602c1.942.923 4.887 1.488 7.77 1.488 5.864 0 9.948-2.868 9.948-7.854 0-7.85-10.444-6.529-10.444-9.367Z" fill="#635BFF" />
        </svg>
      );
    case 'cloudinary':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="#3448C5" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.8 8.3 4.5 4.5 0 0 0 6.5 19Z" />
          <path d="M12 15v-5m0 0-2 2m2-2 2 2" stroke="#38BDF8" />
        </svg>
      );
    case 'postgres':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c-2.49 0-4.5-2.01-4.5-4.5S10.51 7.5 13 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5z" fill="#336791" />
        </svg>
      );
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 1.5c-.3 0-.5.2-.6.5C9.6 7.2 5 10.3 5 15c0 3.9 3.1 7 7 7s7-3.1 7-7c0-4.7-4.6-7.8-6.4-13-.1-.3-.3-.5-.6-.5zm0 3.2c1.8 3.8 5 6.6 5 10.3 0 2.8-2.2 5-5 5v-15.3z" fill="#47A248" />
        </svg>
      );
  }
}

export function IntegrationsEcosystem() {
  const [selectedCategory, setSelectedCategory] = useState<IntegrationCategory>('All');

  const visibleItems =
    selectedCategory === 'All'
      ? ECOSYSTEM_ITEMS
      : ECOSYSTEM_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="integrations-ecosystem"
      className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-[#0B1120] transition-colors duration-300"
      aria-labelledby="integrations-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-700 dark:text-cyan-400 font-semibold block mb-2.5">
                Integrations &amp; Technology Ecosystem
              </span>
              <h2
                id="integrations-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Connected to the Platforms Your Business Runs On
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-slate-400 leading-relaxed">
                We build custom integrations using official APIs, OAuth workflows, and signed
                webhooks across AI models, automation engines, workspace tools, and cloud databases.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                      active
                        ? 'bg-[#0B192C] text-white border-[#0B192C] dark:bg-cyan-500 dark:text-slate-950 dark:border-cyan-400 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                    }`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Technology Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {visibleItems.map((item) => (
            <div
              key={item.name}
              style={
                {
                  '--card-accent': item.brandHex,
                  '--card-accent-2': '#38bdf8',
                } as React.CSSProperties
              }
              className="svc-card p-4 sm:p-5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700/80 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <TechGlyph glyph={item.glyph} />
                  </div>
                  <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/90 text-slate-500 dark:text-slate-400">
                    {item.category}
                  </span>
                </div>
                <h3
                  className="text-sm sm:text-base font-bold text-[#0B192C] dark:text-white mb-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {item.name}
                </h3>
                <p className="text-xs text-[#475569] dark:text-slate-400 leading-relaxed">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">
          All trademarks belong to their respective owners. Integrations are implemented via standard developer APIs, webhooks, and OAuth based on your project requirements.
        </p>
      </div>
    </section>
  );
}
