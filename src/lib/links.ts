import type React from 'react';
import type { Page } from '../data/site';

const PAGE_PATHS: Partial<Record<Page, string>> = {
  home: '/',
  work: '/work',
  automations: '/automations',
  services: '/services',
  about: '/about',
  contact: '/contact',
  blog: '/blog',
  'admin-login': '/admin/login',
  admin: '/admin',
  'admin-blogs': '/admin/blogs',
  'admin-blog-new': '/admin/blogs/new',
  'admin-autopilot': '/admin/autopilot',
  'ai-hiring-agent': '/automations/ai-hiring-agent',
  payloadpipe: '/automations/payloadpipe',
  'hospital-ai': '/automations/hospital-ai',
  privacy: '/privacy',
  terms: '/terms',
  'data-deletion': '/data-deletion',
  accessibility: '/accessibility',
  '404': '/404',
};

/** Canonical URL path for a page (inverse of resolveRoute). */
export function pathFor(page: Page | string, param?: number | string): string {
  if (page === 'blog-detail' && param) return `/blog/${param}`;
  if (page === 'admin-blog-edit' && param) return `/admin/blogs/edit/${param}`;
  if (page === 'project' && param !== undefined) return `/project/${Number(param)}`;
  return PAGE_PATHS[page as Page] ?? "/";
}

/**
 * onClick for <a href> elements that navigate client-side: plain left clicks run `fn`;
 * Ctrl/Cmd/Shift/Alt and middle clicks fall through to the browser (open in new tab, etc.).
 */
export function linkClick(fn: () => void) {
  return (e: React.MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    fn();
  };
}
