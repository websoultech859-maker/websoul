// Coordinator for URL hash-based navigation between the Navbar Mega Menu,
// Services page dynamic Hero sections, and browser Back/Forward history.

export const SERVICE_CATEGORY_EVENT = 'websoul:select-service-category';

/** Canonical URL hash slug per service category ID. */
export const CATEGORY_TO_HASH: Record<string, string> = {
  'web-software': 'web-development',
  'ai-automation': 'ai-automation',
  'crm-systems': 'crm-systems',
  'digital-growth': 'growth-seo',
  'mobile-apps': 'mobile-apps',
  'cloud-maintenance': 'cloud-support',
};

/** Reverse lookup supporting both canonical slugs and legacy category IDs. */
const HASH_TO_CATEGORY: Record<string, string> = {
  'web-development': 'web-software',
  'web-software': 'web-software',
  'ai-automation': 'ai-automation',
  'crm-systems': 'crm-systems',
  'growth-seo': 'digital-growth',
  'digital-growth': 'digital-growth',
  'mobile-apps': 'mobile-apps',
  'cloud-support': 'cloud-maintenance',
  'cloud-maintenance': 'cloud-maintenance',
};

export function hashForCategoryId(categoryId: string): string {
  return CATEGORY_TO_HASH[categoryId] ?? categoryId;
}

export function categoryIdFromHash(rawHash: string): string | null {
  const clean = rawHash.replace(/^#/, '').trim().toLowerCase();
  if (!clean) return null;
  return HASH_TO_CATEGORY[clean] ?? null;
}

let pendingCategoryId: string | null | undefined = undefined;

/**
 * Notify ServicesPage to switch to a specific category hero (`string`)
 * or reset to the default Services overview hero (`null`).
 */
export function selectServiceCategory(categoryId: string | null) {
  pendingCategoryId = categoryId;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<{ categoryId: string | null }>(SERVICE_CATEGORY_EVENT, {
        detail: { categoryId },
      })
    );
  }
}

export function consumePendingServiceCategory(): string | null | undefined {
  const val = pendingCategoryId;
  pendingCategoryId = undefined;
  return val;
}
