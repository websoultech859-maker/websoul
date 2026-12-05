import React, { useState, useEffect } from 'react';
import { pathFor, linkClick } from '../../lib/links';
import type { Page } from '../../data/site';
import {
  DIGITAL_WORKFORCE_AGENTS,
  WORKFLOW_SCENARIOS,
} from '../../data/servicesData';
import { Reveal, prefersReducedMotion } from '../../motion';
import { LucideIcon } from './ServiceIcons';

interface DigitalWorkforceShowcaseProps {
  navigate: (page: Page, id?: number) => void;
}

export function DigitalWorkforceShowcase({ navigate }: DigitalWorkforceShowcaseProps) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const currentScenario = WORKFLOW_SCENARIOS[scenarioIndex];
  const currentStageData = currentScenario.stages[activeStage];

  useEffect(() => {
    if (!autoPlay || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % currentScenario.stages.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [autoPlay, scenarioIndex, currentScenario.stages.length]);

  const handleSelectScenario = (index: number) => {
    setScenarioIndex(index);
    setActiveStage(0);
  };

  return (
    <section
      id="digital-workforce"
      className="svc-workforce-band py-16 sm:py-20 lg:py-24 border-y border-slate-200/80 dark:border-slate-800/90 transition-colors duration-300 relative overflow-hidden"
      aria-labelledby="digital-workforce-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        {/* Section Intro */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono-tech uppercase tracking-widest font-semibold bg-cyan-500/10 text-cyan-800 dark:text-cyan-300 border border-cyan-500/25 mb-3">
              <LucideIcon name="brain-circuit" className="w-3.5 h-3.5" />
              <span>AI Automation Showcase</span>
            </span>
            <h2
              id="digital-workforce-heading"
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-bold text-[#0B192C] dark:text-white tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Meet Your New Digital Workforce
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#475569] dark:text-slate-300/90 leading-relaxed">
              Deploy purpose-built AI agents that answer enquiries, book schedules, clean inbound
              leads, and orchestrate internal workflows — engineered with clear rules and human
              handoffs.
            </p>
          </div>
        </Reveal>

        {/* 8 Visually Distinct Digital Workforce Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-14 sm:mb-16">
          {DIGITAL_WORKFORCE_AGENTS.map((agent, idx) => (
            <Reveal key={agent.id} delay={idx * 45}>
              <article
                style={
                  {
                    '--card-accent': agent.accentHex,
                    '--card-accent-2': '#38bdf8',
                  } as React.CSSProperties
                }
                className="svc-card p-5 flex flex-col justify-between h-full group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${agent.iconBgClass} ${agent.accentClass}`}
                    >
                      <LucideIcon name={agent.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80">
                      {agent.roleTag}
                    </span>
                  </div>

                  <h3
                    className="text-base sm:text-lg font-bold text-[#0B192C] dark:text-white mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {agent.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300/90 leading-relaxed mb-4">
                    {agent.summary}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800/90 space-y-2">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                    <span className="font-semibold text-[#0B192C] dark:text-slate-200">Solves: </span>
                    {agent.solves}
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400 truncate">
                      {agent.channel}
                    </span>
                    {agent.caseStudyRoute ? (
                      <a
                        href={pathFor(agent.caseStudyRoute)}
                        onClick={linkClick(() => navigate(agent.caseStudyRoute!))}
                        className={`text-[11px] font-semibold shrink-0 inline-flex items-center gap-1 hover:underline ${agent.accentClass}`}
                      >
                        <span>Case study</span>
                        <LucideIcon name="arrow-right" className="w-3 h-3" />
                      </a>
                    ) : (
                      <a
                        href={pathFor('contact')}
                        onClick={linkClick(() => navigate('contact'))}
                        className={`text-[11px] font-semibold shrink-0 inline-flex items-center gap-1 hover:underline ${agent.accentClass}`}
                      >
                        <span>Scope this</span>
                        <LucideIcon name="arrow-right" className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Interactive Workflow Visualization (Clearly Labeled Interactive Preview) */}
        <Reveal>
          <div className="svc-glass rounded-3xl p-5 sm:p-7 lg:p-9 relative overflow-hidden">
            <div
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500"
              aria-hidden="true"
            />

            {/* Header & Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 sm:mb-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech uppercase tracking-wider font-semibold bg-amber-500/12 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                    Interactive Preview · Simulated Flow
                  </span>
                  <span className="text-xs font-mono-tech text-slate-500 dark:text-slate-400">
                    Click any stage to inspect
                  </span>
                </div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-[#0B192C] dark:text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  How an Automated Pipeline Runs End to End
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 mt-1">
                  {currentScenario.tagline}
                </p>
              </div>

              {/* Scenario switcher + Play/Pause */}
              <div className="flex flex-wrap items-center gap-2">
                {WORKFLOW_SCENARIOS.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => handleSelectScenario(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                      scenarioIndex === idx
                        ? 'bg-[#0B192C] text-white border-[#0B192C] dark:bg-cyan-500 dark:text-slate-950 dark:border-cyan-400'
                        : 'bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-500'
                    }`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {sc.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setAutoPlay((p) => !p)}
                  aria-label={autoPlay ? 'Pause workflow preview' : 'Play workflow preview'}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono-tech font-medium bg-slate-100 dark:bg-slate-800 text-[#0B192C] dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200/80 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <LucideIcon name={autoPlay ? 'pause' : 'play'} className="w-3.5 h-3.5" />
                  <span>{autoPlay ? 'Pause' : 'Play'}</span>
                </button>
              </div>
            </div>

            {/* 5-Step Animated Pipeline Track */}
            <div className="relative mb-6 sm:mb-8">
              {/* Desktop horizontal connector track */}
              <div
                className="hidden lg:block absolute top-10 left-[8%] right-[8%] h-0.5 bg-slate-200 dark:bg-slate-800 overflow-hidden rounded-full pointer-events-none"
                aria-hidden="true"
              >
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 transition-all duration-500"
                  style={{ width: `${(activeStage / (currentScenario.stages.length - 1)) * 100}%` }}
                />
                {autoPlay && (
                  <div className="svc-flow-beam absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-300/90 to-transparent" />
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 relative z-10">
                {currentScenario.stages.map((stage, idx) => {
                  const isCurrent = idx === activeStage;
                  const isCompleted = idx < activeStage;
                  return (
                    <button
                      key={stage.key}
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        setActiveStage(idx);
                      }}
                      aria-pressed={isCurrent}
                      className={`text-left rounded-2xl p-4 border transition-all duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                        isCurrent
                          ? 'bg-white dark:bg-slate-900 border-cyan-500/80 dark:border-cyan-400 shadow-lg shadow-cyan-500/12 dark:shadow-cyan-400/15 -translate-y-0.5'
                          : isCompleted
                            ? 'bg-white/85 dark:bg-slate-900/70 border-blue-200 dark:border-blue-500/35'
                            : 'bg-slate-50/80 dark:bg-slate-900/45 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
                            isCurrent
                              ? 'bg-cyan-500 text-white dark:bg-cyan-400 dark:text-slate-950 border-cyan-500 dark:border-cyan-300'
                              : isCompleted
                                ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30'
                                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <LucideIcon name={stage.icon} className="w-5 h-5" />
                        </div>
                        <span
                          className={`text-[10px] font-mono-tech font-bold px-2 py-0.5 rounded-full ${
                            isCurrent
                              ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>

                      <div
                        className={`text-sm font-bold leading-snug ${
                          isCurrent
                            ? 'text-[#0B192C] dark:text-white'
                            : 'text-[#334155] dark:text-slate-300'
                        }`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {stage.shortTitle}
                      </div>
                      <div className="mt-1 text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">
                        {isCurrent ? 'Active stage' : isCompleted ? 'Completed' : 'Queued'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Stage Inspector Panel */}
            <div className="rounded-2xl p-4 sm:p-5 bg-[#0B192C] dark:bg-[#060B16] text-slate-100 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-mono-tech text-cyan-400">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>{currentStageData.label}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {currentStageData.detail}
                </p>
                <div className="pt-1 font-mono-tech text-[11px] text-cyan-300/90 bg-white/5 border border-white/10 rounded-lg px-3 py-2 overflow-x-auto">
                  {currentStageData.payloadPreview}
                </div>
              </div>

              <div className="shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <a
                  href={pathFor('contact')}
                  onClick={linkClick(() => navigate('contact'))}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors cursor-pointer"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>Automate Your Business</span>
                  <LucideIcon name="arrow-right" className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
