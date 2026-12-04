import { useState, useEffect } from 'react';
import { IntroLogo } from './Logo';

export function LogoIntro({ onComplete, darkMode }: { onComplete: () => void; darkMode?: boolean }) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const fadeTimer = setTimeout(() => {
      setIsExiting(true);
    }, 650);

    const completeTimer = setTimeout(() => {
      document.body.style.overflow = originalOverflow;
      onComplete();
    }, 950);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-white dark:bg-[#0F172A] flex flex-col items-center justify-center pointer-events-none select-none transition-all ${isExiting ? 'animate-intro-exit' : ''
        }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center justify-center p-6 text-center">
        <div className="relative animate-logo-intro animate-logo-sheen px-8 py-5 bg-white dark:bg-slate-800 rounded-3xl shadow-[0_12px_40px_rgba(11,25,44,0.08)] border border-slate-100 dark:border-slate-700 flex items-center justify-center">
          <IntroLogo darkMode={darkMode} />
        </div>

        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#0B192C] dark:via-blue-400 to-transparent mt-6 rounded-full opacity-60 animate-pulse" />
      </div>
    </div>
  );
}
