// Service-specific configuration for the reusable 3-step MultiStepAuditForm.
// Powers both the main Contact Page and all 6 individual WebSoul Service pages.

export type AuditServiceKey =
  | 'contact'
  | 'web-software'
  | 'ai-automation'
  | 'crm-systems'
  | 'digital-growth'
  | 'mobile-apps'
  | 'cloud-maintenance';

export interface AuditQuestion {
  label: string;
  options: string[];
}

export interface MultiStepAuditConfig {
  key: AuditServiceKey;
  serviceName: string;
  heading: string;
  step3Heading: string;
  timeEstimate: string;
  step1: {
    q1: AuditQuestion;
    q2: AuditQuestion;
  };
  step2: {
    multiQuestion: AuditQuestion;
    businessTypeQuestion: AuditQuestion;
    timelineQuestion: AuditQuestion;
  };
  notesPlaceholder: string;
  submitLabel: string;
}

const DEFAULT_TIMELINE: AuditQuestion = {
  label: 'When do you want this live?',
  options: ['ASAP', 'Within 1 month', '1–3 months', 'Just exploring'],
};

const DEFAULT_BUSINESS_TYPES: AuditQuestion = {
  label: 'What type of business are you?',
  options: [
    'E-commerce',
    'Clinic / healthcare',
    'Home services',
    'Real estate',
    'Professional services',
    'Agency',
    'Other',
  ],
};

export const MULTI_STEP_AUDIT_CONFIGS: Record<AuditServiceKey, MultiStepAuditConfig> = {
  contact: {
    key: 'contact',
    serviceName: 'AI Receptionist Audit',
    heading: 'Get your free AI Receptionist Audit',
    step3Heading: 'Where should we send your audit?',
    timeEstimate: 'About 60 seconds',
    step1: {
      q1: {
        label: 'How many calls do you get a week?',
        options: ['Under 50', '50–200', '200–500', '500+'],
      },
      q2: {
        label: 'What happens to missed calls today?',
        options: ['Voicemail', 'We call back later', 'They go unanswered', 'Answering service'],
      },
    },
    step2: {
      multiQuestion: {
        label: 'What should the AI handle on calls? (pick any)',
        options: [
          'Answer FAQs',
          'Book appointments',
          'Take messages',
          'Qualify leads',
          'Transfer urgent calls',
        ],
      },
      businessTypeQuestion: DEFAULT_BUSINESS_TYPES,
      timelineQuestion: DEFAULT_TIMELINE,
    },
    notesPlaceholder:
      'Share your current phone/calendar setup, CRM, or any specific goals you want us to audit...',
    submitLabel: 'GET MY FREE AUDIT',
  },

  'ai-automation': {
    key: 'ai-automation',
    serviceName: 'AI Receptionist & Automation',
    heading: 'Get your free AI Receptionist & Automation Audit',
    step3Heading: 'Where should we send your audit?',
    timeEstimate: 'About 60 seconds',
    step1: {
      q1: {
        label: 'How many calls or enquiries do you get a week?',
        options: ['Under 50', '50–200', '200–500', '500+'],
      },
      q2: {
        label: 'What happens to missed calls & enquiries today?',
        options: ['Voicemail', 'We call back later', 'They go unanswered', 'Answering service'],
      },
    },
    step2: {
      multiQuestion: {
        label: 'What should the AI handle? (pick any)',
        options: [
          'Answer FAQs',
          'Book appointments',
          'Take messages',
          'Qualify leads',
          'Transfer urgent calls',
          'Automate CRM & email workflows',
        ],
      },
      businessTypeQuestion: DEFAULT_BUSINESS_TYPES,
      timelineQuestion: DEFAULT_TIMELINE,
    },
    notesPlaceholder:
      'Tell us which channels you use (phone, WhatsApp, email, web chat) and which repetitive tasks slow your team down...',
    submitLabel: 'GET MY FREE AUDIT',
  },

  'web-software': {
    key: 'web-software',
    serviceName: 'Web & Software Development',
    heading: 'Get your free Web & Software Audit',
    step3Heading: 'Where should we send your audit?',
    timeEstimate: 'About 60 seconds',
    step1: {
      q1: {
        label: 'What are you looking to build or upgrade?',
        options: ['Custom website', 'Full-stack web app', 'SaaS platform', 'eCommerce store'],
      },
      q2: {
        label: 'What is your biggest web bottleneck today?',
        options: [
          'Slow load times',
          'Outdated design / mobile UX',
          'Low enquiry conversion',
          'Starting from scratch',
        ],
      },
    },
    step2: {
      multiQuestion: {
        label: 'Which capabilities do you need? (pick any)',
        options: [
          'Custom UI/UX design',
          'User auth & dashboards',
          'Stripe payments',
          'CMS & blog',
          'Third-party APIs',
        ],
      },
      businessTypeQuestion: {
        label: 'What type of business are you?',
        options: [
          'SaaS / Tech',
          'E-commerce',
          'Clinic / healthcare',
          'Real estate',
          'Professional services',
          'Agency',
          'Other',
        ],
      },
      timelineQuestion: DEFAULT_TIMELINE,
    },
    notesPlaceholder:
      'Share your current website URL, key features, or goals you want our engineering team to review...',
    submitLabel: 'GET MY FREE AUDIT',
  },

  'crm-systems': {
    key: 'crm-systems',
    serviceName: 'CRM & Business Systems',
    heading: 'Get your free CRM & Systems Audit',
    step3Heading: 'Where should we send your audit?',
    timeEstimate: 'About 60 seconds',
    step1: {
      q1: {
        label: 'How many team members manage ops or sales?',
        options: ['1–5 people', '6–15 people', '16–40 people', '40+ people'],
      },
      q2: {
        label: 'How do you track clients & jobs today?',
        options: [
          'Spreadsheets',
          'Off-the-shelf CRM',
          'Emails & WhatsApp',
          'Multiple disconnected tools',
        ],
      },
    },
    step2: {
      multiQuestion: {
        label: 'Which system modules do you need? (pick any)',
        options: [
          'Custom CRM pipeline',
          'Client self-service portal',
          'Booking & scheduling',
          'Inventory management',
          'Executive dashboards',
        ],
      },
      businessTypeQuestion: {
        label: 'What type of business are you?',
        options: [
          'Logistics / ops',
          'Clinic / healthcare',
          'Home services',
          'Real estate',
          'Professional services',
          'Agency',
          'Other',
        ],
      },
      timelineQuestion: DEFAULT_TIMELINE,
    },
    notesPlaceholder:
      'Tell us which tools you use today and where manual copy-pasting or status blind spots happen...',
    submitLabel: 'GET MY FREE AUDIT',
  },

  'digital-growth': {
    key: 'digital-growth',
    serviceName: 'Digital Growth & SEO',
    heading: 'Get your free Technical SEO & Growth Audit',
    step3Heading: 'Where should we send your audit?',
    timeEstimate: 'About 60 seconds',
    step1: {
      q1: {
        label: 'Roughly how many monthly visitors do you get?',
        options: ['Under 1,000', '1,000–5,000', '5,000–25,000', '25,000+'],
      },
      q2: {
        label: 'What is your primary growth challenge today?',
        options: [
          'Low Google rankings',
          'Slow mobile pages',
          'Ads not converting',
          'Unclear analytics tracking',
        ],
      },
    },
    step2: {
      multiQuestion: {
        label: 'What should our audit focus on? (pick any)',
        options: [
          'Technical SEO & schema',
          'Core Web Vitals speed',
          'Campaign landing pages',
          'Conversion optimization',
          'GA4 & CRM lead tracking',
        ],
      },
      businessTypeQuestion: DEFAULT_BUSINESS_TYPES,
      timelineQuestion: DEFAULT_TIMELINE,
    },
    notesPlaceholder:
      'Share your target regions, main services, or ad channels so we can tailor our technical SEO & CRO findings...',
    submitLabel: 'GET MY FREE AUDIT',
  },

  'mobile-apps': {
    key: 'mobile-apps',
    serviceName: 'Mobile App Development',
    heading: 'Get your free Mobile App Audit',
    step3Heading: 'Where should we send your audit?',
    timeEstimate: 'About 60 seconds',
    step1: {
      q1: {
        label: 'Which platforms are you targeting?',
        options: ['iOS & Android', 'iOS first', 'Android first', 'Installable PWA + Mobile'],
      },
      q2: {
        label: 'Where is your mobile project today?',
        options: [
          'Brand-new concept',
          'Upgrading existing app',
          'Adding mobile to web SaaS',
          'Need backend & API sync',
        ],
      },
    },
    step2: {
      multiQuestion: {
        label: 'Key features your app needs? (pick any)',
        options: [
          'User login & profiles',
          'Bookings / orders',
          'Push notifications',
          'Offline support',
          'Stripe payments',
        ],
      },
      businessTypeQuestion: {
        label: 'What type of business are you?',
        options: [
          'Consumer product',
          'E-commerce',
          'Clinic / healthcare',
          'Home services',
          'SaaS / Tech',
          'Agency',
          'Other',
        ],
      },
      timelineQuestion: DEFAULT_TIMELINE,
    },
    notesPlaceholder:
      'Describe your target users, core screens, or existing backend APIs you want connected...',
    submitLabel: 'GET MY FREE AUDIT',
  },

  'cloud-maintenance': {
    key: 'cloud-maintenance',
    serviceName: 'Cloud, Integrations & Maintenance',
    heading: 'Get your free Cloud & Infrastructure Audit',
    step3Heading: 'Where should we send your audit?',
    timeEstimate: 'About 60 seconds',
    step1: {
      q1: {
        label: 'What is your primary stack or database today?',
        options: ['Firebase / Firestore', 'PostgreSQL / Supabase', 'MongoDB / Node.js', 'Mixed / Legacy'],
      },
      q2: {
        label: 'What is your biggest technical pain point?',
        options: [
          'Fragile API webhooks',
          'Security & access rules',
          'Slow queries / downtime',
          'Need ongoing maintenance',
        ],
      },
    },
    step2: {
      multiQuestion: {
        label: 'What should our engineers audit? (pick any)',
        options: [
          'Firebase / DB architecture',
          'CI/CD & cloud deployment',
          'Third-party API syncs',
          'Security & rate limiting',
          'Ongoing monthly care',
        ],
      },
      businessTypeQuestion: {
        label: 'What type of business are you?',
        options: [
          'SaaS / Tech',
          'E-commerce',
          'Clinic / healthcare',
          'Logistics / ops',
          'Professional services',
          'Agency',
          'Other',
        ],
      },
      timelineQuestion: DEFAULT_TIMELINE,
    },
    notesPlaceholder:
      'Share your current hosting, APIs (Stripe, WhatsApp, Google, etc.), or reliability issues...',
    submitLabel: 'GET MY FREE AUDIT',
  },
};

export function getAuditConfig(serviceKey: string): MultiStepAuditConfig {
  if (serviceKey in MULTI_STEP_AUDIT_CONFIGS) {
    return MULTI_STEP_AUDIT_CONFIGS[serviceKey as AuditServiceKey];
  }
  return MULTI_STEP_AUDIT_CONFIGS.contact;
}
