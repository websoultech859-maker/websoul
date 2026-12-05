import { useState } from 'react';
import { Reveal } from '../motion';
import { pathFor, linkClick } from '../lib/links';
import { FILTER_CATEGORIES, PROJECTS, type Page } from '../data/site';

export function WorkPage({ navigate }: { navigate: (page: Page, id?: number) => void }) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 bg-white dark:bg-[#0F172A] transition-colors duration-300">
      <Reveal>
        <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
          Portfolio
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B192C] dark:text-white mb-3 sm:mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Digital Solutions Portfolio & Case Studies
        </h1>
        <p className="text-base sm:text-lg text-[#475569] dark:text-slate-400 max-w-xl">
          47 projects shipped. Here are the ones that mattered most.
        </p>

        <div className="flex flex-wrap gap-2 sm:gap-3 my-6 sm:my-8">
          {FILTER_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-mono-tech transition-all cursor-pointer ${isActive
                  ? 'bg-[#0B192C] dark:bg-blue-600 text-white border border-[#0B192C] dark:border-blue-500 shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-[#475569] dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#0B192C] dark:hover:border-slate-500 hover:text-[#0B192C] dark:hover:text-white'
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredProjects.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 80}>
            <div
              className="relative focus-within:ring-2 focus-within:ring-blue-500/60 card-hover glimmer rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xs cursor-pointer group flex flex-col justify-between h-full"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={project.image}
                  alt={`${project.title} - Custom ${project.category} Digital Solutions Case Study`}
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="500"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#0B192C]/80 dark:bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 p-3">
                  <span className="text-xs font-bold font-mono-tech text-white bg-white/20 dark:bg-slate-800/40 px-3.5 py-1.5 rounded-full border border-white/30 backdrop-blur-xs">
                    Case Study →
                  </span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="relative z-10 text-xs font-bold font-mono-tech text-white bg-blue-600 hover:bg-blue-500 px-3.5 py-1.5 rounded-full border border-blue-400 backdrop-blur-xs inline-flex items-center gap-1 shadow-md transition-all"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono-tech text-[#0B192C] dark:text-blue-400 font-semibold uppercase tracking-wider">
                      {project.category}
                    </span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="relative z-10 inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono-tech font-semibold text-[#0B192C] dark:text-blue-300 bg-[#0B192C]/5 dark:bg-blue-950/50 border border-[#0B192C]/15 dark:border-blue-500/30 hover:bg-[#0B192C] hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all shrink-0"
                      >
                        Visit Site ↗
                      </a>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0B192C] dark:text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    <a href={pathFor('project', project.id)} onClick={linkClick(() => navigate('project', project.id))} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{project.title}</a>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 mb-4 leading-relaxed">
                    {project.result}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-auto">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] sm:text-xs font-mono-tech px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-[#475569] dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
