import { Reveal } from '../motion';
import { pathFor, linkClick } from '../lib/links';
import { PROJECTS, type Page } from '../data/site';
import { ButtonPrimary } from '../components/ui/Buttons';

export function ProjectDetailPage({
  projectId,
  navigate,
}: {
  projectId: number;
  navigate: (page: Page, id?: number) => void;
}) {
  const project = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];

  const prevProjectId = project.id === 1 ? PROJECTS[PROJECTS.length - 1].id : project.id - 1;
  const nextProjectId = project.id === PROJECTS.length ? 1 : project.id + 1;

  return (
    <div className="max-w-4xl mx-auto pt-24 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0F172A] transition-colors duration-300">
      <Reveal>
        <a
          href={pathFor('work')}
          onClick={linkClick(() => navigate('work'))}
          className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#0B192C] dark:text-blue-400 font-semibold hover:underline mb-5 sm:mb-6 cursor-pointer"
        >
          ← Back to Work
        </a>

        <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
          {project.category}
        </span>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2 sm:mb-3">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {project.title}
          </h1>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B192C] dark:bg-blue-600 hover:bg-[#1E3A8A] dark:hover:bg-blue-500 text-white text-xs sm:text-sm font-mono-tech font-semibold transition-all shadow-md shrink-0 cursor-pointer"
            >
              <span>Visit Live Website</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
        </div>
        <p className="text-lg sm:text-xl text-[#475569] dark:text-slate-400 mb-6 sm:mb-8">
          {project.tagline}
        </p>

        <div className="aspect-video rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 mb-8 sm:mb-12 shadow-lg">
          <img
            src={project.image}
            alt={`${project.title} - Custom ${project.category} Case Study Showcase`}
            loading="lazy"
            decoding="async"
            width="800"
            height="500"
            className="w-full aspect-[16/9] object-cover rounded-xl sm:rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <div className="bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-5 sm:p-6">
            <h3 className="text-lg sm:text-xl font-bold text-[#0B192C] dark:text-white mb-2.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              The Challenge
            </h3>
            <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div className="bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-5 sm:p-6">
            <h3 className="text-lg sm:text-xl font-bold text-[#0B192C] dark:text-white mb-2.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              The Solution
            </h3>
            <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mb-8 sm:mb-12">
          <h4 className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-slate-300 font-semibold mb-3 sm:mb-4">
            Tech Stack Used
          </h4>
          <div className="flex flex-wrap gap-2 sm:gap-2.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg px-3 py-1.5 font-mono-tech text-xs border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-[#0B192C] dark:text-slate-200 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 mb-12 sm:mb-16">
          <a
            href={pathFor('project', prevProjectId)}
            onClick={linkClick(() => navigate('project', prevProjectId))}
            className="w-full sm:w-auto text-center sm:text-left text-xs sm:text-sm font-mono-tech text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white font-medium transition-colors cursor-pointer py-2 sm:py-0"
          >
            ← Previous Project
          </a>
          <a
            href={pathFor('project', nextProjectId)}
            onClick={linkClick(() => navigate('project', nextProjectId))}
            className="w-full sm:w-auto text-center sm:text-right text-xs sm:text-sm font-mono-tech text-[#475569] dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white font-medium transition-colors cursor-pointer py-2 sm:py-0"
          >
            Next Project →
          </a>
        </div>

        <div className="text-center">
          <ButtonPrimary href={pathFor('contact')} onClick={() => navigate('contact')} className="px-8 py-4 text-base mx-auto">
            Start a Project →
          </ButtonPrimary>
        </div>
      </Reveal>
    </div>
  );
}
