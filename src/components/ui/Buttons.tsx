import React from 'react';
import { linkClick } from '../../lib/links';

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  /** When set, renders a real link (crawlable, Ctrl/Cmd-click opens a new tab). */
  href?: string;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
};

function ActionButton({ children, onClick, href, className = '', type = 'button', base }: ButtonProps & { base: string }) {
  // <button> shrink-wraps as flex; an <a> would stretch, so links get w-fit unless told otherwise.
  const width = href && !/(^|\s)w-full(\s|$)/.test(className) ? 'w-fit' : '';
  const cls = `${base} ${width} flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-sm cursor-pointer transition-[background-color,border-color,box-shadow,transform,color] duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${className}`;
  const style = { fontFamily: "'Space Grotesk', sans-serif" };
  if (href) {
    return (
      <a href={href} onClick={onClick ? linkClick(onClick) : undefined} className={cls} style={style}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls} style={style}>
      {children}
    </button>
  );
}

export function ButtonPrimary(props: ButtonProps) {
  return (
    <ActionButton
      {...props}
      base="text-white bg-[#0B192C] dark:bg-blue-600 hover:bg-[#1E3A8A] dark:hover:bg-blue-500 shadow-sm hover:shadow-md"
    />
  );
}

export function ButtonSecondary(props: ButtonProps) {
  return (
    <ActionButton
      {...props}
      base="text-[#0B192C] dark:text-slate-100 bg-white dark:bg-slate-800 border border-[#0B192C]/20 dark:border-slate-700 hover:border-[#0B192C] dark:hover:border-slate-500 hover:bg-[#0B192C]/5 dark:hover:bg-slate-700/80"
    />
  );
}
