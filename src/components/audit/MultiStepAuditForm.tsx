import React, { useState, useEffect, useRef } from 'react';
import { getAuditConfig, type AuditServiceKey } from './ServiceAuditConfig';
import { getAuditFormTheme } from './auditThemes';
import { AuditProgressIndicator } from './AuditProgressIndicator';
import { AuditServiceDropdown } from './AuditServiceDropdown';
import { AuditStepOne } from './AuditStepOne';
import { AuditStepTwo } from './AuditStepTwo';
import {
  AuditStepThree,
  type StepThreeValues,
  type StepThreeErrors,
} from './AuditStepThree';
import {
  isValidEmail,
  isValidOptionalUrl,
  isValidPhone,
  sendInquiryEmail,
} from '../../services/contactSubmission';
import { LucideIcon } from '../services/ServiceIcons';

interface MultiStepAuditFormProps {
  /** 'contact' on ContactPage, or one of the 6 service category IDs on ServicesPage. */
  serviceKey: string;
  /** Enables an inline colorful service selector dropdown in the heading (used on ContactPage). */
  allowServiceSelector?: boolean;
}

const INITIAL_STEP3: StepThreeValues = {
  name: '',
  email: '',
  preferredContact: 'WhatsApp',
  phone: '',
  website: '',
  notes: '',
};

export function MultiStepAuditForm({
  serviceKey,
  allowServiceSelector = false,
}: MultiStepAuditFormProps) {
  const [selectedServiceKey, setSelectedServiceKey] = useState<string>(serviceKey);

  useEffect(() => {
    setSelectedServiceKey(serviceKey);
  }, [serviceKey]);

  const config = getAuditConfig(selectedServiceKey);
  const theme = getAuditFormTheme(config.key);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  // Step 1 state
  const [step1A1, setStep1A1] = useState<string>('');
  const [step1A2, setStep1A2] = useState<string>('');
  const [step1Error, setStep1Error] = useState<string | null>(null);

  // Step 2 state
  const [step2Multi, setStep2Multi] = useState<string[]>([]);
  const [step2Business, setStep2Business] = useState<string>('');
  const [step2Timeline, setStep2Timeline] = useState<string>('');
  const [step2Error, setStep2Error] = useState<string | null>(null);

  // Step 3 state
  const [step3, setStep3] = useState<StepThreeValues>(INITIAL_STEP3);
  const [step3Errors, setStep3Errors] = useState<StepThreeErrors>({});

  // Submission state
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedSnapshot, setSubmittedSnapshot] = useState({
    name: '',
    email: '',
    serviceName: config.serviceName,
  });

  // Prevent accidental double submissions
  const submittingRef = useRef(false);

  // Reset step-specific answers cleanly when navigating between different service pages
  useEffect(() => {
    setStep(1);
    setStep1A1('');
    setStep1A2('');
    setStep1Error(null);
    setStep2Multi([]);
    setStep2Business('');
    setStep2Timeline('');
    setStep2Error(null);
    setStep3Errors({});
    setSubmitError(null);
    setSubmitted(false);
  }, [config.key]);

  const handleContinueFromStep1 = () => {
    if (!step1A1 || !step1A2) {
      setStep1Error('Please select an answer for both questions before continuing.');
      return;
    }
    setStep1Error(null);
    setStep(2);
  };

  const handleToggleMulti = (option: string) => {
    setStep2Error(null);
    setStep2Multi((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleContinueFromStep2 = () => {
    if (step2Multi.length === 0) {
      setStep2Error('Please select at least one option for the first question.');
      return;
    }
    if (!step2Business) {
      setStep2Error('Please select your business type.');
      return;
    }
    if (!step2Timeline) {
      setStep2Error('Please select when you would like to go live.');
      return;
    }
    setStep2Error(null);
    setStep(3);
  };

  const handleStep3Change = <K extends keyof StepThreeValues>(
    key: K,
    value: StepThreeValues[K]
  ) => {
    setStep3((prev) => ({ ...prev, [key]: value }));
    if (key === 'name' || key === 'email' || key === 'phone' || key === 'website') {
      setStep3Errors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (key === 'preferredContact' && value === 'Email') {
      setStep3Errors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const validateStep3 = (): StepThreeErrors => {
    const errs: StepThreeErrors = {};
    if (step3.name.trim().length < 2) {
      errs.name = 'Please enter your full name.';
    }
    if (!isValidEmail(step3.email)) {
      errs.email = 'Please enter a valid work email address.';
    }
    const phoneRequired =
      step3.preferredContact === 'WhatsApp' || step3.preferredContact === 'Phone call';
    if (phoneRequired) {
      if (!step3.phone.trim()) {
        errs.phone = `Please enter your number for ${step3.preferredContact}.`;
      } else if (!isValidPhone(step3.phone)) {
        errs.phone = 'Please enter a valid phone or WhatsApp number.';
      }
    } else if (step3.phone.trim() && !isValidPhone(step3.phone)) {
      errs.phone = 'Please enter a valid phone number or leave it blank.';
    }
    if (!isValidOptionalUrl(step3.website)) {
      errs.website = 'Please enter a valid website URL (e.g., https://company.com).';
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || loading) return;

    const errs = validateStep3();
    if (Object.keys(errs).length > 0) {
      setStep3Errors(errs);
      return;
    }

    submittingRef.current = true;
    setLoading(true);
    setSubmitError(null);

    const res = await sendInquiryEmail({
      requestKind: 'Free Service Audit',
      name: step3.name,
      email: step3.email,
      phone: step3.phone,
      websiteUrl: step3.website,
      preferredContact: step3.preferredContact,
      serviceInterest: config.serviceName,
      auditAnswers: [
        { question: config.step1.q1.label, answer: step1A1 },
        { question: config.step1.q2.label, answer: step1A2 },
        { question: config.step2.multiQuestion.label, answer: step2Multi.join(', ') },
        { question: config.step2.businessTypeQuestion.label, answer: step2Business },
        { question: config.step2.timelineQuestion.label, answer: step2Timeline },
      ],
      message: step3.notes,
    });

    if (res.ok) {
      setSubmittedSnapshot({
        name: step3.name.trim(),
        email: step3.email.trim(),
        serviceName: config.serviceName,
      });
      setSubmitted(true);
      setStep1A1('');
      setStep1A2('');
      setStep2Multi([]);
      setStep2Business('');
      setStep2Timeline('');
      setStep3(INITIAL_STEP3);
      setStep3Errors({});
    } else {
      setSubmitError(
        res.error ?? 'Unable to submit your audit request right now. Please try again.'
      );
    }

    setLoading(false);
    submittingRef.current = false;
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
    setSubmitError(null);
  };

  return (
    <div
      className={`rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#0A1022] border relative transition-all duration-300 ${theme.cardBorder}`}
    >
      {/* Service-matched top rim clipped cleanly to card radius */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={`absolute inset-x-0 top-0 h-[2.5px] transition-all duration-300 ${theme.topRim}`}
        />
      </div>

      {submitted ? (
        <div className="text-center py-8 sm:py-10 px-2 svc-hero-enter">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border-2 border-emerald-500/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-5 shadow-lg">
            <LucideIcon name="check-circle" className="w-8 h-8" />
          </div>
          <span
            className={`inline-block text-[10px] font-mono-tech uppercase tracking-widest font-bold mb-2 ${theme.eyebrowText}`}
          >
            Audit Request Confirmed
          </span>
          <h3
            className="text-2xl sm:text-3xl font-bold text-[#0B192C] dark:text-white mb-3"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Your Free Audit Is On The Way!
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 max-w-md mx-auto mb-6 leading-relaxed">
            Thank you,{' '}
            <span className="font-semibold text-[#0B192C] dark:text-white">
              {submittedSnapshot.name}
            </span>
            ! Our team is preparing your tailored{' '}
            <span className={`font-semibold ${theme.serviceHighlight}`}>
              {submittedSnapshot.serviceName}
            </span>{' '}
            recommendations and will reach out at{' '}
            <span className="font-semibold text-[#0B192C] dark:text-white">
              {submittedSnapshot.email}
            </span>{' '}
            within 24 hours.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-5 border-t border-slate-200 dark:border-slate-800">
            <a
              href="https://websoul.trafft.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-xs sm:text-sm transition-all w-full sm:w-auto ${theme.ctaButton}`}
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span>Book a 20-Min Strategy Call</span>
              <LucideIcon name="external-link" className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-3 rounded-xl font-semibold text-xs sm:text-sm text-[#334155] dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 transition-colors cursor-pointer w-full sm:w-auto"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Start Another Audit
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          {/* Top Colorful Service Selector Bar (Main Contact Form) */}
          {allowServiceSelector && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-4 mb-5 border-b border-slate-100 dark:border-slate-800/90">
              <div>
                <span
                  className={`block text-[10px] font-mono-tech uppercase tracking-widest font-semibold transition-colors duration-300 ${theme.eyebrowText}`}
                >
                  Select Service
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Choose a service to tailor the audit questions below
                </span>
              </div>
              <AuditServiceDropdown
                selectedKey={config.key}
                onSelect={(nextKey: AuditServiceKey) => setSelectedServiceKey(nextKey)}
                align="right"
              />
            </div>
          )}

          <AuditProgressIndicator
            currentStep={step}
            timeEstimate={config.timeEstimate}
            theme={theme}
          />

          {/* Step Heading */}
          <div className="mb-6">
            <h3
              className="text-xl sm:text-2xl font-bold text-[#0B192C] dark:text-white tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {step === 3 ? config.step3Heading : config.heading}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {step === 1 && `Tailored for ${config.serviceName} — answer two quick questions to start.`}
              {step === 2 && 'Help us tailor your audit recommendations to your exact workflow.'}
              {step === 3 && 'We will send your custom findings and next steps within 24 hours.'}
            </p>
          </div>

          <div key={config.key} className="svc-hero-enter">
          {step === 1 && (
            <AuditStepOne
              q1={config.step1.q1}
              q2={config.step1.q2}
              answer1={step1A1}
              answer2={step1A2}
              error={step1Error}
              theme={theme}
              onSelectAnswer1={(val) => {
                setStep1A1(val);
                setStep1Error(null);
              }}
              onSelectAnswer2={(val) => {
                setStep1A2(val);
                setStep1Error(null);
              }}
              onContinue={handleContinueFromStep1}
            />
          )}

          {step === 2 && (
            <AuditStepTwo
              multiQuestion={config.step2.multiQuestion}
              businessTypeQuestion={config.step2.businessTypeQuestion}
              timelineQuestion={config.step2.timelineQuestion}
              selectedMulti={step2Multi}
              businessType={step2Business}
              timeline={step2Timeline}
              error={step2Error}
              theme={theme}
              onToggleMulti={handleToggleMulti}
              onSelectBusinessType={(val) => {
                setStep2Business(val);
                setStep2Error(null);
              }}
              onSelectTimeline={(val) => {
                setStep2Timeline(val);
                setStep2Error(null);
              }}
              onBack={() => {
                setStep2Error(null);
                setStep(1);
              }}
              onContinue={handleContinueFromStep2}
            />
          )}

          {step === 3 && (
            <AuditStepThree
              values={step3}
              errors={step3Errors}
              notesPlaceholder={config.notesPlaceholder}
              submitLabel={config.submitLabel}
              loading={loading}
              submitError={submitError}
              theme={theme}
              onChange={handleStep3Change}
              onDismissError={() => setSubmitError(null)}
              onBack={() => {
                setSubmitError(null);
                setStep(2);
              }}
            />
          )}
          </div>

          {/* Privacy Note with Lock Icon */}
          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <svg
              className={`w-3.5 h-3.5 shrink-0 transition-colors duration-300 ${theme.lockIcon}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>
              Your details stay private. No spam — see our{' '}
              <a
                href="/privacy"
                className="underline underline-offset-2 hover:text-[#0B192C] dark:hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              .
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
