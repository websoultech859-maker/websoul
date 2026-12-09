import { LucideIcon } from '../services/ServiceIcons';

export type ContactPreference = 'WhatsApp' | 'Phone call' | 'Email';

export interface StepThreeValues {
  name: string;
  email: string;
  preferredContact: ContactPreference;
  phone: string;
  website: string;
  notes: string;
}

export interface StepThreeErrors {
  name?: string;
  email?: string;
  phone?: string;
  website?: string;
}

interface AuditStepThreeProps {
  values: StepThreeValues;
  errors: StepThreeErrors;
  notesPlaceholder: string;
  submitLabel: string;
  loading: boolean;
  submitError: string | null;
  onChange: <K extends keyof StepThreeValues>(key: K, value: StepThreeValues[K]) => void;
  onDismissError: () => void;
  onBack: () => void;
}

const CONTACT_METHODS: ContactPreference[] = ['WhatsApp', 'Phone call', 'Email'];

const FIELD_CLASS =
  'contact-input-field w-full bg-slate-50 dark:bg-[#070C1A] border border-slate-200/95 dark:border-slate-700/85 rounded-xl px-4 py-3 text-[#0B192C] dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs sm:text-sm font-normal hover:border-violet-400/70 dark:hover:border-violet-400/60 focus:outline-none focus:bg-white dark:focus:bg-[#0A1124] focus:border-violet-600 dark:focus:border-violet-400 focus:ring-4 focus:ring-violet-500/15 dark:focus:ring-violet-500/20';

export function AuditStepThree({
  values,
  errors,
  notesPlaceholder,
  submitLabel,
  loading,
  submitError,
  onChange,
  onDismissError,
  onBack,
}: AuditStepThreeProps) {
  const phoneRequired =
    values.preferredContact === 'WhatsApp' || values.preferredContact === 'Phone call';

  return (
    <div className="svc-hero-enter space-y-4 sm:space-y-5">
      {submitError && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/45 border border-rose-200 dark:border-rose-800/70 text-rose-700 dark:text-rose-300 text-xs sm:text-sm flex items-center justify-between gap-3"
        >
          <span>{submitError}</span>
          <button
            type="button"
            onClick={onDismissError}
            aria-label="Dismiss error"
            className="font-bold cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>
      )}

      {/* Row 1: Your name & Work email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="audit-step3-name"
            className="block text-xs font-semibold text-[#0B192C] dark:text-slate-200 mb-1.5"
          >
            Your name <span className="text-violet-600 dark:text-violet-400">*</span>
          </label>
          <input
            id="audit-step3-name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            value={values.name}
            onChange={(e) => onChange('name', e.target.value)}
            placeholder="Jane Smith"
            className={`${FIELD_CLASS} ${errors.name ? '!border-rose-400 dark:!border-rose-500' : ''}`}
          />
          {errors.name && (
            <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="audit-step3-email"
            className="block text-xs font-semibold text-[#0B192C] dark:text-slate-200 mb-1.5"
          >
            Work email <span className="text-violet-600 dark:text-violet-400">*</span>
          </label>
          <input
            id="audit-step3-email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            required
            aria-invalid={Boolean(errors.email)}
            value={values.email}
            onChange={(e) => onChange('email', e.target.value)}
            placeholder="jane@company.com"
            className={`${FIELD_CLASS} ${errors.email ? '!border-rose-400 dark:!border-rose-500' : ''}`}
          />
          {errors.email && (
            <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">{errors.email}</p>
          )}
        </div>
      </div>

      {/* Best way to reach you */}
      <fieldset>
        <legend className="block text-xs font-semibold text-[#0B192C] dark:text-slate-200 mb-2">
          Best way to reach you
        </legend>
        <div className="grid grid-cols-3 gap-2">
          {CONTACT_METHODS.map((method) => {
            const selected = values.preferredContact === method;
            return (
              <button
                key={method}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange('preferredContact', method)}
                className={`px-2.5 py-2.5 rounded-xl text-xs font-semibold text-center border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  selected
                    ? 'bg-violet-600 text-white border-violet-500 dark:bg-violet-600 dark:border-violet-400 shadow-md shadow-violet-600/25'
                    : 'bg-slate-50 dark:bg-[#0D162C] text-[#334155] dark:text-slate-300 border-slate-200/90 dark:border-slate-700/80 hover:border-violet-400/70 dark:hover:border-violet-400/60'
                }`}
              >
                {method}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Row 2: Mobile / WhatsApp (conditionally required) & Website (optional) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="audit-step3-phone"
            className="block text-xs font-semibold text-[#0B192C] dark:text-slate-200 mb-1.5"
          >
            Mobile / WhatsApp{' '}
            {phoneRequired ? (
              <span className="text-violet-600 dark:text-violet-400">*</span>
            ) : (
              <span className="text-slate-400 font-normal">(optional)</span>
            )}
          </label>
          <input
            id="audit-step3-phone"
            type="tel"
            autoComplete="tel"
            required={phoneRequired}
            aria-invalid={Boolean(errors.phone)}
            value={values.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            placeholder="+44 7700 900077"
            className={`${FIELD_CLASS} ${errors.phone ? '!border-rose-400 dark:!border-rose-500' : ''}`}
          />
          {errors.phone && (
            <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="audit-step3-website"
            className="block text-xs font-semibold text-[#0B192C] dark:text-slate-200 mb-1.5"
          >
            Website <span className="text-slate-400 font-normal">(optional)</span>
          </label>
          <input
            id="audit-step3-website"
            type="url"
            autoComplete="url"
            aria-invalid={Boolean(errors.website)}
            value={values.website}
            onChange={(e) => onChange('website', e.target.value)}
            placeholder="https://yourcompany.com"
            className={`${FIELD_CLASS} ${errors.website ? '!border-rose-400 dark:!border-rose-500' : ''}`}
          />
          {errors.website && (
            <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">{errors.website}</p>
          )}
        </div>
      </div>

      {/* Full-width Optional Notes */}
      <div>
        <label
          htmlFor="audit-step3-notes"
          className="block text-xs font-semibold text-[#0B192C] dark:text-slate-200 mb-1.5"
        >
          Anything we should know?{' '}
          <span className="text-slate-400 font-normal">(optional)</span>
        </label>
        <textarea
          id="audit-step3-notes"
          rows={3}
          value={values.notes}
          onChange={(e) => onChange('notes', e.target.value)}
          placeholder={notesPlaceholder}
          className={`${FIELD_CLASS} resize-none leading-relaxed`}
        />
      </div>

      {/* Back + Prominent Purple Submit Button */}
      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <button
          type="button"
          disabled={loading}
          onClick={onBack}
          className="px-5 py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-[#334155] dark:text-slate-300 bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200/80 dark:hover:bg-slate-700/90 border border-slate-200 dark:border-slate-700 disabled:opacity-50 transition-colors cursor-pointer shrink-0"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          ← Back
        </button>

        <button
          type="submit"
          disabled={loading}
          className="group flex-1 py-3.5 px-6 rounded-xl font-bold text-xs sm:text-sm tracking-wider uppercase text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-violet-600/30 hover:shadow-xl hover:shadow-violet-600/35 active:scale-[0.99] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0A1022]"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Sending Audit Request...</span>
            </>
          ) : (
            <>
              <span>{submitLabel}</span>
              <LucideIcon
                name="arrow-right"
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
