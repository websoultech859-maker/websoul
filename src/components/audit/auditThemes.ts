import type { AuditServiceKey } from './ServiceAuditConfig';

export interface AuditFormTheme {
  cardBorder: string;
  topRim: string;
  eyebrowText: string;
  stepLabel: string;
  progressBar: string;
  optionSelected: string;
  optionIdleHover: string;
  ring: string;
  ctaButton: string;
  inputAccent: string;
  asterisk: string;
  lockIcon: string;
  serviceHighlight: string;
}

const AUDIT_THEMES: Record<AuditServiceKey, AuditFormTheme> = {
  'ai-automation': {
    cardBorder:
      'border-cyan-200/95 dark:border-cyan-400/35 shadow-[0_24px_65px_-20px_rgba(6,182,212,0.16)] dark:shadow-[0_28px_75px_-20px_rgba(0,0,0,0.75),0_0_40px_-18px_rgba(34,211,238,0.28)]',
    topRim: 'bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500',
    eyebrowText: 'text-cyan-700 dark:text-cyan-400',
    stepLabel: 'text-cyan-700 dark:text-cyan-400',
    progressBar: 'bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500',
    optionSelected:
      'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-cyan-500 dark:from-cyan-500 dark:to-blue-600 dark:border-cyan-400 shadow-md shadow-cyan-600/25 font-semibold',
    optionIdleHover:
      'hover:border-cyan-400/75 dark:hover:border-cyan-400/60 hover:bg-cyan-50/60 dark:hover:bg-cyan-500/10',
    ring: 'focus-visible:ring-cyan-500',
    ctaButton:
      'text-white bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 hover:from-cyan-500 hover:via-blue-500 hover:to-violet-500 shadow-lg shadow-cyan-600/25 hover:shadow-xl hover:shadow-cyan-600/35 focus-visible:ring-cyan-400',
    inputAccent:
      'hover:border-cyan-400/75 dark:hover:border-cyan-400/60 focus:border-cyan-600 dark:focus:border-cyan-400 focus:ring-cyan-500/15 dark:focus:ring-cyan-400/20',
    asterisk: 'text-cyan-600 dark:text-cyan-400',
    lockIcon: 'text-cyan-600 dark:text-cyan-400',
    serviceHighlight: 'text-cyan-700 dark:text-cyan-300',
  },

  contact: {
    cardBorder:
      'border-cyan-200/95 dark:border-cyan-400/35 shadow-[0_24px_65px_-20px_rgba(6,182,212,0.16)] dark:shadow-[0_28px_75px_-20px_rgba(0,0,0,0.75),0_0_40px_-18px_rgba(34,211,238,0.28)]',
    topRim: 'bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500',
    eyebrowText: 'text-cyan-700 dark:text-cyan-400',
    stepLabel: 'text-cyan-700 dark:text-cyan-400',
    progressBar: 'bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500',
    optionSelected:
      'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-cyan-500 dark:from-cyan-500 dark:to-blue-600 dark:border-cyan-400 shadow-md shadow-cyan-600/25 font-semibold',
    optionIdleHover:
      'hover:border-cyan-400/75 dark:hover:border-cyan-400/60 hover:bg-cyan-50/60 dark:hover:bg-cyan-500/10',
    ring: 'focus-visible:ring-cyan-500',
    ctaButton:
      'text-white bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 hover:from-cyan-500 hover:via-blue-500 hover:to-violet-500 shadow-lg shadow-cyan-600/25 hover:shadow-xl hover:shadow-cyan-600/35 focus-visible:ring-cyan-400',
    inputAccent:
      'hover:border-cyan-400/75 dark:hover:border-cyan-400/60 focus:border-cyan-600 dark:focus:border-cyan-400 focus:ring-cyan-500/15 dark:focus:ring-cyan-400/20',
    asterisk: 'text-cyan-600 dark:text-cyan-400',
    lockIcon: 'text-cyan-600 dark:text-cyan-400',
    serviceHighlight: 'text-cyan-700 dark:text-cyan-300',
  },

  'web-software': {
    cardBorder:
      'border-blue-200/95 dark:border-blue-400/35 shadow-[0_24px_65px_-20px_rgba(37,99,235,0.16)] dark:shadow-[0_28px_75px_-20px_rgba(0,0,0,0.75),0_0_40px_-18px_rgba(59,130,246,0.3)]',
    topRim: 'bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400',
    eyebrowText: 'text-blue-700 dark:text-sky-400',
    stepLabel: 'text-blue-700 dark:text-sky-400',
    progressBar: 'bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400',
    optionSelected:
      'bg-gradient-to-r from-blue-600 to-sky-500 text-white border-blue-500 dark:from-blue-500 dark:to-cyan-500 dark:border-sky-400 shadow-md shadow-blue-600/25 font-semibold',
    optionIdleHover:
      'hover:border-blue-400/75 dark:hover:border-sky-400/60 hover:bg-blue-50/60 dark:hover:bg-blue-500/10',
    ring: 'focus-visible:ring-blue-500',
    ctaButton:
      'text-white bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 hover:from-blue-500 hover:via-sky-400 hover:to-cyan-400 shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 focus-visible:ring-blue-400',
    inputAccent:
      'hover:border-blue-400/75 dark:hover:border-sky-400/60 focus:border-blue-600 dark:focus:border-sky-400 focus:ring-blue-500/15 dark:focus:ring-sky-400/20',
    asterisk: 'text-blue-600 dark:text-sky-400',
    lockIcon: 'text-blue-600 dark:text-sky-400',
    serviceHighlight: 'text-blue-700 dark:text-sky-300',
  },

  'crm-systems': {
    cardBorder:
      'border-violet-200/95 dark:border-purple-500/35 shadow-[0_24px_65px_-20px_rgba(124,58,237,0.16)] dark:shadow-[0_28px_75px_-20px_rgba(0,0,0,0.75),0_0_40px_-18px_rgba(139,92,246,0.32)]',
    topRim: 'bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500',
    eyebrowText: 'text-violet-700 dark:text-violet-400',
    stepLabel: 'text-violet-700 dark:text-violet-400',
    progressBar: 'bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500',
    optionSelected:
      'bg-gradient-to-r from-purple-600 to-violet-600 text-white border-violet-500 dark:from-purple-500 dark:to-violet-600 dark:border-violet-400 shadow-md shadow-violet-600/25 font-semibold',
    optionIdleHover:
      'hover:border-violet-400/75 dark:hover:border-violet-400/60 hover:bg-violet-50/60 dark:hover:bg-violet-500/10',
    ring: 'focus-visible:ring-violet-500',
    ctaButton:
      'text-white bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 hover:from-purple-500 hover:via-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-600/30 hover:shadow-xl hover:shadow-violet-600/35 focus-visible:ring-violet-400',
    inputAccent:
      'hover:border-violet-400/75 dark:hover:border-violet-400/60 focus:border-violet-600 dark:focus:border-violet-400 focus:ring-violet-500/15 dark:focus:ring-violet-400/20',
    asterisk: 'text-violet-600 dark:text-violet-400',
    lockIcon: 'text-violet-600 dark:text-violet-400',
    serviceHighlight: 'text-violet-700 dark:text-violet-300',
  },

  'digital-growth': {
    cardBorder:
      'border-emerald-200/95 dark:border-emerald-400/35 shadow-[0_24px_65px_-20px_rgba(5,150,105,0.16)] dark:shadow-[0_28px_75px_-20px_rgba(0,0,0,0.75),0_0_40px_-18px_rgba(16,185,129,0.28)]',
    topRim: 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-400',
    eyebrowText: 'text-emerald-700 dark:text-emerald-400',
    stepLabel: 'text-emerald-700 dark:text-emerald-400',
    progressBar: 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-400',
    optionSelected:
      'bg-gradient-to-r from-emerald-600 to-teal-500 text-white border-emerald-500 dark:from-emerald-500 dark:to-teal-500 dark:border-emerald-400 shadow-md shadow-emerald-600/25 font-semibold',
    optionIdleHover:
      'hover:border-emerald-400/75 dark:hover:border-emerald-400/60 hover:bg-emerald-50/60 dark:hover:bg-emerald-500/10',
    ring: 'focus-visible:ring-emerald-500',
    ctaButton:
      'text-white bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 hover:from-emerald-500 hover:via-teal-400 hover:to-cyan-400 shadow-lg shadow-emerald-600/25 hover:shadow-xl hover:shadow-emerald-600/35 focus-visible:ring-emerald-400',
    inputAccent:
      'hover:border-emerald-400/75 dark:hover:border-emerald-400/60 focus:border-emerald-600 dark:focus:border-emerald-400 focus:ring-emerald-500/15 dark:focus:ring-emerald-400/20',
    asterisk: 'text-emerald-600 dark:text-emerald-400',
    lockIcon: 'text-emerald-600 dark:text-emerald-400',
    serviceHighlight: 'text-emerald-700 dark:text-emerald-300',
  },

  'mobile-apps': {
    cardBorder:
      'border-indigo-200/95 dark:border-indigo-400/35 shadow-[0_24px_65px_-20px_rgba(79,70,229,0.16)] dark:shadow-[0_28px_75px_-20px_rgba(0,0,0,0.75),0_0_40px_-18px_rgba(99,102,241,0.3)]',
    topRim: 'bg-gradient-to-r from-indigo-600 via-blue-500 to-violet-500',
    eyebrowText: 'text-indigo-700 dark:text-indigo-400',
    stepLabel: 'text-indigo-700 dark:text-indigo-400',
    progressBar: 'bg-gradient-to-r from-indigo-600 via-blue-500 to-violet-500',
    optionSelected:
      'bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-indigo-500 dark:from-indigo-500 dark:to-violet-600 dark:border-indigo-400 shadow-md shadow-indigo-600/25 font-semibold',
    optionIdleHover:
      'hover:border-indigo-400/75 dark:hover:border-indigo-400/60 hover:bg-indigo-50/60 dark:hover:bg-indigo-500/10',
    ring: 'focus-visible:ring-indigo-500',
    ctaButton:
      'text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 hover:from-indigo-500 hover:via-blue-500 hover:to-violet-500 shadow-lg shadow-indigo-600/30 hover:shadow-xl hover:shadow-indigo-600/35 focus-visible:ring-indigo-400',
    inputAccent:
      'hover:border-indigo-400/75 dark:hover:border-indigo-400/60 focus:border-indigo-600 dark:focus:border-indigo-400 focus:ring-indigo-500/15 dark:focus:ring-indigo-400/20',
    asterisk: 'text-indigo-600 dark:text-indigo-400',
    lockIcon: 'text-indigo-600 dark:text-indigo-400',
    serviceHighlight: 'text-indigo-700 dark:text-indigo-300',
  },

  'cloud-maintenance': {
    cardBorder:
      'border-amber-200/95 dark:border-amber-400/35 shadow-[0_24px_65px_-20px_rgba(217,119,6,0.16)] dark:shadow-[0_28px_75px_-20px_rgba(0,0,0,0.75),0_0_40px_-18px_rgba(245,158,11,0.28)]',
    topRim: 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500',
    eyebrowText: 'text-amber-700 dark:text-amber-400',
    stepLabel: 'text-amber-700 dark:text-amber-400',
    progressBar: 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500',
    optionSelected:
      'bg-gradient-to-r from-amber-500 to-orange-600 text-white border-amber-500 dark:from-amber-500 dark:to-orange-500 dark:border-amber-400 shadow-md shadow-amber-600/25 font-semibold',
    optionIdleHover:
      'hover:border-amber-400/75 dark:hover:border-amber-400/60 hover:bg-amber-50/60 dark:hover:bg-amber-500/10',
    ring: 'focus-visible:ring-amber-500',
    ctaButton:
      'text-white bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-400 hover:via-orange-500 hover:to-rose-400 shadow-lg shadow-amber-600/25 hover:shadow-xl hover:shadow-amber-600/35 focus-visible:ring-amber-400',
    inputAccent:
      'hover:border-amber-400/75 dark:hover:border-amber-400/60 focus:border-amber-600 dark:focus:border-amber-400 focus:ring-amber-500/15 dark:focus:ring-amber-400/20',
    asterisk: 'text-amber-600 dark:text-amber-400',
    lockIcon: 'text-amber-600 dark:text-amber-400',
    serviceHighlight: 'text-amber-700 dark:text-amber-300',
  },
};

export function getAuditFormTheme(key: AuditServiceKey): AuditFormTheme {
  return AUDIT_THEMES[key] ?? AUDIT_THEMES['ai-automation'];
}
