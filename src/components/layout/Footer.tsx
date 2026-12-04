import { pathFor, linkClick } from '../../lib/links';
import { type Page } from '../../data/site';
import { FooterLogo } from './Logo';

export function Footer({ navigate, darkMode }: { navigate: (page: Page, id?: number) => void; darkMode?: boolean }) {
  // Pricing removed from footer navigation
  const footerLinks: Page[] = ['work', 'services', 'automations', 'about', 'blog', 'contact'];

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 mt-16 sm:mt-20 py-10 sm:py-12 bg-[#F8FAFC] dark:bg-slate-900/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-12">
          {/* Left: Logo & Tagline */}
          <div className="max-w-sm">
            <a
              href="/"
              onClick={linkClick(() => navigate('home'))}
              aria-label="Websoul home"
              className="cursor-pointer mb-4 inline-block group"
            >
              <div className="p-0 bg-transparent border-0 shadow-none rounded-none inline-flex items-center transition-all duration-300 group-hover:scale-[1.01]">
                <FooterLogo darkMode={darkMode} />
              </div>
            </a>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
              Building high-performance websites, intelligent automations, and digital products for startups and growing businesses. Thoughtful strategy, hand-crafted code, zero bloat.
            </p>
          </div>

          {/* Right: Navigate & Connect columns */}
          <div className="grid grid-cols-2 gap-8 sm:gap-16 md:gap-20">
            {/* Column 1: Navigate */}
            <div>
              <h4 className="text-xs uppercase tracking-widest font-mono-tech text-[#0B192C] dark:text-slate-200 font-semibold mb-4">
                Navigate
              </h4>
              <ul className="space-y-2.5 sm:space-y-3">
                {footerLinks.map((p) => (
                  <li key={p}>
                    <a
                      href={pathFor(p)}
                      onClick={linkClick(() => navigate(p))}
                      className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white link-underline capitalize cursor-pointer font-medium"
                    >
                      {p === 'automations' ? 'Automations' : p}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Connect */}
            <div>
              <h4 className="text-xs uppercase tracking-widest font-mono-tech text-[#0B192C] dark:text-slate-200 font-semibold mb-4">
                Connect
              </h4>
              <ul className="space-y-2.5 sm:space-y-3">
                <li>
                  <a
                    href="https://github.com/websoultech859-maker"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white link-underline cursor-pointer font-medium"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.upwork.com/freelancers/~01d7d412bcc5a680b1"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white link-underline cursor-pointer font-medium"
                  >
                    Upwork
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/websoultech/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white link-underline cursor-pointer font-medium"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:contact@websoul.tech"
                    className="text-xs sm:text-sm text-[#0B192C] dark:text-blue-400 font-semibold hover:underline font-mono-tech cursor-pointer"
                  >
                    contact@websoul.tech
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 dark:border-slate-800 mt-10 sm:mt-12 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
          <p className="text-xs font-mono-tech text-[#64748B] dark:text-slate-500">
            © {new Date().getFullYear()} Websoul. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {([
              ['privacy', 'Privacy Policy'],
              ['terms', 'Terms of Service'],
              ['data-deletion', 'Data deletion'],
              ['accessibility', 'Accessibility'],
            ] as [Page, string][]).map(([p, label]) => (
              <a
                key={p}
                href={pathFor(p)}
                onClick={linkClick(() => navigate(p))}
                className="text-xs font-mono-tech text-[#64748B] dark:text-slate-500 hover:text-[#0B192C] dark:hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
