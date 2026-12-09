import type { AuditQuestion } from './ServiceAuditConfig';
import { LucideIcon } from '../services/ServiceIcons';

interface AuditStepTwoProps {
  multiQuestion: AuditQuestion;
  businessTypeQuestion: AuditQuestion;
  timelineQuestion: AuditQuestion;
  selectedMulti: string[];
  businessType: string;
  timeline: string;
  error: string | null;
  onToggleMulti: (val: string) => void;
  onSelectBusinessType: (val: string) => void;
  onSelectTimeline: (val: string) => void;
  onBack: () => void;
  onContinue: () => void;
}

export function AuditStepTwo({
  multiQuestion,
  businessTypeQuestion,
  timelineQuestion,
  selectedMulti,
  businessType,
  timeline,
  error,
  onToggleMulti,
  onSelectBusinessType,
  onSelectTimeline,
  onBack,
  onContinue,
}: AuditStepTwoProps) {
  return (
    <div className="svc-hero-enter space-y-6">
      {/* Question 1: Multi-select */}
      <fieldset>
        <legend
          className="text-sm sm:text-[15px] font-semibold text-[#0B192C] dark:text-slate-100 mb-3"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {multiQuestion.label}
        </legend>
        <div className="flex flex-wrap gap-2">
          {multiQuestion.options.map((opt) => {
            const selected = selectedMulti.includes(opt);
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={selected}
                onClick={() => onToggleMulti(opt)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  selected
                    ? 'bg-violet-600 text-white border-violet-500 dark:bg-violet-600 dark:border-violet-400 shadow-md shadow-violet-600/25 font-semibold'
                    : 'bg-slate-50 dark:bg-[#0D162C] text-[#334155] dark:text-slate-300 border-slate-200/90 dark:border-slate-700/80 hover:border-violet-400/70 dark:hover:border-violet-400/60 hover:bg-violet-50/50 dark:hover:bg-violet-500/10'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[10px] font-bold border ${
                    selected
                      ? 'bg-white/20 border-white/40 text-white'
                      : 'border-slate-300 dark:border-slate-600 text-transparent'
                  }`}
                >
                  ✓
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Question 2: Business Type */}
      <fieldset>
        <legend
          className="text-sm sm:text-[15px] font-semibold text-[#0B192C] dark:text-slate-100 mb-3"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {businessTypeQuestion.label}
        </legend>
        <div className="flex flex-wrap gap-2">
          {businessTypeQuestion.options.map((opt) => {
            const selected = businessType === opt;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={selected}
                onClick={() => onSelectBusinessType(opt)}
                className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  selected
                    ? 'bg-violet-600 text-white border-violet-500 dark:bg-violet-600 dark:border-violet-400 shadow-md shadow-violet-600/25 font-semibold'
                    : 'bg-slate-50 dark:bg-[#0D162C] text-[#334155] dark:text-slate-300 border-slate-200/90 dark:border-slate-700/80 hover:border-violet-400/70 dark:hover:border-violet-400/60 hover:bg-violet-50/50 dark:hover:bg-violet-500/10'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Question 3: Timeline */}
      <fieldset>
        <legend
          className="text-sm sm:text-[15px] font-semibold text-[#0B192C] dark:text-slate-100 mb-3"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {timelineQuestion.label}
        </legend>
        <div className="grid grid-cols-2 gap-2.5">
          {timelineQuestion.options.map((opt) => {
            const selected = timeline === opt;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={selected}
                onClick={() => onSelectTimeline(opt)}
                className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-center border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  selected
                    ? 'bg-violet-600 text-white border-violet-500 dark:bg-violet-600 dark:border-violet-400 shadow-md shadow-violet-600/25 font-semibold'
                    : 'bg-slate-50 dark:bg-[#0D162C] text-[#334155] dark:text-slate-300 border-slate-200/90 dark:border-slate-700/80 hover:border-violet-400/70 dark:hover:border-violet-400/60 hover:bg-violet-50/50 dark:hover:bg-violet-500/10'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="text-xs text-rose-600 dark:text-rose-400 font-medium">
          {error}
        </p>
      )}

      {/* Back + Continue Buttons */}
      <div className="flex items-center gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-[#334155] dark:text-slate-300 bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200/80 dark:hover:bg-slate-700/90 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer shrink-0"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          ← Back
        </button>

        <button
          type="button"
          onClick={onContinue}
          className="group flex-1 py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base text-white bg-violet-600 hover:bg-violet-500 active:scale-[0.99] shadow-lg shadow-violet-600/30 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0A1022]"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <span>Continue</span>
          <LucideIcon
            name="arrow-right"
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </button>
      </div>
    </div>
  );
}
