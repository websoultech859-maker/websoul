# Websoul.tech — Custom Web Development & Engineering Agency

[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-Image_CDN-3448C5?logo=cloudinary&logoColor=white)](https://cloudinary.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com/)

**Websoul.tech** is a web development and digital engineering agency platform engineered with React 19, TypeScript, Vite, and Tailwind CSS v4. It showcases client case studies, custom service offerings, and interactive client conversion funnels, backed by an integrated, Firestore-powered **Blog CMS & Protected Admin Panel**.

---

## Key Features

- **Dynamic Agency Showcase**:
  - Interactive project case studies featuring before/after performance benchmarks (Fulfillment Ink, Family Dashboard, Leo's Steam Wash, Orbit Analytics, etc.).
  - Detailed service breakdowns with technical deliverables and pricing packages.
  - Testimonial spotlights and client FAQ accordion.

- **Integrated Blog CMS (Content Management System)**:
  - Backed by **Google Cloud Firestore** for persistent real-time storage.
  - Direct browser image uploads via **Cloudinary unsigned presets** with live progress indicators.
  - Rich Markdown editing toolbar, live preview modal, auto-slug generation, reading time calculation, and tag management.
  - Automatic collection seeding (`INITIAL_BLOGS`) on first run.

- **Protected Admin Panel (`/admin`)**:
  - Secure authentication via HMAC-SHA256 JWT tokens with Vite dev-server mock middleware and serverless API handlers.
  - Real-time dashboard statistics: total articles, published counts, draft counts, and featured highlights.
  - Full CRUD operations with instant search, category filtering, and one-click publish/featured toggling.

- **Design System & Aesthetics**:
  - Built on **Tailwind CSS v4** with a dark/light mode toggle saved in `localStorage`.
  - Curated typography utilizing **Space Grotesk** (headings), **Inter** (body), and **JetBrains Mono** (technical accents).
  - Custom scrollbars, glassmorphic headers, subtle hover micro-interactions, and an animated intro splash screen.

- **Technical SEO & Analytics**:
  - SPA head manager dynamically updating `<title>`, `<meta name="description">`, OpenGraph, Twitter Cards, robots tags, and canonical links on client route transitions.
  - Injected JSON-LD Schema markup for `Organization`, `ProfessionalService`, `BreadcrumbList`, and `BlogPosting`.
  - Google Analytics 4 (`G-F64N2LC4LV`) client-side pageview tracking.

---

## Architecture & Codebase Map

```
websoul-site/
├── api/                      # Vercel serverless functions
│   ├── _lib/                 # Shared server code: auth, Firestore, rate limit, autopilot rules
│   ├── auth/                 # login, logout, verify (admin session cookie)
│   ├── autopilot.ts          # Blog Autopilot API (admin review + n8n automation key)
│   ├── blogs.ts              # Blog CRUD for the admin and n8n
│   └── upload-signature.ts   # Signed Cloudinary uploads
├── dev/
│   └── draft-preview.html    # Dev-only page the blog writer uses to check a draft (never built)
├── public/                   # Static files served as-is
│   ├── automations/          # Case-study screenshots (ai-hiring-agent, hospital-ai, payloadpipe)
│   ├── projects/             # Portfolio project images
│   ├── websoul_logo/         # Logo set for light and dark themes
│   └── robots.txt, llms.txt, site.webmanifest, icons, og-image.png
├── scripts/
│   ├── prerender.mjs         # Build step: static HTML, head tags and sitemap for every route
│   └── hash-password.mjs     # Hash an admin password for ADMIN_USERS
├── src/
│   ├── App.tsx               # App shell: routing, theme, intro, admin vs public layout
│   ├── main.tsx              # Browser entry
│   ├── entry-server.tsx      # Build-time entry used by the prerenderer
│   ├── routes.ts             # URL → page resolution and per-page SEO metadata
│   ├── pageChunks.ts         # Pages that load as separate chunks
│   ├── pages/                # One file per routed page
│   │   ├── admin/            # Admin panel (lazy-loaded): blogs, Autopilot review, login
│   │   └── blog/             # Blog index and article page
│   ├── components/           # Shared UI
│   │   ├── layout/           # Nav, Footer, Logo, LogoIntro, ThemeToggle
│   │   ├── sections/         # AboutSection, FAQSection
│   │   ├── ui/               # Buttons, ServiceIcon
│   │   └── blog/             # BlogArticle (article renderer), BlogCard, LatestBlogsSection
│   ├── data/site.tsx         # Site content: projects, services, FAQs, page types
│   ├── services/             # Blog storage, admin auth, Autopilot API client
│   ├── lib/                  # analytics, cloudinary, links, lazyPage
│   ├── motion/               # Scroll reveal and motion primitives
│   ├── seo/head.ts           # <head> tags and JSON-LD
│   ├── dev/draftPreview.tsx  # Script for dev/draft-preview.html
│   └── types/blog.ts         # Blog types
├── tests/                    # node --test suites (API rules, auth, links, uploads)
├── firestore.rules           # Firestore security rules
├── vercel.json               # Headers, redirects, rewrites
└── vite.config.ts            # Vite config + local admin login middleware
```

---

## Technology Stack

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Framework & UI** | React 19, TypeScript 5.7 | Functional components, custom hooks, typed interfaces |
| **Tooling & Bundler** | Vite 6 | Rapid HMR and optimized production bundling |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) | CSS-first config with custom theme variants and keyframes |
| **Database** | Google Cloud Firestore (`firebase` 12.18) | Document database for blog storage and retrieval |
| **Media CDN** | Cloudinary | Fast, unsigned image uploads for article covers |
| **Authentication** | Serverless / Client fallback | HMAC-SHA256 token verification with local/session storage |
| **Contact Form** | EmailJS (`@emailjs/browser`) | Client-side email dispatch with service templates |
| **Analytics & SEO** | GA4 + Schema.org JSON-LD | Track user journeys and maximize search visibility |
| **Hosting** | Vercel | Production hosting with apex redirects and SPA rewrite rules |

---

## Route Overview

### Public Routes
- `/` or `/home` — Agency homepage (Hero, tech stacks, portfolio highlights, process, testimonials, FAQ).
- `/work` or `/projects` — Case studies portfolio filterable by project category.
- `/project/:id` — In-depth project breakdown with challenge, solution, and before/after metrics.
- `/services` — Detailed breakdown of engineering offerings and deliverables.
- `/about` — Team background, development philosophy, and core principles.
- `/pricing` — Transparent project tiers (Starter, Growth, Custom).
- `/contact` — Contact form with budget selector and direct email copy.
- `/blog` — Public blog index with live search and category pills.
- `/blog/:slug` — Individual technical article with table of contents, author bio, and related posts.

### Protected Admin Routes
- `/admin/login` — Administrator login screen.
- `/admin` — High-level metric dashboard overview.
- `/admin/blogs` — Article management table (search, publish toggle, feature toggle, delete).
- `/admin/blogs/new` — Full-featured technical article creation form.
- `/admin/blogs/edit/:id` — Article editor with pre-populated data.

---

## Getting Started

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Ahsan0009/Websoul.tech.git
cd websoul
npm install
```

### 2. Environment Configuration (Optional)
Create a `.env` or `.env.local` file in the root directory if customizing third-party services:

```env
# Cloudinary (Optional - for custom image presets)
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=websoul_blogs

# EmailJS (Optional - defaults provided in code)
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key

# Google Analytics 4 (Optional - defaults to G-F64N2LC4LV)
VITE_GA_MEASUREMENT_ID=G-F64N2LC4LV
```

### 3. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

> [!TIP]
> The Vite dev server includes a custom middleware plugin (`authDevPlugin`) in `vite.config.ts` that intercepts `/api/auth/login` locally, allowing full admin login testing without deploying serverless functions.

### 4. Build for Production
```bash
npm run build
```
Generates the optimized static build in the `dist/` directory.

### 5. Preview Production Build
```bash
npm run preview
```

### 6. Run the Tests
```bash
npm test
```

---

## Deployment

This project is pre-configured for deployment on **Vercel**:
- `vercel.json` redirects `websoul.tech` to `www.websoul.tech`, keeps old URLs working with permanent redirects, and serves the prerendered pages.
- Serverless endpoints in `api/` are automatically detected and deployed as Vercel serverless functions.

---

## License

Private repository. All rights reserved by **Websoul.tech**.
