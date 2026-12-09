import { useState, useRef, useEffect } from 'react';
import type { AuditServiceKey } from './ServiceAuditConfig';
import { LucideIcon, type LucideIconName } from '../services/ServiceIcons';

export interface AuditServiceOption {
  key: AuditServiceKey;
  label: string;
  tagline: string;
  icon: LucideIconName;
  gradient: string;
  shadow: string;
  activeBg: string;
  activeText: string;
  ringColor: string;
}

export const AUDIT_SERVICE_OPTIONS: AuditServiceOption[] = [
  {
    key: 'ai-automation',
    label: 'AI & Automation',
    tagline: 'Custom AI agents & workflow pipelines',
    icon: 'brain-circuit',
    gradient: 'from-cyan-500 via-blue-600 to-violet-600',
    shadow: 'shadow-cyan-500/25',
    activeBg: 'bg-cyan-50/95 dark:bg-cyan-500/15 border-cyan-300/90 dark:border-cyan-400/40',
    activeText: 'text-cyan-700 dark:text-cyan-300',
    ringColor: 'focus-visible:ring-cyan-500',
  },
  {
    key: 'web-software',
    label: 'Web & Software',
    tagline: 'Websites, SaaS & full-stack apps',
    icon: 'code-2',
    gradient: 'from-blue-600 via-sky-500 to-cyan-500',
    shadow: 'shadow-blue-600/25',
    activeBg: 'bg-blue-50/95 dark:bg-blue-500/15 border-blue-300/90 dark:border-blue-400/40',
    activeText: 'text-blue-700 dark:text-blue-300',
    ringColor: 'focus-visible:ring-blue-500',
  },
  {
    key: 'crm-systems',
    label: 'CRM & Systems',
    tagline: 'Custom CRMs, portals & ops dashboards',
    icon: 'briefcase',
    gradient: 'from-purple-600 via-violet-600 to-indigo-600',
    shadow: 'shadow-purple-600/25',
    activeBg: 'bg-purple-50/95 dark:bg-purple-500/15 border-purple-300/90 dark:border-purple-400/40',
    activeText: 'text-purple-700 dark:text-purple-300',
    ringColor: 'focus-visible:ring-purple-500',
  },
  {
    key: 'digital-growth',
    label: 'Growth & SEO',
    tagline: 'Technical SEO, speed & conversion lift',
    icon: 'trending-up',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    shadow: 'shadow-emerald-500/25',
    activeBg: 'bg-emerald-50/95 dark:bg-emerald-500/15 border-emerald-300/90 dark:border-emerald-400/40',
    activeText: 'text-emerald-700 dark:text-emerald-300',
    ringColor: 'focus-visible:ring-emerald-500',
  },
  {
    key: 'mobile-apps',
    label: 'Mobile Apps',
    tagline: 'iOS, Android & React Native builds',
    icon: 'smartphone',
    gradient: 'from-indigo-600 via-blue-600 to-violet-600',
    shadow: 'shadow-indigo-600/25',
    activeBg: 'bg-indigo-50/95 dark:bg-indigo-500/15 border-indigo-300/90 dark:border-indigo-400/40',
    activeText: 'text-indigo-700 dark:text-indigo-300',
    ringColor: 'focus-visible:ring-indigo-500',
  },
  {
    key: 'cloud-maintenance',
    label: 'Cloud & Support',
    tagline: 'Firebase, APIs, hosting & ongoing care',
    icon: 'cloud-upload',
    gradient: 'from-amber-500 via-orange-500 to-rose-500',
    shadow: 'shadow-amber-500/25',
    activeBg: 'bg-amber-50/95 dark:bg-amber-500/15 border-amber-300/90 dark:border-amber-400/40',
    activeText: 'text-amber-700 dark:text-amber-300',
    ringColor: 'focus-visible:ring-amber-500',
  },
];

interface AuditServiceDropdownProps {
  selectedKey: AuditServiceKey;
  onSelect: (key: AuditServiceKey) => void;
  align?: 'left' | 'right';
}

export function AuditServiceDropdown({
  selectedKey,
  onSelect,
  align = 'left',
}: AuditServiceDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  const active =
    AUDIT_SERVICE_OPTIONS.find((opt) => opt.key === selectedKey) ?? AUDIT_SERVICE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <span ref={containerRef} className="relative inline-block">
      {/* Colorful Animated Pill Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Select service for audit, currently ${active.label}`}
        className={`group relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm leading-none font-bold text-white bg-gradient-to-r ${active.gradient} shadow-md ${active.shadow} hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0A1022] ${active.ringColor} ${
          open ? 'ring-2 ring-violet-400/70 ring-offset-2 dark:ring-offset-[#0A1022]' : ''
        }`}
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        <LucideIcon name={active.icon} className="w-4 h-4 shrink-0 text-white/95" />
        <span className="whitespace-nowrap">{active.label}</span>
        <svg
          className={`w-4 h-4 shrink-0 text-white/90 transition-transform duration-200 ${
            open ? 'rotate-180' : 'group-hover:translate-y-0.5'
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* Animated Colorful Service Popover */}
      <div
        role="listbox"
        aria-label="Choose a WebSoul service"
        className={`absolute ${
          align === 'right' ? 'left-0 sm:left-auto sm:right-0 origin-top-left sm:origin-top-right' : 'left-0 origin-top-left'
        } top-full mt-2.5 z-50 w-[min(320px,calc(100vw-3rem))] rounded-2xl bg-white/98 dark:bg-[#0D152B]/98 backdrop-blur-xl border border-violet-200/90 dark:border-purple-500/35 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)] dark:shadow-[0_28px_70px_-15px_rgba(0,0,0,0.85),0_0_32px_-12px_rgba(139,92,246,0.35)] overflow-hidden transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
        }`}
      >
        {/* Top colorful gradient accent bar matched to active service */}
        <div
          className={`h-[2.5px] w-full bg-gradient-to-r ${active.gradient}`}
          aria-hidden="true"
        />

        <div className="px-3.5 py-2.5 border-b border-slate-100 dark:border-slate-800/90 flex items-center justify-between gap-2">
          <span className="text-[10px] font-mono-tech uppercase tracking-widest font-semibold text-slate-500 dark:text-slate-400">
            Select Service to Audit
          </span>
          <span className="text-[10px] font-mono-tech font-semibold px-2 py-0.5 rounded-full bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-cyan-300">
            {AUDIT_SERVICE_OPTIONS.length} services
          </span>
        </div>

        <div className="p-2 space-y-1 max-h-[340px] overflow-y-auto">
          {AUDIT_SERVICE_OPTIONS.map((option) => {
            const isSelected = option.key === active.key;
            return (
              <button
                key={option.key}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onSelect(option.key);
                  setOpen(false);
                }}
                className={`group w-full text-left flex items-center gap-3 px-2.5 py-2 rounded-xl border transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? option.activeBg
                    : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:translate-x-0.5'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg bg-gradient-to-br ${option.gradient} text-white flex items-center justify-center shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-105`}
                >
                  <LucideIcon name={option.icon} className="w-4 h-4" />
                </span>

                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-xs sm:text-[13px] font-bold leading-tight truncate ${
                      isSelected ? option.activeText : 'text-[#0B192C] dark:text-white'
                    }`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {option.label}
                  </span>
                  <span className="block text-[11px] font-normal text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {option.tagline}
                  </span>
                </span>

                {isSelected && (
                  <LucideIcon
                    name="check-circle"
                    className={`w-4 h-4 shrink-0 ${option.activeText}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </span>
  );
}
