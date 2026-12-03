// Site content and shared types (projects, services, tech stack, FAQs).
// Kept out of App.tsx so that file exports only components (React Fast Refresh).

// ==========================================
// 1. TYPES & INTERFACES
// ==========================================
export type Page =
  | 'home'
  | 'work'
  | 'project'
  | 'services'
  | 'about'
  | 'contact'
  | '404'
  | 'blog'
  | 'blog-detail'
  | 'admin-login'
  | 'admin'
  | 'admin-blogs'
  | 'admin-blog-new'
  | 'admin-blog-edit'
  | 'admin-autopilot'
  | 'automations'
  | 'ai-hiring-agent'
  | 'payloadpipe'
  | 'hospital-ai'
  | 'privacy'
  | 'terms'
  | 'data-deletion'
  | 'accessibility';


export interface Project {
  id: number;
  title: string;
  tagline: string;
  result: string;
  category: 'Web App' | 'E-commerce' | 'Landing Page' | 'Web Design';
  tags: string[];
  image: string;
  liveUrl?: string;
  challenge: string;
  solution: string;
}

export interface TechStackItem {
  name: string;
  textColorClass: string;
  icon: React.ReactNode;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  items: string[];
  icon: 'monitor' | 'document' | 'grid' | 'radial' | 'arrows' | 'brain' | 'bot';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface CodeSnippet {
  filename: string;
  lines: { text: string; type: 'keyword' | 'string' | 'comment' | 'normal' }[][];
}

// ==========================================
// 2. SITE DATA
// ==========================================
/** Brand colour per technology, used for the tech-stack hover glow. */
export const TECH_BRAND: Record<string, string> = {
  'Next.js': '#64748B', React: '#61DAFB', TypeScript: '#3178C6', Tailwind: '#06B6D4', 'Node.js': '#5FA04E',
  Django: '#44B78B', Angular: '#DD0031', PostgreSQL: '#336791', MongoDB: '#47A248', Firebase: '#FFA000',
  Supabase: '#3ECF8E', Stripe: '#635BFF', Docker: '#2496ED', Vercel: '#64748B', Sanity: '#F03E2F',
  n8n: '#EA4B71', Make: '#6D28D9', Relay: '#F97316', Zapier: '#FF4A00', Pipedream: '#7C3AED',
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Fulfillment Ink",
    tagline: "Seamless order fulfillment & logistics management platform",
    result: "Unified fulfillment dashboard: rate estimates, order tracking and customer accounts",
    category: "Web App",
    tags: ["React", "Node.js", "Tailwind CSS", "Logistics API"],
    image: "/projects/fulfillment.webp",
    liveUrl: "https://www.fulfillment.ink/",
    challenge: "Fulfillment logistics required a single unified operator platform to manage ground transit, rate calculations, and order tracking from start to finish.",
    solution: "Designed and built an enterprise fulfillment dashboard with instant custom rate estimates, real-time node tracking, and seamless customer account management."
  },
  {
    id: 2,
    title: "Family Dashboard",
    tagline: "Interactive family routine & chore tracking web app",
    result: "Routines, chores and habit tracking for the whole family",
    category: "Web App",
    tags: ["React", "TypeScript", "Tailwind CSS", "PWA"],
    image: "/projects/familyimg.webp",
    liveUrl: "https://family-dashboard-mu-ten.vercel.app/",
    challenge: "Managing morning and evening family routines, chore tracking, and daily habit reminders across multiple family members was fragmented and hard to track.",
    solution: "Created a colorful, intuitive web application allowing family members to set morning/evening routines, check off daily habits, track points, and sync family progress in real time."
  },
  {
    id: 3,
    title: "Leo's Steam Wash",
    tagline: "Premium eco-friendly steam car detailing in Edinburgh",
    result: "Premium detailing site with tiered pricing and online booking",
    category: "Landing Page",
    tags: ["React", "Tailwind CSS", "Booking API", "Web Design"],
    image: "/projects/Leoimg.webp",
    liveUrl: "https://www.leosteamwash.com/",
    challenge: "Premium steam auto detailing service in Edinburgh needed a high-end luxury digital storefront to showcase eco-friendly steam technology and convert vehicle owners.",
    solution: "Crafted an elegant dark-theme website featuring interactive tier pricing (Gold, Silver, Platinum), service area highlights, steam technology benefits, and instant online booking."
  },
  {
    id: 4,
    title: "Hunting Blogs",
    tagline: "High-performance technical blog & content platform",
    result: "Fast, SEO-ready blog and content platform",
    category: "Web App",
    tags: ["Next.js", "React", "Tailwind CSS"],
    image: "/projects/huntingimg.webp",
    challenge: "Needed a fast, clean blogging engine built with modern React & Next.js to share development tutorials and articles with optimal readability and SEO.",
    solution: "Engineered a dynamic, light-weight blog with Next.js, featuring optimized content rendering, search capabilities, responsive typography, and fast page load times."
  },
  {
    id: 5,
    title: "MotosVin Report",
    tagline: "Comprehensive vehicle history & VIN report service",
    result: "Automated VIN lookups with tiered report packages",
    category: "Web App",
    tags: ["React", "TypeScript", "Automotive API"],
    image: "/projects/motosimg.webp",
    challenge: "Car buyers and automotive enthusiasts needed a fast, reliable way to access official title history, accident records, and theft data from reputable vehicle information sources.",
    solution: "Engineered a clean vehicle history portal featuring automated VIN lookup, tiered pricing packages, and instant downloadable report generation."
  },
  {
    id: 6,
    title: "Unilet Advisor",
    tagline: "Student rental review & property recommendation portal",
    result: "Student housing reviews with property search",
    category: "Web Design",
    tags: ["React", "Next.js", "Tailwind CSS"],
    image: "/projects/uniletimg.webp",
    challenge: "Students needed a trustworthy platform to share rental experiences, rate student accommodation, and find top-rated housing options near universities.",
    solution: "Built a community-driven student housing review website featuring property search, verified rating systems, and interactive landlord review submissions."
  }
];

export const TECH_STACK: TechStackItem[] = [
  {
    name: "Next.js",
    textColorClass: "text-[#0B192C] dark:text-slate-100",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24ZM14.536 7.5H16.25V16.5H14.536V10.223L8.85 16.5H7.5V7.5H9.214V13.777L14.536 7.5Z" className="fill-[#0B192C] dark:fill-white" />
      </svg>
    )
  },
  {
    name: "React",
    textColorClass: "text-[#0284C7] dark:text-[#61DAFB]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="-11.5 -10.23174 23 20.46348" xmlns="http://www.w3.org/2000/svg">
        <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    )
  },
  {
    name: "TypeScript",
    textColorClass: "text-[#1D4ED8] dark:text-[#60A5FA]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0 rounded-xs" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="3" fill="#3178C6" />
        <path d="M11.5 16.2H10.1V10H8.3V8.8H13.3V10H11.5V16.2ZM14.4 16.2V15.1C14.7 15.6 15.3 16.3 16.5 16.3C17.7 16.3 18.4 15.5 18.4 14.5C18.4 13.3 17.5 12.8 16.5 12.4L16 12.2C15.4 12 15.1 11.7 15.1 11.2C15.1 10.7 15.6 10.3 16.3 10.3C17 10.3 17.5 10.6 17.7 11.1L18.7 10.5C18.3 9.7 17.5 9.1 16.3 9.1C15 9.1 13.9 10 13.9 11.3C13.9 12.6 14.7 13.1 15.7 13.5L16.2 13.7C16.8 13.9 17.2 14.2 17.2 14.7C17.2 15.3 16.6 15.7 15.7 15.7C14.9 15.7 14.3 15.1 14.1 14.6L13.1 15.2C13.4 16.1 14.3 16.7 15.7 16.7" fill="white" />
      </svg>
    )
  },
  {
    name: "Tailwind",
    textColorClass: "text-[#0284C7] dark:text-[#38BDF8]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" fill="#06B6D4" />
      </svg>
    )
  },
  {
    name: "Node.js",
    textColorClass: "text-[#16A34A] dark:text-[#5FA04E]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2.5 7.5v9L12 22l9.5-5.5v-9L12 2zm7.5 13.62L12 19.96l-7.5-4.34V8.38L12 4.04l7.5 4.34v7.24z" fill="#5FA04E" />
        <path d="M12 7.5L6.5 10.68v4.64L12 18.5l5.5-3.18v-4.64L12 7.5z" fill="#5FA04E" opacity="0.4" />
      </svg>
    )
  },
  {
    name: "Django",
    textColorClass: "text-[#0C4B33] dark:text-[#44B78B]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.146 0h3.136v15.908c-.624.116-1.18.172-1.668.172-3.138 0-4.49-1.396-4.49-4.394 0-3.08 1.547-4.66 4.093-4.66.442 0 .807.05 1.077.155V3.344a4.42 4.42 0 00-1.27-.173c-4.436 0-7.397 2.65-7.397 8.528 0 5.626 2.768 8.444 7.644 8.444 1.132 0 2.29-.16 3.013-.414l.43 3.877c-.883.33-2.317.51-3.666.51-7.228 0-11.458-4.04-11.458-12.388C.59 3.528 4.79.006 11.146 0zm9.718 7.18v8.9c0 2.016-.36 3.376-1.16 4.382-.746.938-1.878 1.417-3.37 1.417a5.556 5.556 0 01-1.352-.162l.525-3.616c.304.08.552.11.855.11.774 0 1.298-.248 1.63-.773.303-.5.442-1.352.442-2.733V7.18h2.43zM19.375.056h2.72v4.037h-2.72V.056z" className="fill-[#0C4B33] dark:fill-[#44B78B]" />
      </svg>
    )
  },
  {
    name: "Angular",
    textColorClass: "text-[#DD0031] dark:text-[#FF5277]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="m12 2 8.7 3.1-1.3 11.4L12 21l-7.4-4.5L3.3 5.1 12 2Z" fill="#DD0031" />
        <path d="m12 4.7-5.1 11h1.9l1-2.5h4.4l1 2.5h1.9L12 4.7Zm0 3.8 1.5 3.2h-3l1.5-3.2Z" fill="white" />
      </svg>
    )
  },
  {
    name: "PostgreSQL",
    textColorClass: "text-[#2563EB] dark:text-[#60A5FA]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c-2.49 0-4.5-2.01-4.5-4.5S10.51 7.5 13 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5z" fill="#336791" />
      </svg>
    )
  },
  {
    name: "MongoDB",
    textColorClass: "text-[#16A34A] dark:text-[#47A248]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 1.5c-.3 0-.5.2-.6.5C9.6 7.2 5 10.3 5 15c0 3.9 3.1 7 7 7s7-3.1 7-7c0-4.7-4.6-7.8-6.4-13-.1-.3-.3-.5-.6-.5zm0 3.2c1.8 3.8 5 6.6 5 10.3 0 2.8-2.2 5-5 5v-15.3z" fill="#47A248" />
      </svg>
    )
  },
  {
    name: "Firebase",
    textColorClass: "text-[#D97706] dark:text-[#FFCA28]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.89 15.672L6.16 3.428c.067-.36.544-.454.747-.156l2.973 4.364L3.89 15.672z" fill="#FFA000" />
        <path d="M13.435 8.784l-2.457-4.664a.434.434 0 00-.776 0L3.84 15.68l9.595-6.896z" fill="#F57C00" />
        <path d="M20.16 15.672l-2.585-13.43c-.073-.38-.58-.456-.757-.113l-3.383 6.643 6.725 6.9z" fill="#FFCA28" />
        <path d="M3.84 15.68l7.632 4.4a1.87 1.87 0 001.888 0l7.632-4.4-8.576 5.07a.936.936 0 01-.952 0L3.84 15.68z" fill="#FFCA28" />
      </svg>
    )
  },
  {
    name: "Supabase",
    textColorClass: "text-[#16A34A] dark:text-[#4ADE80]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.4 2.8 4.1 13.5c-.8.9-.2 2.3 1 2.3h6.1l-.6 5.4c-.2 1.4 1.6 2 2.3.8l7-11.1c.6-1-.1-2.2-1.2-2.2h-5.4l1.4-4.5c.4-1.3-.5-2.3-1.3-1.4Z" fill="#3ECF8E" />
      </svg>
    )
  },
  {
    name: "Stripe",
    textColorClass: "text-[#4F46E5] dark:text-[#818CF8]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C17.712.748 15.223.23 12.607.23 6.945.23 3.02 3.195 3.02 8.01c0 7.377 10.158 6.208 10.158 9.388 0 1.054-.925 1.547-2.28 1.547-2.613 0-5.385-1.163-7.25-2.164l-.946 5.602c1.942.923 4.887 1.488 7.77 1.488 5.864 0 9.948-2.868 9.948-7.854 0-7.85-10.444-6.529-10.444-9.367Z" fill="#635BFF" />
      </svg>
    )
  },
  {
    name: "Docker",
    textColorClass: "text-[#2496ED] dark:text-[#5BB7FF]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 13.5c.5-2.1 1.8-3.2 3.8-3.2h.7V8.5h3v1.8h1.2V8.5h3v1.8h1.2V8.5h3v1.8h.9c1.2 0 2.1.4 2.9 1.2-.7.4-1.3.9-1.7 1.6-.5-.3-1-.5-1.7-.5H5.8c-.7 0-1.3.3-1.8.9H2Z" fill="#2496ED" />
        <path d="M3 15.2h17.8c-.8 3.8-3.5 5.8-8.1 5.8-4.8 0-8-2-9.7-5.8Z" fill="#2496ED" />
      </svg>
    )
  },
  {
    name: "Vercel",
    textColorClass: "text-[#0B192C] dark:text-slate-100",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 1L24 22H0L12 1Z" className="fill-[#0B192C] dark:fill-white" />
      </svg>
    )
  },
  {
    name: "Sanity",
    textColorClass: "text-[#DC2626] dark:text-[#F87171]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.64 3.75H7.36C5.36 3.75 3.75 5.36 3.75 7.36V16.64C3.75 18.64 5.36 20.25 7.36 20.25H16.64C18.64 20.25 20.25 18.64 20.25 16.64V7.36C20.25 5.36 18.64 3.75 16.64 3.75ZM15.8 8.8L12.4 12.2L15.8 15.6H13.4L11.2 13.4L9 15.6H6.6L10 12.2L6.6 8.8H9L11.2 11L13.4 8.8H15.8Z" fill="#F03E2F" />
      </svg>
    )
  },
  {
    name: "n8n",
    textColorClass: "text-[#EA4B71] dark:text-[#FF7898]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 4h4v4H7V4Zm6 6h4v4h-4v-4ZM3 16h4v4H3v-4Zm14 0h4v4h-4v-4Z" fill="#EA4B71" />
        <path d="M11 6h2v6h-2V6Zm-4 6h6v2H7v-2Zm10 0h2v4h-2v-4Zm-10 2h2v2H7v-2Z" fill="#EA4B71" />
      </svg>
    )
  },
  {
    name: "Make",
    textColorClass: "text-[#6D28D9] dark:text-[#A78BFA]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 6h4.2l2.1 6L11.4 6h3.2l2.1 6L18.8 6H21l-3.2 12h-3.1l-1.7-5.8L11.3 18H8.1L3 6Z" fill="#6D28D9" />
      </svg>
    )
  },
  {
    name: "Relay",
    textColorClass: "text-[#111827] dark:text-white",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 5h7a5 5 0 0 1 0 10H8v4H4V5Zm4 4v2h3a1 1 0 1 0 0-2H8Z" fill="#111827" className="dark:fill-white" />
        <path d="M15 9h5v4h-5V9Z" fill="#F97316" />
      </svg>
    )
  },
  {
    name: "Zapier",
    textColorClass: "text-[#FF4A00] dark:text-[#FF7A45]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11 2h2v7.1l5.02-5.02 1.4 1.42L14.4 10.5h7.1v2h-7.1l5.02 5-1.4 1.42L13 13.9V21h-2v-7.1l-5.02 5.02-1.4-1.42 5.02-5H2v-2h7.6L4.58 5.5l1.4-1.42L11 9.1V2Z" fill="#FF4A00" />
      </svg>
    )
  },
  {
    name: "Pipedream",
    textColorClass: "text-[#7C3AED] dark:text-[#A78BFA]",
    icon: (
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm7-7h2v10h-2V7Zm2 3h1v4h-1v-4Zm-3 0h2v4h-2v-4Z" fill="#7C3AED" />
      </svg>
    )
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-automation",
    title: "AI Automation",
    description: "End-to-end workflow automation powered by AI. We eliminate repetitive manual tasks, connect your tools, and build intelligent pipelines that operate 24/7 without human intervention.",
    items: [
      "Workflow & process automation",
      "AI-powered data pipelines",
      "API & tool integrations",
      "Auto-reporting & scheduling"
    ],
    icon: "brain"
  },
  {
    id: "ai-chatbots",
    title: "AI Chatbots & Agentic AI",
    description: "Custom AI agents and intelligent chatbots that do more than answer questions — they take action. From customer support to autonomous multi-step task execution.",
    items: [
      "Custom LLM-powered chatbots",
      "Agentic AI with tool use",
      "RAG & knowledge-base bots",
      "Multi-agent orchestration"
    ],
    icon: "bot"
  },
  {
    id: "web-design",
    title: "Website Design & Development",
    description: "Custom UI/UX design and engineering built from scratch. Blazing speed, flawless mobile responsiveness, and pixel-perfect design system implementation.",
    items: [
      "Custom UI/UX design",
      "Figma to code pixel-perfect",
      "Mobile-first responsive",
      "CMS integration"
    ],
    icon: "monitor"
  },
  {
    id: "ecommerce",
    title: "E-commerce Solutions",
    description: "High-converting online stores built with modern headless architectures. Seamless checkout flows, custom subscriptions, and sub-second catalog navigation.",
    items: [
      "Custom Next.js",
      "Stripe & payment integration",
      "Inventory management",
      "Subscription flows"
    ],
    icon: "document"
  },
  {
    id: "webapp",
    title: "Web App Development",
    description: "Scalable full-stack SaaS applications, internal business tools, and client portals built with clean code and robust APIs.",
    items: [
      "React/Next.js/Node.js/Django",
      "Database design & APIs",
      "Auth & user management",
      "Deployment & DevOps"
    ],
    icon: "grid"
  },
  {
    id: "maintenance",
    title: "Maintenance & Support",
    description: "Keep your digital products and systems secure, updated, and reliable. Dedicated monthly maintenance, security patches, and priority hotfixes.",
    items: [
      "Monthly content updates",
      "Security monitoring",
      "Uptime monitoring",
      "Priority support"
    ],
    icon: "arrows"
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Deep-dive into your goals, users, workflows, and competitive landscape."
  },
  {
    number: "02",
    title: "Design",
    description: "Wireframes, system maps, and high-fidelity Figma prototypes shaped by your goals."
  },
  {
    number: "03",
    title: "Build",
    description: "Clean, performant websites, apps, automations, and integrations tested for real-world use."
  },
  {
    number: "04",
    title: "Launch",
    description: "Staged rollout with testing, monitoring, and a clear path to launch safely."
  },
  {
    number: "05",
    title: "Grow",
    description: "Analytics, optimization, automation improvements, and ongoing support after launch."
  }
];

export const FILTER_CATEGORIES = ['All', 'Web Design', 'Web App', 'Landing Page'];

export const CODE_SNIPPETS: CodeSnippet[] = [
  {
    filename: "live-metrics.ts",
    lines: [
      [
        { text: "// Real-time metric streaming hook", type: "comment" }
      ],
      [
        { text: "export ", type: "keyword" },
        { text: "async ", type: "keyword" },
        { text: "function ", type: "keyword" },
        { text: "streamMetrics(id: ", type: "normal" },
        { text: "string", type: "keyword" },
        { text: ") {", type: "normal" }
      ],
      [
        { text: "  const ", type: "keyword" },
        { text: "socket = ", type: "normal" },
        { text: "await ", type: "keyword" },
        { text: "connectSocket(", type: "normal" },
        { text: '"wss://api.example.com"', type: "string" },
        { text: ");", type: "normal" }
      ],
      [
        { text: "  const ", type: "keyword" },
        { text: "metrics = ", type: "normal" },
        { text: "await ", type: "keyword" },
        { text: "socket.subscribe(", type: "normal" },
        { text: '`dash:${id}`', type: "string" },
        { text: ");", type: "normal" }
      ],
      [
        { text: "  return ", type: "keyword" },
        { text: "{ fps: ", type: "normal" },
        { text: "60", type: "string" },
        { text: ", latency: ", type: "normal" },
        { text: '"12ms"', type: "string" },
        { text: ", activeUsers: ", type: "normal" },
        { text: "50420", type: "string" },
        { text: " };", type: "normal" }
      ],
      [
        { text: "}", type: "normal" }
      ]
    ]
  },
  {
    filename: "storefront-cart.ts",
    lines: [
      [
        { text: "// Headless cart & checkout pipeline", type: "comment" }
      ],
      [
        { text: "export ", type: "keyword" },
        { text: "async ", type: "keyword" },
        { text: "function ", type: "keyword" },
        { text: "checkoutCart(cartId: ", type: "normal" },
        { text: "string", type: "keyword" },
        { text: ") {", type: "normal" }
      ],
      [
        { text: "  const ", type: "keyword" },
        { text: "cart = ", type: "normal" },
        { text: "await ", type: "keyword" },
        { text: "SanityClient.fetchCart(cartId);", type: "normal" }
      ],
      [
        { text: "  const ", type: "keyword" },
        { text: "session = ", type: "normal" },
        { text: "await ", type: "keyword" },
        { text: "Stripe.checkout.create({", type: "normal" }
      ],
      [
        { text: "    items: cart.items, mode: ", type: "normal" },
        { text: '"subscription"', type: "string" }
      ],
      [
        { text: "  });", type: "normal" }
      ],
      [
        { text: "  return ", type: "keyword" },
        { text: "session.url;", type: "normal" }
      ],
      [
        { text: "}", type: "normal" }
      ]
    ]
  },
  {
    filename: "lead-capture.ts",
    lines: [
      [
        { text: "// SEO Structured Schema Generator", type: "comment" }
      ],
      [
        { text: "export ", type: "keyword" },
        { text: "function ", type: "keyword" },
        { text: "generateSchema(firmData: ", type: "normal" },
        { text: "LawFirm", type: "keyword" },
        { text: ") {", type: "normal" }
      ],
      [
        { text: "  const ", type: "keyword" },
        { text: "schema = {", type: "normal" }
      ],
      [
        { text: "    ", type: "normal" },
        { text: '"@type"', type: "string" },
        { text: ": ", type: "normal" },
        { text: '"LegalService"', type: "string" },
        { text: ",", type: "normal" }
      ],
      [
        { text: "    name: firmData.name, vitals: ", type: "normal" },
        { text: '"Sub-1s LCP"', type: "string" }
      ],
      [
        { text: "  };", type: "normal" }
      ],
      [
        { text: "  return ", type: "keyword" },
        { text: "JSON.stringify(schema);", type: "normal" }
      ],
      [
        { text: "}", type: "normal" }
      ]
    ]
  }
];

export interface AboutHighlight {
  number: string;
  badge: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    number: "01",
    badge: "01 — Custom Built",
    title: "Built Around Your Business",
    description: "No generic solutions. Every digital product, system, and experience is shaped around your goals, brand, audience, and workflow.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        <path d="m15 5 3 3" />
      </svg>
    ),
  },
  {
    number: "02",
    badge: "02 — Performance Focused",
    title: "Fast by Design",
    description: "We prioritize speed, clean code, responsive experiences and modern web performance from the beginning.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    number: "03",
    badge: "03 — Strategy + Design",
    title: "Designed With Purpose",
    description: "Every visual and interaction should have a reason — helping visitors understand, trust and take action.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
  },
  {
    number: "04",
    badge: "04 — Long-Term Thinking",
    title: "Built to Grow With You",
    description: "We create scalable digital foundations that can evolve as your business grows.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "What digital solutions does Websoul offer?",
    answer: "Websoul provides websites, web applications, AI automation, intelligent chatbots, headless e-commerce storefronts, custom UI/UX design, database architecture, API integrations, and ongoing maintenance."
  },
  {
    question: "Which technologies and platforms do you use?",
    answer: "We work with modern web stacks, AI services, automation platforms, and cloud infrastructure including Next.js, React.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL, MongoDB, n8n, Make, Zapier, Supabase, Stripe, Sanity CMS, and Vercel."
  },
  {
    question: "How long does a digital solution project take?",
    answer: "Timelines depend on the solution. A focused website or automation can take 2 to 3 weeks, while custom SaaS applications, integrations, and full-stack e-commerce platforms typically take 4 to 8 weeks."
  },
  {
    question: "How do you ensure quality across your digital solutions?",
    answer: "We build responsive, performant, maintainable solutions with clear testing, technical SEO where relevant, reliable integrations, and an emphasis on security and long-term usability."
  },
  {
    question: "How can I request a project estimate or hire Websoul?",
    answer: "You can reach out directly via our contact form or email us at contact@websoul.tech. We review your requirements and provide a detailed proposal and fixed timeline within 24 hours."
  }
];
