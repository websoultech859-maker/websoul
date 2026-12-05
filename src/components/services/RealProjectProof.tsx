import React from 'react';
import { pathFor, linkClick } from '../../lib/links';
import type { Page } from '../../data/site';
import { VERIFIED_PROJECT_PROOFS } from '../../data/servicesData';
import { Reveal } from '../../motion';
import { LucideIcon } from './ServiceIcons';

interface RealProjectProofProps {
  navigate: (page: Page, id?: number) => void;
}

export function RealProjectProof({ navigate }: RealProjectProofProps) {
  return (
    <section
      id="project-proof"
      className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#080E1C] border-y border-slate-200/80 dark:border-slate-800/90 transition-colors duration-300"
      aria-labelledby="project-proof-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-700 dark:text-cyan-400 font-semibold block mb-2.5">
                Verified Portfolio &amp; Case Studies
              </span>
              <h2
                id="project-proof-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Built to Solve Real Business Problems
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-slate-400 leading-relaxed">
                Every example below is an actual platform or automation system from the WebSoul
                portfolio — detailing the challenge, engineering workflow, stack, and documented
                outcome.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={pathFor('automations')}
                onClick={linkClick(() => navigate('automations'))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#0B192C] dark:text-cyan-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#0B192C] dark:hover:border-cyan-400/60 transition-colors"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <span>All Automations</span>
                <LucideIcon name="arrow-right" className="w-3.5 h-3.5" />
              </a>
              <a
                href={pathFor('work')}
                onClick={linkClick(() => navigate('work'))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#0B192C] dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#0B192C] dark:hover:border-slate-500 transition-colors"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <span>Full Portfolio</span>
                <LucideIcon name="arrow-right" className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {VERIFIED_PROJECT_PROOFS.map((project, idx) => {
            const href = pathFor(project.routePage, project.projectId);
            return (
              <Reveal key={project.id} delay={idx * 60}>
                <article
                  style={
                    {
                      '--card-accent': '#06b6d4',
                      '--card-accent-2': '#6366f1',
                    } as React.CSSProperties
                  }
                  className="svc-card overflow-hidden flex flex-col justify-between h-full group"
                >
                  <div>
                    {/* Screenshot */}
                    <a
                      href={href}
                      onClick={linkClick(() => navigate(project.routePage, project.projectId))}
                      className="block aspect-video overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 relative"
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        decoding="async"
                        width={800}
                        height={450}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-mono-tech uppercase tracking-wider font-semibold bg-[#0B192C]/85 text-white backdrop-blur-xs border border-white/15">
                        {project.categoryBadge}
                      </span>
                    </a>

                    <div className="p-5 sm:p-6">
                      <h3
                        className="text-lg sm:text-xl font-bold text-[#0B192C] dark:text-white group-hover:text-blue-700 dark:group-hover:text-cyan-300 transition-colors mb-3"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        <a
                          href={href}
                          onClick={linkClick(() => navigate(project.routePage, project.projectId))}
                        >
                          {project.title}
                        </a>
                      </h3>

                      <div className="space-y-3 text-xs sm:text-[13px] leading-relaxed">
                        <div>
                          <span className="font-mono-tech uppercase text-[10px] tracking-wider font-semibold text-slate-500 dark:text-slate-400 block mb-0.5">
                            Business Challenge
                          </span>
                          <p className="text-[#475569] dark:text-slate-300/90">{project.challenge}</p>
                        </div>

                        <div>
                          <span className="font-mono-tech uppercase text-[10px] tracking-wider font-semibold text-slate-500 dark:text-slate-400 block mb-0.5">
                            Solution Built
                          </span>
                          <p className="text-[#475569] dark:text-slate-300/90">{project.solution}</p>
                        </div>

                        <div className="rounded-xl p-3 bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800">
                          <span className="font-mono-tech uppercase text-[10px] tracking-wider font-semibold text-cyan-700 dark:text-cyan-400 block mb-1">
                            Business Workflow
                          </span>
                          <p className="font-mono-tech text-[11px] text-[#0B192C] dark:text-slate-200 leading-relaxed">
                            {project.workflow}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono-tech uppercase text-[10px] tracking-wider font-semibold text-emerald-700 dark:text-emerald-400 block mb-0.5">
                            Documented Outcome
                          </span>
                          <p className="text-[#334155] dark:text-slate-200 font-medium">{project.outcome}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tech Stack & Action Links */}
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono-tech px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900/70 text-[#475569] dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                      <a
                        href={href}
                        onClick={linkClick(() => navigate(project.routePage, project.projectId))}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0B192C] dark:text-cyan-400 hover:text-blue-700 dark:hover:text-cyan-300 transition-colors"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        <span>Read Case Study</span>
                        <LucideIcon name="arrow-right" className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono-tech font-semibold text-slate-500 dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white transition-colors"
                        >
                          <span>Live Site</span>
                          <LucideIcon name="external-link" className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
