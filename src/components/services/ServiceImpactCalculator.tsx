import React, { useState, useEffect, useMemo } from 'react';
import { pathFor, linkClick } from '../../lib/links';
import type { Page } from '../../data/site';
import { CATEGORY_THEME_STYLES, SERVICE_CATEGORIES } from '../../data/servicesData';
import { SERVICE_CALCULATORS } from '../../data/servicePageUpgrades';
import { Reveal, Magnetic } from '../../motion';
import { LucideIcon } from './ServiceIcons';

interface ServiceImpactCalculatorProps {
  categoryId: string;
  navigate: (page: Page, id?: number) => void;
}

function buildDefaults(categoryId: string): Record<string, number> {
  const cfg = SERVICE_CALCULATORS[categoryId] ?? SERVICE_CALCULATORS['ai-automation'];
  const map: Record<string, number> = {};
  for (const field of cfg.inputs) {
    map[field.id] = field.defaultValue;
  }
  return map;
}

export function ServiceImpactCalculator({
  categoryId,
  navigate,
}: ServiceImpactCalculatorProps) {
  const config = SERVICE_CALCULATORS[categoryId] ?? SERVICE_CALCULATORS['ai-automation'];
  const category = SERVICE_CATEGORIES.find((c) => c.id === config.categoryId) ?? SERVICE_CATEGORIES[1];
  const theme = CATEGORY_THEME_STYLES[config.theme];

  const [values, setValues] = useState<Record<string, number>>(() => buildDefaults(config.categoryId));

  // Reset slider defaults cleanly whenever the active service page changes
  useEffect(() => {
    setValues(buildDefaults(config.categoryId));
  }, [config.categoryId]);

  const result = useMemo(() => {
    const safeValues: Record<string, number> = {};
    for (const input of config.inputs) {
      safeValues[input.id] = values[input.id] ?? input.defaultValue;
    }
    return config.compute(safeValues);
  }, [config, values]);

  const handleSliderChange = (id: string, nextVal: number) => {
    setValues((prev) => ({ ...prev, [id]: nextVal }));
  };

  const formatFieldValue = (val: number, prefix?: string, suffix?: string) => {
    const formatted = Number.isInteger(val) ? val.toLocaleString('en-US') : val.toFixed(1);
    return `${prefix ?? ''}${formatted}${suffix ?? ''}`;
  };

  return (
    <section
      id="impact-calculator"
      className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#070D1B] border-y border-slate-200/80 dark:border-slate-800/90 transition-colors duration-300"
      aria-labelledby="impact-calculator-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <span
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono-tech uppercase tracking-widest font-semibold border mb-3 ${theme.badge}`}
            >
              <LucideIcon name="gauge" className="w-3.5 h-3.5" />
              <span>{config.eyebrow}</span>
            </span>
            <h2
              id="impact-calculator-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {config.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-slate-400 leading-relaxed">
              {config.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Panel: Interactive Sliders */}
          <div className="lg:col-span-7 svc-glass rounded-3xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-200/80 dark:border-slate-800">
                <div>
                  <div className="text-xs font-mono-tech uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                    Adjust Your Numbers
                  </div>
                  <div
                    className="text-sm sm:text-base font-bold text-[#0B192C] dark:text-white mt-0.5"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Live Interactive Estimator
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setValues(buildDefaults(config.categoryId))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono-tech font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200/80 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                >
                  <LucideIcon name="refresh-cw" className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="space-y-6">
                {config.inputs.map((field) => {
                  const val = values[field.id] ?? field.defaultValue;
                  const pct = ((val - field.min) / (field.max - field.min)) * 100;
                  return (
                    <div key={field.id} className="space-y-2">
                      <div className="flex items-baseline justify-between gap-3">
                        <label
                          htmlFor={`calc-${config.categoryId}-${field.id}`}
                          className="text-xs sm:text-sm font-semibold text-[#0B192C] dark:text-slate-100"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {field.label}
                        </label>
                        <span
                          className={`text-sm sm:text-base font-mono-tech font-bold tabular-nums px-2.5 py-0.5 rounded-lg border shrink-0 ${theme.badge}`}
                        >
                          {formatFieldValue(val, field.prefix, field.suffix)}
                        </span>
                      </div>

                      <input
                        id={`calc-${config.categoryId}-${field.id}`}
                        type="range"
                        min={field.min}
                        max={field.max}
                        step={field.step}
                        value={val}
                        onChange={(e) => handleSliderChange(field.id, Number(e.target.value))}
                        style={
                          {
                            '--slider-accent': category.accentHex,
                            '--slider-pct': `${pct.toFixed(1)}%`,
                          } as React.CSSProperties
                        }
                        className="svc-range"
                      />

                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 gap-2">
                        <span className="leading-snug">{field.helper}</span>
                        <span className="font-mono-tech text-[10px] shrink-0 hidden sm:inline">
                          {formatFieldValue(field.min, field.prefix, field.suffix)} –{' '}
                          {formatFieldValue(field.max, field.prefix, field.suffix)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Panel: Dynamic Business Impact Output */}
          <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#0B192C] via-[#102442] to-[#0B192C] dark:from-[#0C172E] dark:via-[#102041] dark:to-[#070E1E] border border-slate-800 dark:border-cyan-500/30 text-white shadow-2xl flex flex-col justify-between relative overflow-hidden">
            <div
              className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-violet-400"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-20 -right-16 w-56 h-56 rounded-full bg-cyan-500/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono-tech uppercase tracking-widest text-cyan-300 font-semibold mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                Live Calculation Output
              </span>

              <div className="text-xs sm:text-sm text-slate-300 mb-1.5">{result.primaryLabel}</div>
              <div
                className="text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {result.primaryValue}
                <span className="text-base sm:text-lg font-normal text-slate-400 ml-1.5">/ mo</span>
              </div>

              {/* Annual Callout Pill */}
              <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/8 border border-white/12">
                <span className="text-[11px] font-mono-tech text-slate-300">{result.secondaryLabel}:</span>
                <span className="text-sm font-mono-tech font-bold text-cyan-300 tabular-nums">
                  {result.secondaryValue}
                </span>
              </div>

              {/* 3 Breakdown Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 mt-6">
                {result.breakdown.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl px-4 py-3 bg-white/[0.05] border border-white/10 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-semibold text-slate-200">{item.label}</div>
                      <div className="text-[10px] font-mono-tech text-slate-400">{item.note}</div>
                    </div>
                    <div
                      className="text-base font-bold font-mono-tech text-cyan-300 tabular-nums shrink-0"
                    >
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-6 pt-5 border-t border-white/10 space-y-4">
              <Magnetic className="w-full flex">
                <a
                  href={pathFor('contact')}
                  onClick={linkClick(() => navigate('contact'))}
                  className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-lg shadow-cyan-500/25 transition-all duration-200 cursor-pointer"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>{config.ctaLabel}</span>
                  <LucideIcon
                    name="arrow-right"
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </a>
              </Magnetic>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                {result.formulaNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
