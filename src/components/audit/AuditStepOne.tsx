import type { AuditQuestion } from './ServiceAuditConfig';
import { LucideIcon } from '../services/ServiceIcons';

interface AuditStepOneProps {
  q1: AuditQuestion;
  q2: AuditQuestion;
  answer1: string;
  answer2: string;
  error: string | null;
  onSelectAnswer1: (val: string) => void;
  onSelectAnswer2: (val: string) => void;
  onContinue: () => void;
}

export function AuditStepOne({
  q1,
  q2,
  answer1,
  answer2,
  error,
  onSelectAnswer1,
  onSelectAnswer2,
  onContinue,
}: AuditStepOneProps) {
  return (
    <div className="svc-hero-enter space-y-6">
      {/* Question 1 */}
      <fieldset>
        <legend
          className="text-sm sm:text-[15px] font-semibold text-[#0B192C] dark:text-slate-100 mb-3"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {q1.label}
        </legend>
        <div className="grid grid-cols-2 gap-2.5">
          {q1.options.map((opt) => {
            const selected = answer1 === opt;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={selected}
                onClick={() => onSelectAnswer1(opt)}
                className={`px-3.5 py-3 rounded-xl text-xs sm:text-sm font-medium text-left sm:text-center border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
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

      {/* Question 2 */}
      <fieldset>
        <legend
          className="text-sm sm:text-[15px] font-semibold text-[#0B192C] dark:text-slate-100 mb-3"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {q2.label}
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {q2.options.map((opt) => {
            const selected = answer2 === opt;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={selected}
                onClick={() => onSelectAnswer2(opt)}
                className={`px-3.5 py-3 rounded-xl text-xs sm:text-sm font-medium text-left sm:text-center border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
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

      {/* Full-Width Continue CTA */}
      <button
        type="button"
        onClick={onContinue}
        className="group w-full py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base text-white bg-violet-600 hover:bg-violet-500 active:scale-[0.99] shadow-lg shadow-violet-600/30 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0A1022]"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        <span>Continue</span>
        <LucideIcon
          name="arrow-right"
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      </button>
    </div>
  );
}
