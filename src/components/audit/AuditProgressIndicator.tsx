import type { AuditFormTheme } from './auditThemes';

interface AuditProgressIndicatorProps {
  currentStep: 1 | 2 | 3;
  timeEstimate: string;
  theme: AuditFormTheme;
}

export function AuditProgressIndicator({
  currentStep,
  timeEstimate,
  theme,
}: AuditProgressIndicatorProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between gap-3 mb-3">
        <span
          className={`text-[11px] font-mono-tech uppercase tracking-[0.14em] font-bold transition-colors duration-300 ${theme.stepLabel}`}
        >
          STEP {currentStep} OF 3
        </span>
        <span className="text-xs font-mono-tech text-slate-500 dark:text-slate-400">
          {timeEstimate}
        </span>
      </div>

      {/* Three horizontal progress bars */}
      <div
        className="grid grid-cols-3 gap-2"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={3}
        aria-valuenow={currentStep}
        aria-label={`Audit form step ${currentStep} of 3`}
      >
        {[1, 2, 3].map((step) => {
          const isCompletedOrActive = step <= currentStep;
          return (
            <div
              key={step}
              className="h-1.5 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800"
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ease-out ${
                  isCompletedOrActive ? `w-full ${theme.progressBar}` : 'w-0 bg-transparent'
                }`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
