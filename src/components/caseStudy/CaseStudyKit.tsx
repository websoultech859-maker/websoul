// Shared building blocks for the automation case study pages (/automations/*).
// Layout follows a consistent landing-page rhythm: breadcrumb → split hero → centered
// pill-headed sections → FAQ → related automations → closing CTA box.
import React, { useState } from 'react';
import { pathFor, linkClick } from '../../lib/links';
import { Reveal } from '../../motion';
import { LucideIcon, type LucideIconName } from '../services/ServiceIcons';

export const BOOKING_URL = 'https://websoul.trafft.com';
export const heading = { fontFamily: "'Space Grotesk', sans-serif" };

type Navigate = (page: any, id?: number) => void;

export type Tone = 'cyan' | 'blue' | 'emerald' | 'violet' | 'rose' | 'amber';

const TONES: Record<Tone, { box: string; text: string; dot: string }> = {
  cyan: { box: 'bg-cyan-500/10 border-cyan-500/25', text: 'text-cyan-600 dark:text-cyan-400', dot: 'bg-cyan-500' },
  blue: { box: 'bg-blue-500/10 border-blue-500/25', text: 'text-blue-600 dark:text-blue-400', dot: 'bg-blue-500' },
  emerald: { box: 'bg-emerald-500/10 border-emerald-500/25', text: 'text-emerald-600 dark:text-emerald-400', dot: 'bg-emerald-500' },
  violet: { box: 'bg-violet-500/10 border-violet-500/25', text: 'text-violet-600 dark:text-violet-400', dot: 'bg-violet-500' },
  rose: { box: 'bg-rose-500/10 border-rose-500/25', text: 'text-rose-600 dark:text-rose-400', dot: 'bg-rose-500' },
  amber: { box: 'bg-amber-500/10 border-amber-500/25', text: 'text-amber-600 dark:text-amber-400', dot: 'bg-amber-500' },
};

/* ------------------------------------------------------------------ */
/* Small primitives                                                    */
/* ------------------------------------------------------------------ */

export function Check({ className = 'w-4 h-4 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </svg>
  );
}

export function CheckCircle() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] mt-px shrink-0 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9.25" />
      <path d="m8 12.5 2.6 2.6L16 9.5" />
    </svg>
  );
}

export function Cross() {
  return (
    <svg viewBox="0 0 20 20" className="w-4 h-4 mt-0.5 shrink-0 text-rose-500" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="m5.5 5.5 9 9m0-9-9 9" />
    </svg>
  );
}

function Arrow({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

/** Rounded pill label used above every section heading. */
export function Pill({ children, dot = false }: { children: React.ReactNode; dot?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-cyan-600/25 dark:border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-300">
      {dot ? <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.18)]" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

/** Gradient-coloured part of a two-tone heading. */
export function Accent({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 dark:from-indigo-400 dark:via-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
      {children}
    </span>
  );
}

export function IconBox({ icon, tone = 'blue', size = 'md' }: { icon: LucideIconName; tone?: Tone; size?: 'md' | 'lg' }) {
  const t = TONES[tone];
  const dim = size === 'lg' ? 'h-12 w-12' : 'h-11 w-11';
  return (
    <span className={`inline-flex ${dim} items-center justify-center rounded-xl border ${t.box} ${t.text}`}>
      <LucideIcon name={icon} className="w-5 h-5" />
    </span>
  );
}

export type CtaLink = { label: string; href: string; external?: boolean; onClick?: (e: React.MouseEvent) => void };

function CtaAnchor({ cta, variant }: { cta: CtaLink; variant: 'primary' | 'secondary' }) {
  const cls =
    variant === 'primary'
      ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/25 hover:-translate-y-0.5'
      : 'border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 text-[#0B192C] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800';
  return (
    <a
      href={cta.href}
      onClick={cta.onClick}
      {...(cta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-4 text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em] transition-all duration-200 cursor-pointer ${cls}`}
    >
      {cta.label}
      {variant === 'primary' ? <Arrow /> : null}
    </a>
  );
}

export function CtaRow({ primary, secondary, center = false }: { primary: CtaLink; secondary?: CtaLink; center?: boolean }) {
  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${center ? 'sm:justify-center' : ''}`}>
      <CtaAnchor cta={primary} variant="primary" />
      {secondary ? <CtaAnchor cta={secondary} variant="secondary" /> : null}
    </div>
  );
}

export function TrustChecks({ items, center = false }: { items: string[]; center?: boolean }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 ${center ? 'justify-center' : ''}`}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-1.5 text-xs font-semibold text-[#475569] dark:text-slate-400">
          <Check className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          {t}
        </li>
      ))}
    </ul>
  );
}

export function TagList({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((t) => (
        <li key={t} className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 px-2.5 py-1 text-xs font-mono-tech text-[#475569] dark:text-slate-300">
          {t}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Page frame                                                          */
/* ------------------------------------------------------------------ */

export function CaseStudyShell({ children }: { children: React.ReactNode }) {
  return (
    <article className="relative overflow-hidden bg-white dark:bg-[#0B1120] text-[#334155] dark:text-slate-300 transition-colors duration-300">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[720px]" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[1100px] rounded-full bg-gradient-to-b from-blue-500/10 via-indigo-500/5 to-transparent blur-3xl dark:from-indigo-500/20 dark:via-blue-500/10" />
        <div className="absolute top-40 right-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-500/10" />
      </div>
      <div className="relative">{children}</div>
    </article>
  );
}

export function Section({ id, children, className = '', labelledBy }: { id?: string; children: React.ReactNode; className?: string; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-16 sm:py-24 scroll-mt-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">{children}</div>
    </section>
  );
}

/** Centered pill + two-tone heading + lead, used to open every section. */
export function SectionHeading({
  id,
  pill,
  title,
  accent,
  lead,
  align = 'center',
}: {
  id?: string;
  pill?: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  lead?: React.ReactNode;
  align?: 'center' | 'left';
}) {
  const center = align === 'center';
  return (
    <Reveal className={`${center ? 'text-center mx-auto' : ''} max-w-3xl mb-10 sm:mb-14`}>
      {pill ? <div className="mb-5"><Pill>{pill}</Pill></div> : null}
      <h2 id={id} className="text-3xl sm:text-4xl lg:text-[2.9rem] font-bold tracking-tight leading-[1.1] text-[#0B192C] dark:text-white" style={heading}>
        {title}
        {accent ? <> <Accent>{accent}</Accent></> : null}
      </h2>
      {lead ? <p className="mt-5 text-base sm:text-lg leading-8 text-[#475569] dark:text-slate-400">{lead}</p> : null}
    </Reveal>
  );
}

export function Breadcrumb({ navigate, current }: { navigate: Navigate; current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-8">
      <a
        href={pathFor('automations')}
        onClick={linkClick(() => navigate('automations'))}
        className="hover:text-slate-700 dark:hover:text-slate-300 transition-colors cursor-pointer"
      >
        Automations
      </a>
      <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m9 18 6-6-6-6" />
      </svg>
      <span aria-current="page" className="text-slate-600 dark:text-slate-400">{current}</span>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

/**
 * Animated phone demo shown on the right of the hero.
 * "call" = voice transcript (purple avatar, live level bars, speaker labels);
 * "chat" = message thread (green avatar, no labels).
 * Messages fade up one by one (0.3s + 1.1s each); status cards follow (1.2s + 2.2s each). Plays once.
 */
export type HeroDemoData = {
  kind: 'call' | 'chat';
  title: string;
  status: string;
  /** Speaker labels for a call transcript: [assistant, person]. */
  labels?: [string, string];
  messages: { from: 'b' | 'u'; text: string; meta: string }[];
  toasts: { icon: LucideIconName; title: string; sub: string; tone: 'emerald' | 'indigo' | 'amber' }[];
};

const DEMO_TOAST_TONES = {
  emerald: 'bg-emerald-500/15 text-emerald-400',
  indigo: 'bg-indigo-500/15 text-indigo-300',
  amber: 'bg-amber-500/15 text-amber-400',
};
const DEMO_TOAST_POSITIONS = ['top-16 left-0', 'top-60 -left-4 sm:-left-6', 'bottom-6 left-0'];

export function HeroDemo({ demo }: { demo: HeroDemoData }) {
  const isCall = demo.kind === 'call';
  const [botLabel, userLabel] = demo.labels ?? ['', ''];
  return (
    <div className="relative h-[580px] w-full max-w-[420px] mx-auto" aria-hidden="true">
      <div className="absolute right-0 left-0 mx-auto sm:left-auto sm:right-4 top-0 w-[290px] h-[570px] rounded-[38px] bg-[#0c1322] border border-white/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,.7),0_0_0_8px_#111827] overflow-hidden">
        <div className="bg-[#122036] px-4 py-4 flex items-center gap-3 border-b border-white/10">
          <div
            className={`w-9 h-9 rounded-full grid place-items-center text-white ${
              isCall ? 'bg-gradient-to-br from-violet-500 to-indigo-700' : 'bg-gradient-to-br from-emerald-500 to-emerald-700'
            }`}
          >
            <LucideIcon name={isCall ? 'phone-call' : 'message-square'} className={isCall ? 'w-4 h-4' : 'w-[18px] h-[18px]'} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-white leading-tight truncate">{demo.title}</p>
            <p className="text-[11px] text-emerald-400 font-semibold truncate">{demo.status}</p>
          </div>
          {isCall ? (
            <span className="ml-auto flex items-end gap-0.5 h-4">
              {[0, 1, 2, 3].map((n) => (
                <span key={n} className="cs-demo-bar w-0.5 bg-emerald-400 rounded" style={{ animationDelay: `${n * 0.15}s` }} />
              ))}
            </span>
          ) : null}
        </div>
        <div className="p-3.5 flex flex-col gap-2 text-[12.5px]">
          {demo.messages.map((m, i) => {
            const user = m.from === 'u';
            return (
              <div
                key={i}
                className={`cs-demo-in max-w-[84%] px-3 py-2 rounded-2xl leading-snug ${
                  user ? 'self-end bg-indigo-600 text-white rounded-br-sm' : 'self-start bg-[#18243a] text-slate-100 rounded-bl-sm'
                }`}
                style={{ animationDelay: `${0.3 + i * 1.1}s` }}
              >
                {isCall ? (
                  <span className={`block text-[9.5px] font-bold uppercase tracking-wider mb-0.5 ${user ? 'text-indigo-200' : 'text-violet-300'}`}>
                    {user ? userLabel : botLabel}
                  </span>
                ) : null}
                {m.text}
                <span className={`block text-[10px] mt-1 ${user ? 'text-indigo-200' : 'text-slate-500'}`}>{m.meta}</span>
              </div>
            );
          })}
        </div>
        <p className="absolute bottom-3 inset-x-0 text-center text-[9.5px] font-semibold text-slate-600">Example conversation</p>
      </div>
      {demo.toasts.map((t, i) => (
        <div
          key={t.title}
          className={`cs-demo-in absolute ${DEMO_TOAST_POSITIONS[i % 3]} bg-[#111827]/95 backdrop-blur border border-white/10 rounded-2xl px-3.5 py-3 flex items-center gap-3 shadow-[0_20px_50px_-15px_rgba(0,0,0,.8)]`}
          style={{ animationDelay: `${1.2 + i * 2.2}s`, animationDuration: '0.5s' }}
        >
          <div className={`w-9 h-9 rounded-xl grid place-items-center shrink-0 ${DEMO_TOAST_TONES[t.tone]}`}>
            <LucideIcon name={t.icon} className="w-[18px] h-[18px]" />
          </div>
          <div>
            <p className="text-[13px] font-bold text-white leading-tight">{t.title}</p>
            <p className="text-[11px] text-slate-400 font-semibold">{t.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CaseStudyHero({
  navigate,
  crumb,
  badge,
  title,
  accent,
  lead,
  primary,
  secondary,
  checks,
  demo,
}: {
  navigate: Navigate;
  crumb: string;
  badge: string;
  title: React.ReactNode;
  accent: React.ReactNode;
  lead: React.ReactNode;
  primary: CtaLink;
  secondary?: CtaLink;
  checks: string[];
  demo: HeroDemoData;
}) {
  return (
    <div className="pt-24">
      <section className="py-12 md:py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none bg-violet-600/10" aria-hidden="true" />
        <div className="absolute top-20 left-0 w-80 h-80 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumb navigate={navigate} current={crumb} />
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_.9fr] gap-14 items-center">
            <div>
              <div className="cs-pop inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-widest mb-6 bg-cyan-500/10 border-cyan-500/20 text-cyan-700 dark:text-cyan-400">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
                </span>
                {badge}
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-6 text-[#0B192C] dark:text-white leading-[1.04]" style={heading}>
                {title}{' '}
                <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">{accent}</span>
              </h1>
              <div className="text-sm sm:text-base text-[#475569] dark:text-slate-400 leading-relaxed font-semibold mb-9 max-w-2xl">{lead}</div>
              <div className="flex flex-col sm:flex-row gap-3">
                <HeroButton cta={primary} primary />
                {secondary ? <HeroButton cta={secondary} /> : null}
              </div>
              <div className="mt-9">
                <div className="flex flex-wrap gap-x-6 gap-y-2.5">
                  {checks.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#475569] dark:text-slate-400">
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <HeroDemo demo={demo} />
          </div>
        </div>
      </section>
    </div>
  );
}

function HeroButton({ cta, primary = false }: { cta: CtaLink; primary?: boolean }) {
  return (
    <a
      href={cta.href}
      onClick={cta.onClick}
      {...(cta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 font-bold text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer ${
        primary
          ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'
          : 'bg-slate-900/5 hover:bg-slate-900/10 border border-slate-900/10 text-[#0B192C] dark:bg-white/5 dark:hover:bg-white/10 dark:border-white/10 dark:text-slate-200'
      }`}
    >
      {cta.label}
      {primary ? (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      ) : null}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Media                                                               */
/* ------------------------------------------------------------------ */

function BrowserFrame({ src, alt, url, width, height, eager = false, demo = true }: { src: string; alt: string; url: string; width: number; height: number; eager?: boolean; demo?: boolean }) {
  return (
    <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-[#0B1020]">
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-white/10 bg-[#111a33]">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
        </div>
        <span className="text-[11px] font-mono-tech text-slate-400 truncate min-w-0">{url}</span>
        {demo ? (
          <span className="ml-auto shrink-0 rounded-md bg-amber-400/15 text-amber-300 text-[10px] font-mono-tech uppercase tracking-wider px-2 py-0.5">Demo data</span>
        ) : null}
      </div>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" width={width} height={height} className="block w-full h-auto" />
    </div>
  );
}

export function Screenshot({ src, alt, caption, url, width = 1440, height = 900 }: { src: string; alt: string; caption: string; url: string; width?: number; height?: number }) {
  return (
    <figure className="min-w-0 h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3 sm:p-4">
      <BrowserFrame src={src} alt={alt} url={url} width={width} height={height} />
      <figcaption className="mt-3 px-1 text-sm leading-6 text-[#475569] dark:text-slate-400">{caption}</figcaption>
    </figure>
  );
}

export function Phone({ src, alt, caption, width, height }: { src: string; alt: string; caption: string; width: number; height: number }) {
  return (
    <figure className="min-w-0 mx-auto w-full max-w-[320px]">
      <div className="rounded-[2.2rem] border-[10px] border-[#0B192C] dark:border-slate-700 bg-[#0B192C] shadow-2xl overflow-hidden">
        <img src={src} alt={alt} loading="lazy" decoding="async" width={width} height={height} className="block w-full h-auto" />
      </div>
      <figcaption className="mt-4 text-xs text-center text-[#64748B] dark:text-slate-500">{caption}</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */

const cardBase = 'h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/70 transition-colors hover:border-slate-300 dark:hover:border-slate-700';

/** Problem / feature card: icon box, title, body. */
export function IconCard({ icon, tone = 'rose', title, body, badge }: { icon: LucideIconName; tone?: Tone; title: string; body: React.ReactNode; badge?: string }) {
  return (
    <div className={`${cardBase} p-6 sm:p-7`}>
      <div className="flex items-start justify-between gap-3">
        <IconBox icon={icon} tone={tone} />
        {badge ? <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-500">{badge}</span> : null}
      </div>
      <h3 className="mt-7 text-[17px] font-bold text-[#0B192C] dark:text-white" style={heading}>{title}</h3>
      <div className="mt-3 text-sm leading-6 text-[#475569] dark:text-slate-400">{body}</div>
    </div>
  );
}

export function CardGrid({ children, cols = 4 }: { children: React.ReactNode; cols?: 2 | 3 | 4 }) {
  const c = cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : cols === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2';
  return <div className={`grid grid-cols-1 ${c} gap-5 sm:gap-6`}>{children}</div>;
}

/** Numbered step card: icon, STEP 0n, title, tag chip, body and a check list. */
export function StepCard({
  n,
  icon,
  title,
  tag,
  body,
  points = [],
  footer,
}: {
  n: number;
  icon: LucideIconName;
  title: string;
  tag?: string;
  body: React.ReactNode;
  points?: React.ReactNode[];
  footer?: React.ReactNode;
}) {
  return (
    <div className={`${cardBase} p-6 sm:p-7 flex flex-col`}>
      <IconBox icon={icon} tone="violet" />
      <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600 dark:text-indigo-400">Step {String(n).padStart(2, '0')}</p>
      <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-[#0B192C] dark:text-white" style={heading}>{title}</h3>
      {tag ? (
        <span className="mt-3 self-start rounded-md border border-cyan-600/25 dark:border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
          {tag}
        </span>
      ) : null}
      <div className="mt-4 text-sm leading-6 text-[#475569] dark:text-slate-400">{body}</div>
      {points.length ? (
        <ul className="mt-5 space-y-2.5">
          {points.map((p, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-[#334155] dark:text-slate-300">
              <CheckCircle />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {footer ? <div className="mt-auto pt-6">{footer}</div> : null}
    </div>
  );
}

/** Two-panel results box: explanation on the left, headline numbers on the right. */
export function ResultsPanel({
  eyebrow,
  title,
  body,
  stats,
  footnote,
}: {
  eyebrow: string;
  title: string;
  body: React.ReactNode;
  stats: { value: React.ReactNode; label: string; note?: string }[];
  footnote?: React.ReactNode;
}) {
  return (
    <Reveal>
      <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/70">
        <div className="p-7 sm:p-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#64748B] dark:text-slate-400">{eyebrow}</p>
          <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0B192C] dark:text-white" style={heading}>{title}</h3>
          <div className="mt-4 text-sm sm:text-base leading-7 text-[#475569] dark:text-slate-400">{body}</div>
          {footnote ? <div className="mt-6 text-xs leading-5 text-[#64748B] dark:text-slate-500">{footnote}</div> : null}
        </div>
        <dl className="grid grid-cols-2 gap-px bg-slate-200 dark:bg-slate-800 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800">
          {stats.map((s) => (
            <div key={s.label} className="bg-gradient-to-br from-blue-50/80 to-white dark:from-[#141a33] dark:to-[#0F172A] p-6 sm:p-8">
              <dd className="text-3xl sm:text-[2.6rem] font-bold tracking-tight leading-none" style={heading}>
                <Accent>{s.value}</Accent>
              </dd>
              <dt className="mt-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B192C] dark:text-slate-200">{s.label}</dt>
              {s.note ? <dd className="mt-1.5 text-xs leading-5 text-[#64748B] dark:text-slate-500">{s.note}</dd> : null}
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}

/** "Them vs us" table. A row whose `usWins` is false shows a neutral tick on the other side. */
export function CompareTable({
  themLabel,
  usLabel,
  rows,
}: {
  themLabel: string;
  usLabel: string;
  rows: { row: string; them: string; us: string; usWins?: boolean }[];
}) {
  return (
    <Reveal>
      {/* Phones: one card per row */}
      <ul className="sm:hidden space-y-3">
        {rows.map((r) => {
          const wins = r.usWins !== false;
          return (
            <li key={r.row} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/70 p-4">
              <p className="text-sm font-bold text-[#0B192C] dark:text-white">{r.row}</p>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-500">{themLabel}</p>
              <p className="mt-1 flex gap-2 text-sm text-[#475569] dark:text-slate-400">{wins ? <Cross /> : <Check />}<span>{r.them}</span></p>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-400">{usLabel}</p>
              <p className="mt-1 flex gap-2 text-sm font-semibold text-[#0B192C] dark:text-white">{wins ? <CheckCircle /> : null}<span>{r.us}</span></p>
            </li>
          );
        })}
      </ul>
      <div className="hidden sm:block overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/70">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800">
              <th scope="col" className="w-[22%] px-5 py-4"><span className="sr-only">Compared on</span></th>
              <th scope="col" className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-500">{themLabel}</th>
              <th scope="col" className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-400 bg-blue-50/70 dark:bg-blue-500/[0.06]">{usLabel}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {rows.map((r) => {
              const wins = r.usWins !== false;
              return (
                <tr key={r.row} className="align-top">
                  <th scope="row" className="px-5 py-4 font-bold text-[#0B192C] dark:text-white">{r.row}</th>
                  <td className="px-5 py-4 text-[#475569] dark:text-slate-400">
                    <span className="flex gap-2.5">{wins ? <Cross /> : <Check />}<span>{r.them}</span></span>
                  </td>
                  <td className="px-5 py-4 font-semibold text-[#0B192C] dark:text-white bg-blue-50/70 dark:bg-blue-500/[0.06]">
                    <span className="flex gap-2.5">{wins ? <CheckCircle /> : <span className="w-[18px] shrink-0" />}<span>{r.us}</span></span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function FaqList({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        const panelId = `faq-panel-${i}`;
        return (
          <div key={f.q} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/70">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left text-[15px] font-bold text-[#0B192C] dark:text-white cursor-pointer"
                style={heading}
              >
                {f.q}
                <span aria-hidden="true" className={`text-xl leading-none text-blue-600 dark:text-indigo-400 transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}>+</span>
              </button>
            </h3>
            <div id={panelId} hidden={!isOpen} className="px-5 sm:px-6 pb-5 -mt-1 text-sm leading-7 text-[#475569] dark:text-slate-400">
              {f.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Related automations ("Works well with")                             */
/* ------------------------------------------------------------------ */

export type AutomationKey = 'ai-hiring-agent' | 'payloadpipe' | 'hospital-ai';

export const AUTOMATIONS: {
  key: AutomationKey;
  title: string;
  category: string;
  icon: LucideIconName;
  tone: Tone;
  description: string;
  highlights: string[];
  tags: string[];
}[] = [
  {
    key: 'ai-hiring-agent',
    title: 'AI Hiring Agent',
    category: 'AI voice & proctoring',
    icon: 'user-check',
    tone: 'violet',
    description:
      'Autonomous recruitment engine that conducts dynamic voice interviews, enforces real-time MediaPipe anti-cheat proctoring, and automatically syncs Google Calendar invites.',
    highlights: ['Round 1 screening automated', '24/7 global candidate availability', 'Real-time integrity monitoring'],
    tags: ['Gemini AI', 'MediaPipe', 'Web Speech API', 'Google Calendar', 'MySQL', 'Next.js'],
  },
  {
    key: 'payloadpipe',
    title: 'PayloadPipe',
    category: 'Lead routing',
    icon: 'webhook',
    tone: 'cyan',
    description:
      'Takes leads from Google Ads, website forms, Stripe and Meta (via your connector), cleans and de-duplicates them, and delivers them to your CRM within seconds, with a client dashboard. Zero leads lost across our failure tests.',
    highlights: ['59 / 59 live tests passed', '1–3 s typical delivery', '0 leads lost in failure tests'],
    tags: ['n8n', 'Supabase', 'Next.js', 'Google Ads', 'Meta Lead Ads', 'Stripe'],
  },
  {
    key: 'hospital-ai',
    title: 'Hospital AI',
    category: 'Healthcare · WhatsApp & SMS',
    icon: 'calendar-check',
    tone: 'emerald',
    description:
      'A clinic assistant on WhatsApp and SMS that books, moves and cancels appointments from the real doctor schedule, sends reminders, collects ratings and hands patients to staff, with a front-desk dashboard and a multi-clinic owner console.',
    highlights: ['24/7 patient replies', '57 / 57 end-to-end checks passed', '0 cross-clinic reads'],
    tags: ['n8n', 'WhatsApp Cloud API', 'Twilio SMS', 'Gemini AI', 'Supabase', 'Next.js'],
  },
];

export function AutomationCard({ item, navigate, cta = 'View case study' }: { item: (typeof AUTOMATIONS)[number]; navigate?: Navigate; cta?: string }) {
  const t = TONES[item.tone];
  return (
    <a
      href={pathFor(item.key)}
      onClick={navigate ? linkClick(() => navigate(item.key)) : undefined}
      className={`${cardBase} group flex flex-col p-6 sm:p-7 cursor-pointer hover:-translate-y-0.5 transition-transform`}
      aria-label={`View ${item.title} automation case study`}
    >
      <IconBox icon={item.icon} tone={item.tone} />
      <p className={`mt-6 text-[11px] font-bold uppercase tracking-[0.14em] ${t.text}`}>{item.category}</p>
      <h3 className="mt-1.5 text-xl font-bold text-[#0B192C] dark:text-white" style={heading}>{item.title}</h3>
      <p className="mt-3 text-sm leading-6 text-[#475569] dark:text-slate-400">{item.description}</p>
      <ul className="mt-5 space-y-2 border-t border-slate-200 dark:border-slate-800 pt-5">
        {item.highlights.map((h) => (
          <li key={h} className="flex items-center gap-2.5 text-[13px] font-semibold text-[#334155] dark:text-slate-300">
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${t.dot}`} aria-hidden="true" />
            {h}
          </li>
        ))}
      </ul>
      <span className={`mt-auto pt-6 inline-flex items-center gap-1.5 text-[13px] font-bold ${t.text}`}>
        {cta}
        <Arrow className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
      </span>
    </a>
  );
}

export function WorksWellWith({ current, navigate }: { current: AutomationKey; navigate: Navigate }) {
  const items = AUTOMATIONS.filter((a) => a.key !== current);
  return (
    <Section labelledBy="cs-related">
      <Reveal>
        <h2 id="cs-related" className="mb-8 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white" style={heading}>
          Works Well With
        </h2>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {items.map((a) => (
          <Reveal key={a.key}>
            <AutomationCard item={a} navigate={navigate} cta="Learn more" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing CTA box                                                     */
/* ------------------------------------------------------------------ */

export function FinalCta({
  icon,
  title,
  accent,
  lead,
  primary,
  secondary,
  checks,
}: {
  icon: LucideIconName;
  title: React.ReactNode;
  accent?: React.ReactNode;
  lead: React.ReactNode;
  primary: CtaLink;
  secondary?: CtaLink;
  checks?: string[];
}) {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-b from-blue-50 to-white dark:from-[#151a3a] dark:to-[#0F172A] px-6 py-14 sm:px-12 sm:py-20 text-center">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <IconBox icon={icon} tone="violet" size="lg" />
              <h2 className="mx-auto mt-7 max-w-3xl text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-[#0B192C] dark:text-white" style={heading}>
                {title}
                {accent ? (
                  <>
                    <br />
                    <Accent>{accent}</Accent>
                  </>
                ) : null}
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-8 text-[#475569] dark:text-slate-400">{lead}</p>
              <div className="mt-9">
                <CtaRow primary={primary} secondary={secondary} center />
              </div>
              {checks?.length ? (
                <div className="mt-8">
                  <TrustChecks items={checks} center />
                </div>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Navigation helper for in-app links used as CTAs. */
export function internalCta(label: string, page: string, navigate: Navigate): CtaLink {
  return { label, href: pathFor(page), onClick: linkClick(() => navigate(page)) };
}

/* ------------------------------------------------------------------ */
/* Test results and pricing                                            */
/* ------------------------------------------------------------------ */

export function ProofCard({ title, result, body }: { title: string; result: string; body: string }) {
  return (
    <div className={`${cardBase} p-6`}>
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-500">{title}</p>
      <p className="mt-3 flex items-start gap-2 text-lg font-bold text-[#0B192C] dark:text-white" style={heading}>
        <CheckCircle />
        {result}
      </p>
      <p className="mt-2 text-sm leading-6 text-[#475569] dark:text-slate-400">{body}</p>
    </div>
  );
}

export function PlanCard({
  name,
  blurb,
  price,
  per = '/ month',
  setup,
  points,
  featured = false,
  cta,
}: {
  name: string;
  blurb?: string;
  price: string;
  per?: string;
  setup: string;
  points: string[];
  featured?: boolean;
  cta: CtaLink;
}) {
  return (
    <div
      className={`h-full flex flex-col rounded-2xl p-6 sm:p-8 border ${
        featured
          ? 'border-blue-600 dark:border-indigo-500 bg-gradient-to-b from-blue-50 to-white dark:from-[#171c3d] dark:to-[#111827] shadow-xl shadow-blue-600/10'
          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/70'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-bold text-[#0B192C] dark:text-white" style={heading}>{name}</h3>
        {featured ? <Pill>Recommended</Pill> : null}
      </div>
      {blurb ? <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-400">{blurb}</p> : null}
      <p className="mt-6 flex items-baseline gap-1.5">
        <span className="text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white" style={heading}>{price}</span>
        <span className="text-sm text-[#64748B] dark:text-slate-400">{per}</span>
      </p>
      <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">{setup}</p>
      <ul className="mt-6 space-y-2.5 flex-1 border-t border-slate-200 dark:border-slate-800 pt-6">
        {points.map((f) => (
          <li key={f} className="flex gap-2.5 text-sm text-[#334155] dark:text-slate-300"><CheckCircle />{f}</li>
        ))}
      </ul>
      <a
        href={cta.href}
        {...(cta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={`mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
          featured
            ? 'bg-blue-600 hover:bg-blue-500 text-white'
            : 'border border-slate-300 dark:border-slate-700 text-[#0B192C] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
        }`}
      >
        {cta.label}
      </a>
    </div>
  );
}

/** Three-column flow: inputs → the system's ordered steps → outputs. */
export function FlowDiagram({
  inLabel,
  inputs,
  coreLabel,
  steps,
  outLabel,
  outputs,
}: {
  inLabel: string;
  inputs: { name: string; detail: string }[];
  coreLabel: string;
  steps: { name: string; detail: string }[];
  outLabel: string;
  outputs: { name: string; detail: string }[];
}) {
  const side = (label: string, items: { name: string; detail: string }[]) => (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111827]/60 p-5">
      <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#64748B] dark:text-slate-400">{label}</h3>
      <ul className="space-y-2.5">
        {items.map((s) => (
          <li key={s.name} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-3.5 py-3">
            <span className="block text-sm font-bold text-[#0B192C] dark:text-white">{s.name}</span>
            <span className="block text-xs leading-5 text-[#64748B] dark:text-slate-400">{s.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  const arrow = (
    <div className="flex items-center justify-center text-blue-600 dark:text-indigo-400" aria-hidden="true">
      <Arrow className="w-6 h-6 rotate-90 lg:rotate-0" />
    </div>
  );
  return (
    <Reveal>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.4fr_auto_1fr] gap-4 lg:gap-3 items-stretch">
        {side(inLabel, inputs)}
        {arrow}
        <div className="rounded-2xl border-2 border-blue-600/60 dark:border-indigo-500/60 bg-blue-50/60 dark:bg-indigo-500/[0.07] p-5">
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-700 dark:text-indigo-300">{coreLabel}</h3>
          <ol className="space-y-2.5">
            {steps.map((s, i) => (
              <li key={s.name} className="flex gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-3.5 py-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-600 text-[11px] font-bold text-white">{i + 1}</span>
                <span>
                  <span className="block text-sm font-bold text-[#0B192C] dark:text-white">{s.name}</span>
                  <span className="block text-xs leading-5 text-[#64748B] dark:text-slate-400">{s.detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        {arrow}
        {side(outLabel, outputs)}
      </div>
    </Reveal>
  );
}

/** Card with an icon header and a name/detail list (e.g. lead sources, clinic outputs). */
export function ListCard({ icon, tone = 'blue', title, items }: { icon: LucideIconName; tone?: Tone; title: string; items: { name: string; detail: string }[] }) {
  return (
    <div className={`${cardBase} p-6 sm:p-7`}>
      <div className="flex items-center gap-3">
        <IconBox icon={icon} tone={tone} />
        <h3 className="text-lg font-bold text-[#0B192C] dark:text-white" style={heading}>{title}</h3>
      </div>
      <ul className="mt-5 space-y-3">
        {items.map((s) => (
          <li key={s.name} className="flex gap-2.5">
            <CheckCircle />
            <span>
              <span className="block text-sm font-bold text-[#0B192C] dark:text-white">{s.name}</span>
              <span className="block text-xs leading-5 text-[#64748B] dark:text-slate-400">{s.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Calculator                                                          */
/* ------------------------------------------------------------------ */

export type CalcInput = {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  default: number;
  unit?: 'number' | 'percent' | 'money' | 'minutes' | 'hours';
};

export type CalcResult = {
  /** Small caps label above the headline figure. */
  label: string;
  yearly: number;
  monthly: number;
  count: number;
  /** Line under the figure; supports {month}, {count}, {half}. */
  sub: string;
  /** Dashed callout; supports {month}, {count}, {half}. */
  recover: string;
  tone: 'loss' | 'gain';
};

export type CalculatorConfig = {
  title: React.ReactNode;
  accent: React.ReactNode;
  lead: string;
  inputs: CalcInput[];
  compute: (v: Record<string, number>) => CalcResult;
  cta: CtaLink;
  footnote: string;
};

const CURRENCIES = [
  { symbol: '£', label: '£ GBP' },
  { symbol: '$', label: '$ USD' },
  { symbol: '€', label: '€ EUR' },
];

/** Slider calculator: inputs on the left, a live yearly estimate on the right. */
export function Calculator({ config, id = 'calculator' }: { config: CalculatorConfig; id?: string }) {
  const [currency, setCurrency] = useState('£');
  const [values, setValues] = useState<Record<string, number>>(() => Object.fromEntries(config.inputs.map((i) => [i.id, i.default])));
  const r = config.compute(values);
  const money = (n: number) => currency + Math.round(n).toLocaleString('en-GB');
  const fill = (t: string) =>
    t.replace('{month}', money(r.monthly)).replace('{count}', Math.round(r.count).toLocaleString('en-GB')).replace('{half}', money(r.yearly / 2));
  const show = (i: CalcInput, v: number) => {
    switch (i.unit) {
      case 'percent':
        return `${v}%`;
      case 'money':
        return money(v);
      case 'minutes':
        return `${v} min`;
      case 'hours':
        return `${v} hrs`;
      default:
        return v.toLocaleString('en-GB');
    }
  };
  const loss = r.tone === 'loss';

  return (
    <Section id={id} labelledBy={`${id}-heading`}>
      <SectionHeading id={`${id}-heading`} pill="Calculator" title={config.title} accent={config.accent} lead={config.lead} />
      <Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/70 shadow-xl shadow-slate-900/5">
          <div className="p-6 sm:p-9 space-y-7">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-bold text-[#0B192C] dark:text-white">Currency</span>
              <div className="flex gap-1.5" role="group" aria-label="Currency">
                {CURRENCIES.map((c) => (
                  <button
                    key={c.symbol}
                    type="button"
                    aria-pressed={currency === c.symbol}
                    onClick={() => setCurrency(c.symbol)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                      currency === c.symbol
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            {config.inputs.map((i) => (
              <div key={i.id}>
                <label htmlFor={`${id}-${i.id}`} className="flex justify-between gap-4 text-sm font-bold text-[#0B192C] dark:text-white mb-3">
                  <span>{i.label}</span>
                  <output htmlFor={`${id}-${i.id}`} className="text-cyan-600 dark:text-cyan-400 tabular-nums shrink-0">
                    {show(i, values[i.id])}
                  </output>
                </label>
                <input
                  id={`${id}-${i.id}`}
                  type="range"
                  min={i.min}
                  max={i.max}
                  step={i.step}
                  value={values[i.id]}
                  onChange={(e) => setValues((prev) => ({ ...prev, [i.id]: Number(e.target.value) }))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>
            ))}
          </div>
          <div
            className={`p-6 sm:p-9 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-white/5 flex flex-col justify-center bg-gradient-to-b ${
              loss ? 'from-rose-500/[0.07]' : 'from-emerald-500/[0.07]'
            } to-transparent`}
            aria-live="polite"
          >
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">{r.label}</p>
            <p className={`text-5xl sm:text-6xl font-black tracking-tight tabular-nums my-2 leading-none ${loss ? 'text-rose-500 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
              {money(r.yearly)}
            </p>
            <p className="text-sm text-[#475569] dark:text-slate-400 font-semibold mb-6">{fill(r.sub)}</p>
            <div className="rounded-xl border border-dashed border-emerald-500/40 bg-emerald-500/5 px-4 py-3.5 text-sm text-[#0B192C] dark:text-slate-200 font-semibold mb-6">
              {fill(r.recover)}
            </div>
            <a
              href={config.cta.href}
              onClick={config.cta.onClick}
              {...(config.cta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-indigo-600/20 cursor-pointer"
            >
              {config.cta.label}
              <Arrow className="w-3.5 h-3.5" />
            </a>
            <p className="mt-4 text-[11px] text-slate-500 font-semibold leading-relaxed">{config.footnote}</p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
