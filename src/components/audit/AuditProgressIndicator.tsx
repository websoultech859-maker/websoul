interface AuditProgressIndicatorProps {
  currentStep: 1 | 2 | 3;
  timeEstimate: string;
}

export function AuditProgressIndicator({
  currentStep,
  timeEstimate,
}: AuditProgressIndicatorProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="text-[11px] font-mono-tech uppercase tracking-[0.14em] font-bold text-cyan-700 dark:text-cyan-400">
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
                  isCompletedOrActive
                    ? 'w-full bg-gradient-to-r from-violet-600 via-purple-500 to-cyan-400'
                    : 'w-0 bg-transparent'
                }`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
