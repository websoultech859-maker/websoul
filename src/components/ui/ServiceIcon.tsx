import { type ServiceItem } from '../../data/site';

// Service Icons SVG Helper
export function ServiceIcon({ type }: { type: ServiceItem['icon'] }) {
  if (type === 'brain') {
    return (
      <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.5 2a2.5 2.5 0 0 1 2.45 2H14a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3h-1v2h1a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3h-2.05A2.5 2.5 0 0 1 7 20.5v-.09A3 3 0 0 1 5 18V6a3 3 0 0 1 2-2.83V3a1 1 0 0 1 1-1z" />
        <path d="M9.5 2a2.5 2.5 0 0 0-2.45 2H5a3 3 0 0 0-3 3v1a3 3 0 0 0 3 3h1v2H5a3 3 0 0 0-3 3v1a3 3 0 0 0 3 3h2.05A2.5 2.5 0 0 0 10 20.5" />
        <line x1="12" y1="8" x2="12" y2="10" />
        <line x1="12" y1="14" x2="12" y2="16" />
        <path d="M8 12h8" />
      </svg>
    );
  }
  if (type === 'bot') {
    return (
      <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" fill="currentColor" fillOpacity="0.08" />
        <path d="M12 11V6" />
        <circle cx="12" cy="4" r="2" />
        <line x1="8" y1="16" x2="8" y2="16" strokeWidth="3" strokeLinecap="round" />
        <line x1="16" y1="16" x2="16" y2="16" strokeWidth="3" strokeLinecap="round" />
        <path d="M7 19h10" />
      </svg>
    );
  }
  if (type === 'monitor') {
    return (
      <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <path d="M7 8l3 3-3 3" />
        <line x1="13" y1="14" x2="17" y2="14" />
      </svg>
    );
  }
  if (type === 'document') {
    return (
      <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <circle cx="12" cy="15" r="3" />
        <line x1="12" y1="13.5" x2="12" y2="16.5" />
        <line x1="10.5" y1="15" x2="13.5" y2="15" />
      </svg>
    );
  }
  if (type === 'grid') {
    return (
      <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" fill="currentColor" fillOpacity="0.1" />
        <rect x="14" y="3" width="7" height="7" rx="1" fill="currentColor" fillOpacity="0.1" />
        <rect x="14" y="14" width="7" height="7" rx="1" fill="currentColor" fillOpacity="0.1" />
        <rect x="3" y="14" width="7" height="7" rx="1" fill="currentColor" fillOpacity="0.1" />
      </svg>
    );
  }
  if (type === 'radial') {
    return (
      <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg className="w-6 h-6 text-[#0B192C] dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.5 2v6h-6" />
      <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
    </svg>
  );
}
