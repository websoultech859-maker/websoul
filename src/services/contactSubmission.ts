// Shared EmailJS submission helper used by the 3-step MultiStepAuditForm
// on ContactPage and all 6 Service pages.
// Preserves full backward compatibility with the existing EmailJS template keys
// (from_name, from_email, project_type, message) while including all 3 steps' answers.

export interface AuditAnswerEntry {
  question: string;
  answer: string;
}

export interface InquiryPayload {
  requestKind: 'Project Inquiry' | 'Free Service Audit';
  name: string;
  email: string;
  company?: string;
  websiteUrl?: string;
  phone?: string;
  preferredContact?: string;
  serviceInterest: string;
  budget?: string;
  auditAnswers?: AuditAnswerEntry[];
  message?: string;
}

export interface SubmissionResult {
  ok: boolean;
  error?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function isValidOptionalUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  try {
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(candidate);
    return parsed.hostname.includes('.');
  } catch {
    return false;
  }
}

export function isValidPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 16;
}

export async function sendInquiryEmail(payload: InquiryPayload): Promise<SubmissionResult> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    return {
      ok: false,
      error:
        'Contact service is not configured. Please reach out to contact@websoul.tech directly.',
    };
  }

  const metaLines: string[] = [
    `Request Type: ${payload.requestKind}`,
    `Service: ${payload.serviceInterest}`,
  ];
  if (payload.preferredContact?.trim()) {
    metaLines.push(`Best Way to Reach: ${payload.preferredContact.trim()}`);
  }
  if (payload.phone?.trim()) metaLines.push(`Mobile / WhatsApp: ${payload.phone.trim()}`);
  if (payload.company?.trim()) metaLines.push(`Company: ${payload.company.trim()}`);
  if (payload.websiteUrl?.trim()) metaLines.push(`Website: ${payload.websiteUrl.trim()}`);
  if (payload.budget?.trim()) metaLines.push(`Budget Range: ${payload.budget.trim()}`);

  const answersBlock =
    payload.auditAnswers && payload.auditAnswers.length > 0
      ? `\n\n--- Audit Questionnaire ---\n${payload.auditAnswers
          .map((a) => `${a.question}\n→ ${a.answer}`)
          .join('\n\n')}`
      : '';

  const notesBlock = payload.message?.trim()
    ? `\n\n--- Additional Notes ---\n${payload.message.trim()}`
    : '';

  const formattedMessage = `${metaLines.join('\n')}${answersBlock}${notesBlock}`;

  const templateParams = {
    from_name: payload.name.trim(),
    from_email: payload.email.trim(),
    project_type:
      payload.requestKind === 'Free Service Audit'
        ? `Free Audit — ${payload.serviceInterest}`
        : payload.serviceInterest,
    message: formattedMessage,
    company: payload.company?.trim() || '',
    website_url: payload.websiteUrl?.trim() || '',
    phone: payload.phone?.trim() || '',
    preferred_contact: payload.preferredContact?.trim() || '',
    budget: payload.budget?.trim() || '',
    request_kind: payload.requestKind,
  };

  try {
    const { default: emailjs } = await import('@emailjs/browser');
    await emailjs.send(serviceId, templateId, templateParams, publicKey);
    return { ok: true };
  } catch (err) {
    console.error('EmailJS submit error:', err);
    return {
      ok: false,
      error:
        'Unable to send your audit request right now. Please try again or email contact@websoul.tech directly.',
    };
  }
}
