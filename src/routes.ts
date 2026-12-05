// Pure routing + per-route SEO metadata, shared by the browser app and the build-time prerenderer.
import { PROJECTS, SERVICES, FAQS, type Page } from './data/site';
import { SERVICE_CATEGORIES, SERVICES_FAQS } from './data/servicesData';
import { breadcrumbs, webPage, ORG_ID, SITE_URL, NOT_FOUND_META, type HeadMeta } from './seo/head';

const LEGAL_ROUTES: Record<string, Page> = {
  '/privacy': 'privacy',
  '/privacy-policy': 'privacy',
  '/terms': 'terms',
  '/terms-of-service': 'terms',
  '/data-deletion': 'data-deletion',
  '/accessibility': 'accessibility',
};

export const ADMIN_PAGES: Page[] = ['admin', 'admin-blogs', 'admin-blog-new', 'admin-blog-edit', 'admin-autopilot', 'admin-login'];

/** 120-160 characters: the range Google and Bing show in full. */
function projectDescription(project: { title: string; tagline: string; result: string; category: string }): string {
  const kind = project.category.toLowerCase();
  const options = [
    `${project.title}: ${project.tagline}. ${project.result}.`,
    `${project.title}: ${project.tagline}. ${project.result}. A custom ${kind} built by Websoul.`,
    `${project.title}: ${project.result}. A custom ${kind} built by Websoul.`,
    `${project.tagline}. ${project.result}.`,
  ];
  return options.find((d) => d.length >= 120 && d.length <= 160) ?? options[0];
}

/** Title, description, canonical and structured data for every non-blog page. */
export function pageMeta(page: Page, projectId = 1): HeadMeta {
  const url = (path: string) => `${SITE_URL}${path}`;
  const make = (
    path: string,
    title: string,
    description: string,
    crumb: string | null,
    extra: Array<Record<string, unknown>> = [],
    pageType = 'WebPage'
  ): HeadMeta => {
    const canonical = url(path);
    return {
      title,
      description,
      canonical,
      jsonLd: [
        webPage({ title, description, canonical }, pageType),
        ...(crumb ? [breadcrumbs([[crumb, canonical]])] : []),
        ...extra,
      ],
    };
  };
  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Websoul services',
    itemListElement: SERVICES.map((service, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: service.title,
        description: service.description,
        serviceType: service.title,
        provider: { '@id': ORG_ID },
        areaServed: 'Worldwide',
      },
    })),
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
  const caseStudy = (path: string, name: string, description: string, about: string) => ({
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${url(path)}#case-study`,
    name,
    description,
    about,
    url: url(path),
    creator: { '@id': ORG_ID },
    genre: 'Case study',
    inLanguage: 'en-US',
  });

  if (ADMIN_PAGES.includes(page)) {
    return { title: 'Websoul Admin', description: 'Protected administrative panel for Websoul.', canonical: url('/admin'), noindex: true };
  }
  switch (page) {
    case 'home':
      return make(
        '/',
        'Websoul — Web Development & AI Automation Agency',
        'Websoul builds fast custom websites, web apps and AI automations for startups and growing businesses. No templates, and a reply within 24 hours.',
        null,
        [servicesSchema, faqSchema]
      );
    case 'work':
      return make(
        '/work',
        'Web Design & Development Portfolio | Websoul',
        'Explore websites, web apps, dashboards, automation systems and e-commerce experiences designed and engineered by Websoul for real clients.',
        'Portfolio',
        [
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Websoul portfolio',
            itemListElement: PROJECTS.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: url(`/project/${p.id}`),
              name: p.title,
            })),
          },
        ],
        'CollectionPage'
      );
    case 'project': {
      const project = PROJECTS.find((p) => p.id === projectId);
      if (!project) return pageMeta('404');
      const path = `/project/${project.id}`;
      const meta = make(
        path,
        `${project.title} — ${project.category} Case Study | Websoul`,
        projectDescription(project),
        `${project.title} Case Study`,
        [caseStudy(path, `${project.title} case study`, project.tagline, project.category)]
      );
      meta.image = url(project.image);
      meta.imageAlt = `${project.title} — ${project.category} by Websoul`;
      return meta;
    }
    case 'services': {
      const detailedServicesSchema = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Websoul Digital Engineering & AI Automation Services',
        itemListElement: SERVICE_CATEGORIES.map((category, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Service',
            name: category.name,
            description: category.description,
            serviceType: category.name,
            provider: { '@id': ORG_ID },
            areaServed: 'Worldwide',
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: category.name,
              itemListElement: category.services.map((svc) => ({
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: svc.name,
                  description: svc.summary,
                },
              })),
            },
          },
        })),
      };
      const servicesFaqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: SERVICES_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      };
      return make(
        '/services',
        'AI Automation & Web Development Services | Websoul',
        'Custom web apps, AI agents, workflow automation, CRM systems, SEO, mobile apps and cloud engineering built by Websoul to streamline operations.',
        'Services',
        [detailedServicesSchema, servicesFaqSchema]
      );
    }
    case 'automations':
      return make(
        '/automations',
        'AI & Workflow Automation Projects | Websoul',
        'Automation systems built by Websoul: ad-lead pipelines into CRMs, a WhatsApp and SMS clinic booking assistant, and an AI hiring and proctoring agent.',
        'Automations',
        [],
        'CollectionPage'
      );
    case 'ai-hiring-agent':
      return make(
        '/automations/ai-hiring-agent',
        'AI Hiring & Proctoring Agent Case Study | Websoul',
        'An end-to-end recruitment platform by Websoul that runs voice interviews, real-time computer-vision proctoring and automated candidate evaluations at scale.',
        'AI Hiring Agent',
        [caseStudy('/automations/ai-hiring-agent', 'AI Hiring & Proctoring Agent', 'Automated voice interviews, proctoring and candidate scoring.', 'AI recruitment automation')]
      );
    case 'payloadpipe':
      return make(
        '/automations/payloadpipe',
        'PayloadPipe: Ad Leads Cleaned Into Your CRM | Websoul',
        'How Websoul built PayloadPipe: Google Ads, Meta, form and Stripe leads validated, de-duplicated and delivered to your CRM, verified by 59 live tests.',
        'PayloadPipe',
        [caseStudy('/automations/payloadpipe', 'PayloadPipe', 'Lead ingestion, validation and CRM delivery pipeline.', 'Marketing lead automation')]
      );
    case 'hospital-ai':
      return make(
        '/automations/hospital-ai',
        'Hospital AI: WhatsApp Booking Assistant | Websoul',
        'How Websoul built Hospital AI: a WhatsApp and SMS assistant that books, reminds and collects ratings for clinics, verified by 57 end-to-end checks.',
        'Hospital AI',
        [caseStudy('/automations/hospital-ai', 'Hospital AI', 'WhatsApp and SMS booking assistant for clinics.', 'Healthcare appointment automation')]
      );
    case 'about':
      return make(
        '/about',
        'About Websoul — Web Development & AI Automation Studio',
        'Learn who Websoul is, how we work, and how we build websites, digital products, AI automations and business systems for startups and growing businesses.',
        'About',
        [],
        'AboutPage'
      );
    case 'contact':
      return make(
        '/contact',
        'Contact Websoul — Start Your Project',
        'Tell Websoul about your website, web app, automation, integration or AI project. Book a free meeting or email contact@websoul.tech — we reply within 24 hours.',
        'Contact',
        [],
        'ContactPage'
      );
    case 'blog':
      return make(
        '/blog',
        'Websoul Blog — Web Development, Automation & Growth Guides',
        'Practical guides on website costs, web development, automation, performance and growing a stronger online business, from the Websoul team.',
        'Blog',
        [],
        'CollectionPage'
      );
    case 'privacy':
      return make(
        '/privacy',
        'Privacy Policy | Websoul',
        'How Websoul collects, uses and protects personal information, including data handled by our automations, and the privacy rights you have.',
        'Privacy Policy'
      );
    case 'terms':
      return make(
        '/terms',
        'Terms of Service | Websoul',
        'The terms for using websoul.tech and working with Websoul, including project engagements, our automation services and subscription plans.',
        'Terms of Service'
      );
    case 'data-deletion':
      return make(
        '/data-deletion',
        'Data Deletion Instructions | Websoul',
        'How to ask Websoul to delete personal information, including data processed through our automations for leads, job applicants and clinic patients.',
        'Data Deletion'
      );
    case 'accessibility':
      return make(
        '/accessibility',
        'Accessibility Statement | Websoul',
        'Websoul aims to meet WCAG 2.1 AA across websoul.tech. Read what we support, known limitations and how to report an accessibility problem.',
        'Accessibility'
      );
    default:
      return NOT_FOUND_META;
  }
}

export type Route = { page: Page; projectId: number; blogSlug?: string; editBlogId?: string };

/** Pure path → route resolver, shared by the browser router and the build-time prerenderer. */
export function resolveRoute(pathname: string, rawHash = ''): Route {
  const path = pathname.replace(/\/$/, '');
  const lowerPath = path.toLowerCase();
  const hash = rawHash.replace('#', '').toLowerCase();

  if (lowerPath === '/work' || lowerPath === '/projects' || hash === 'work' || hash === 'projects') {
    return { page: 'work', projectId: 1 };
  } else if (lowerPath === '/services' || hash === 'services') {
    return { page: 'services', projectId: 1 };
  } else if (lowerPath === '/about' || hash === 'about') {
    return { page: 'about', projectId: 1 };
  } else if (lowerPath === '/contact' || hash === 'contact') {
    return { page: 'contact', projectId: 1 };
  } else if (lowerPath === '/blog' || hash === 'blog') {
    return { page: 'blog', projectId: 1 };
  } else if (lowerPath.startsWith('/blog/')) {
    return { page: 'blog-detail', projectId: 1, blogSlug: path.split('/')[2] || '' };
  } else if (lowerPath === '/admin/login' || hash === 'admin/login' || hash === 'admin-login') {
    return { page: 'admin-login', projectId: 1 };
  } else if (lowerPath === '/admin' || hash === 'admin') {
    return { page: 'admin', projectId: 1 };
  } else if (lowerPath === '/admin/blogs' || hash === 'admin/blogs' || hash === 'admin-blogs') {
    return { page: 'admin-blogs', projectId: 1 };
  } else if (lowerPath === '/admin/blogs/new' || hash === 'admin/blogs/new' || hash === 'admin-blog-new') {
    return { page: 'admin-blog-new', projectId: 1 };
  } else if (lowerPath === '/admin/autopilot' || hash === 'admin-autopilot') {
    return { page: 'admin-autopilot', projectId: 1 };
  } else if (lowerPath.startsWith('/admin/blogs/edit/')) {
    return { page: 'admin-blog-edit', projectId: 1, editBlogId: path.split('/')[4] || '' };
  } else if (lowerPath.startsWith('/project/') || lowerPath.startsWith('/projects/') || hash.startsWith('project-')) {
    const id = parseInt(path.split('/')[2] || hash.replace('project-', ''), 10);
    if (isNaN(id)) return { page: 'work', projectId: 1 };
    return PROJECTS.some((p) => p.id === id) ? { page: 'project', projectId: id } : { page: '404', projectId: 1 };
  } else if (
    lowerPath === '/automations/ai-hiring-agent' ||
    lowerPath === '/case-studies/ai-hiring-agent' ||
    hash === 'ai-hiring-agent' ||
    hash === 'automations/ai-hiring-agent'
  ) {
    return { page: 'ai-hiring-agent', projectId: 1 };
  } else if (lowerPath === '/automations' || hash === 'automations') {
    return { page: 'automations', projectId: 1 };
  } else if (lowerPath === '' || lowerPath === '/' || lowerPath === '/index.html' || hash === 'home') {
    return { page: 'home', projectId: 1 };
  } else if (lowerPath === '/automations/payloadpipe' || lowerPath === '/payloadpipe' || hash === 'payloadpipe') {
    return { page: 'payloadpipe', projectId: 1 };
  } else if (lowerPath === '/automations/hospital-ai' || lowerPath === '/case-studies/hospital-ai' || hash === 'hospital-ai') {
    return { page: 'hospital-ai', projectId: 1 };
  } else if (LEGAL_ROUTES[lowerPath]) {
    return { page: LEGAL_ROUTES[lowerPath], projectId: 1 };
  }
  return { page: '404', projectId: 1 };
}
