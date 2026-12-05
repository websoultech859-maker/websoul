import { useEffect } from 'react';
import { pathFor } from '../lib/links';
import { type Page } from '../data/site';
import { ButtonPrimary, ButtonSecondary } from '../components/ui/Buttons';

export function NotFoundPage({ navigate }: { navigate: (page: Page) => void }) {
  useEffect(() => {
    document.title = '404 Page Not Found | Websoul';
    let robots = document.querySelector('meta[name="robots"]');
    if (robots) {
      robots.setAttribute('content', 'noindex, follow');
    }
    return () => {
      if (robots) {
        robots.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      }
    };
  }, []);

  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 text-center min-h-[60vh] flex flex-col items-center justify-center">
      <span className="text-5xl sm:text-6xl font-bold font-mono-tech text-[#0B192C] dark:text-blue-400 mb-4">
        404
      </span>
      <h1 className="text-2xl sm:text-4xl font-bold text-[#0B192C] dark:text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-[#475569] dark:text-slate-400 max-w-md mb-8 leading-relaxed">
        The page you are looking for does not exist or has been moved. Explore our digital solutions or return home.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <ButtonPrimary href={pathFor('home')} onClick={() => navigate('home')}>
          Return to Homepage
        </ButtonPrimary>
        <ButtonSecondary href={pathFor('services')} onClick={() => navigate('services')}>
          Explore Digital Solutions
        </ButtonSecondary>
      </div>
    </div>
  );
}
