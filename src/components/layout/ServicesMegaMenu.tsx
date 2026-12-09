import { useState, useEffect } from 'react';
import { pathFor, linkClick } from '../../lib/links';
import {
  SERVICE_CATEGORY_EVENT,
  categoryIdFromHash,
  hashForCategoryId,
  selectServiceCategory,
} from '../../lib/serviceNav';
import type { Page } from '../../data/site';
import {
  SERVICE_CATEGORIES,
  CATEGORY_THEME_STYLES,
} from '../../data/servicesData';
import { LucideIcon } from '../services/ServiceIcons';

function useActiveServiceCategory(isOnServicesPage: boolean): string | null {
  const [activeId, setActiveId] = useState<string | null>(() => {
    if (!isOnServicesPage || typeof window === 'undefined') return null;
    return categoryIdFromHash(window.location.hash);
  });

  useEffect(() => {
    if (!isOnServicesPage) {
      setActiveId(null);
      return;
    }
    const sync = () => setActiveId(categoryIdFromHash(window.location.hash));
    sync();

    const onSelect = (event: Event) => {
      const id = (event as CustomEvent<{ categoryId: string | null }>).detail?.categoryId ?? null;
      setActiveId(id);
    };

    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    window.addEventListener(SERVICE_CATEGORY_EVENT, onSelect);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
      window.removeEventListener(SERVICE_CATEGORY_EVENT, onSelect);
    };
  }, [isOnServicesPage]);

  return activeId;
}

function navigateToServiceCategory(
  categoryId: string,
  navigate: (page: Page, id?: number) => void,
  onDone: () => void
) {
  const slug = hashForCategoryId(categoryId);
  const basePath = pathFor('services');
  const targetUrl = `${basePath}#${slug}`;
  const alreadyOnServices =
    typeof window !== 'undefined' &&
    window.location.pathname.replace(/\/$/, '') === basePath;

  selectServiceCategory(categoryId);
  onDone();

  if (alreadyOnServices) {
    if (
      typeof window !== 'undefined' &&
      `${window.location.pathname}${window.location.hash}` !== targetUrl
    ) {
      window.history.pushState({ page: 'services', category: categoryId }, '', targetUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    navigate('services');
    if (typeof window !== 'undefined') {
      window.history.replaceState({ page: 'services', category: categoryId }, '', targetUrl);
    }
  }
}

interface ServicesMegaMenuProps {
  open: boolean;
  darkMode: boolean;
  currentPage?: Page;
  navigate: (page: Page, id?: number) => void;
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function ServicesMegaMenu({
  open,
  darkMode,
  currentPage,
  navigate,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: ServicesMegaMenuProps) {
  const activeCategoryId = useActiveServiceCategory(currentPage === 'services');

  const leftColumn = SERVICE_CATEGORIES.slice(0, 3);
  const rightColumn = SERVICE_CATEGORIES.slice(3, 6);

  const renderDesktopItem = (category: (typeof SERVICE_CATEGORIES)[number]) => {
    const isSelected = activeCategoryId === category.id;
    const catTheme = CATEGORY_THEME_STYLES[category.theme];

    return (
      <li key={category.id} role="none">
        <a
          role="menuitem"
          href={`${pathFor('services')}#${hashForCategoryId(category.id)}`}
          tabIndex={open ? 0 : -1}
          aria-current={isSelected ? 'page' : undefined}
          onClick={linkClick(() =>
            navigateToServiceCategory(category.id, navigate, onClose)
          )}
          className={`group flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
            isSelected
              ? darkMode
                ? 'bg-slate-800/95 border-cyan-400/35 text-white'
                : 'bg-slate-100/95 border-slate-200/90 text-[#0B192C]'
              : darkMode
                ? 'border-transparent text-slate-300 hover:bg-slate-800/70 hover:text-white'
                : 'border-transparent text-[#334155] hover:bg-slate-50 hover:text-[#0B192C]'
          }`}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span
              className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${catTheme.iconBox} ${catTheme.iconText}`}
            >
              <LucideIcon name={category.icon} className="w-3.5 h-3.5" />
            </span>
            <span
              className="text-xs sm:text-[13px] font-semibold truncate"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {category.shortName}
            </span>
          </span>

          <LucideIcon
            name="chevron-right"
            className={`w-3.5 h-3.5 shrink-0 transition-all duration-150 ${
              isSelected
                ? darkMode
                  ? 'text-cyan-400 opacity-100'
                  : 'text-blue-600 opacity-100'
                : 'text-slate-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
            }`}
          />
        </a>
      </li>
    );
  };

  return (
    <div
      id="services-mega-menu"
      role="menu"
      aria-label="Services"
      data-open={open ? '' : undefined}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') onMouseEnter();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') onMouseLeave();
      }}
      className={`mega-menu-shell absolute top-full left-1/2 -translate-x-1/2 z-50 pt-2 w-[420px] sm:w-[460px] max-w-[calc(100vw-2rem)] ${
        open ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div
        className={`mega-menu-panel rounded-2xl p-2 border overflow-hidden transition-colors ${
          darkMode
            ? 'bg-[#091122]/96 border-slate-700/80 shadow-[0_22px_50px_-14px_rgba(0,0,0,0.75),0_0_0_1px_rgba(56,189,248,0.1)]'
            : 'bg-white/98 border-slate-200/95 shadow-[0_20px_48px_-16px_rgba(11,25,44,0.16)]'
        }`}
        style={{ backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)' }}
      >
        <div className="grid grid-cols-2 gap-1.5">
          <ul className="space-y-1">
            {leftColumn.map(renderDesktopItem)}
          </ul>
          <ul className="space-y-1">
            {rightColumn.map(renderDesktopItem)}
          </ul>
        </div>
      </div>
    </div>
  );
}

interface MobileServicesAccordionProps {
  open: boolean;
  onToggle: () => void;
  isActivePage: boolean;
  navigate: (page: Page, id?: number) => void;
  closeDrawer: () => void;
}

export function MobileServicesAccordion({
  open,
  onToggle,
  isActivePage,
  navigate,
  closeDrawer,
}: MobileServicesAccordionProps) {
  const activeCategoryId = useActiveServiceCategory(isActivePage);

  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="mobile-services-accordion"
        className={`w-full text-lg sm:text-xl font-medium text-left px-4 py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-between min-h-[48px] ${
          isActivePage
            ? 'bg-slate-100 dark:bg-slate-800/90 text-[#0B192C] dark:text-white font-semibold shadow-xs'
            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-[#0B192C] dark:hover:text-white'
        }`}
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        <span>Services</span>
        <svg
          className={`w-5 h-5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        id="mobile-services-accordion"
        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'grid-rows-[1fr] opacity-100 mt-1' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden" inert={!open}>
          <ul className="pl-3 pr-1 pb-1.5 space-y-1">
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = activeCategoryId === category.id;
              const catTheme = CATEGORY_THEME_STYLES[category.theme];
              return (
                <li key={category.id}>
                  <a
                    href={`${pathFor('services')}#${hashForCategoryId(category.id)}`}
                    aria-current={isSelected ? 'page' : undefined}
                    onClick={linkClick(() =>
                      navigateToServiceCategory(category.id, navigate, closeDrawer)
                    )}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isSelected
                        ? 'bg-slate-100 dark:bg-slate-800/90 text-[#0B192C] dark:text-white font-semibold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-[#0B192C] dark:hover:text-white'
                    }`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${catTheme.iconBox} ${catTheme.iconText}`}
                    >
                      <LucideIcon name={category.icon} className="w-3.5 h-3.5" />
                    </span>
                    <span className="truncate">{category.shortName}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
