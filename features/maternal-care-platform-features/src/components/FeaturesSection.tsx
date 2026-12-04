import { useEffect, useState } from 'react';
import { Contrast, Moon, Sun } from 'lucide-react';
import { FEATURE_PILLARS, type FeatureCategoryId } from '../data/features';

const TOTAL_FEATURES = FEATURE_PILLARS.reduce(
  (sum, pillar) => sum + pillar.items.length,
  0
);

export function FeaturesSection() {
  const [activeCategory, setActiveCategory] = useState<FeatureCategoryId>('all');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [highContrast, setHighContrast] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const visiblePillars =
    activeCategory === 'all'
      ? FEATURE_PILLARS
      : FEATURE_PILLARS.filter((pillar) => pillar.id === activeCategory);

  const isFiltered = activeCategory !== 'all';

  const cardSurfaceClasses = highContrast
    ? isDark
      ? 'bg-slate-950 border-slate-300 text-white'
      : 'bg-white border-slate-900 text-slate-950'
    : 'bg-white dark:bg-[#121820] border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100';

  const mutedTextClasses = highContrast
    ? isDark
      ? 'text-slate-200'
      : 'text-slate-800'
    : 'text-slate-600 dark:text-slate-300';

  const dividerClasses = highContrast
    ? isDark
      ? 'divide-slate-700 border-slate-700'
      : 'divide-slate-300 border-slate-300'
    : 'divide-slate-100 dark:divide-slate-800/80 border-slate-200 dark:border-slate-800';

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className={`min-h-screen w-full transition-colors duration-200 ${
        highContrast
          ? isDark
            ? 'bg-black text-white'
            : 'bg-white text-slate-950'
          : 'bg-[#F8FAFC] dark:bg-[#0B0F14] text-slate-900 dark:text-slate-100'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Section Header */}
        <header className="flex flex-col gap-6 border-b border-slate-200 pb-8 dark:border-slate-800 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p
              className={`text-sm font-medium tracking-wide ${
                highContrast
                  ? 'text-teal-700 dark:text-teal-300'
                  : 'text-teal-700 dark:text-teal-400'
              }`}
            >
              Platform Capabilities · 6 Pillars · {TOTAL_FEATURES} Features
            </p>
            <h1
              id="features-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
            >
              Every tool for pregnancy, mental wellbeing, and family readiness
            </h1>
            <p className={`mt-3 text-base leading-relaxed max-w-[65ch] ${mutedTextClasses}`}>
              Organized across clinical tracking, emotional care, workplace planning, local
              community, specialist guidance, and privacy-first accessibility.
            </p>
          </div>

          {/* Display & Accessibility Controls */}
          <div
            className="flex flex-wrap items-center gap-2 shrink-0"
            role="group"
            aria-label="Display and accessibility preferences"
          >
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-pressed={isDark}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:focus-visible:outline-teal-400 ${
                highContrast
                  ? isDark
                    ? 'border-slate-300 bg-slate-900 text-white hover:bg-slate-800'
                    : 'border-slate-900 bg-slate-100 text-slate-950 hover:bg-slate-200'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#121820] text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/70'
              }`}
            >
              {isDark ? (
                <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
            </button>

            <button
              type="button"
              onClick={() => setHighContrast((prev) => !prev)}
              aria-pressed={highContrast}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:focus-visible:outline-teal-400 ${
                highContrast
                  ? 'border-teal-700 bg-teal-700 text-white hover:bg-teal-800 dark:border-teal-400 dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#121820] text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/70'
              }`}
            >
              <Contrast className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>High contrast</span>
            </button>
          </div>
        </header>

        {/* Category Filter Tabs */}
        <nav
          aria-label="Filter features by category"
          className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-2"
        >
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            aria-pressed={activeCategory === 'all'}
            className={`min-h-[40px] rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:focus-visible:outline-teal-400 ${
              activeCategory === 'all'
                ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                : `border border-transparent hover:border-slate-200 dark:hover:border-slate-700 ${mutedTextClasses} hover:text-slate-900 dark:hover:text-white`
            }`}
          >
            All pillars ({TOTAL_FEATURES})
          </button>

          {FEATURE_PILLARS.map((pillar) => {
            const selected = activeCategory === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveCategory(pillar.id)}
                aria-pressed={selected}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:focus-visible:outline-teal-400 ${
                  selected
                    ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                    : `border border-transparent hover:border-slate-200 dark:hover:border-slate-700 ${mutedTextClasses} hover:text-slate-900 dark:hover:text-white`
                }`}
              >
                {pillar.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Asymmetric Feature Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {visiblePillars.map((pillar) => {
            const Icon = pillar.icon;
            const isFoundationBand = pillar.id === 'technical-ux' && !isFiltered;
            const isMarqueeHealth = pillar.id === 'health-physical' && !isFiltered;
            const spanClass = isFiltered ? 'lg:col-span-12' : pillar.gridSpan;

            return (
              <article
                key={pillar.id}
                aria-labelledby={`pillar-title-${pillar.id}`}
                className={`rounded-2xl border p-6 sm:p-8 transition-colors duration-150 ${cardSurfaceClasses} ${spanClass}`}
              >
                <div className="flex flex-col gap-6 h-full">
                  {/* Pillar Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div
                        className={`flex items-center gap-2 text-xs font-medium tabular-nums ${mutedTextClasses}`}
                      >
                        <span>{pillar.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{pillar.items.length} features</span>
                      </div>
                      <h2
                        id={`pillar-title-${pillar.id}`}
                        className="mt-1.5 font-display text-xl font-medium tracking-tight sm:text-2xl"
                      >
                        {pillar.title}
                      </h2>
                      <p className={`mt-2 text-sm leading-relaxed max-w-[58ch] ${mutedTextClasses}`}>
                        {pillar.summary}
                      </p>
                    </div>

                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        highContrast
                          ? 'border-teal-700 text-teal-800 dark:border-teal-300 dark:text-teal-300'
                          : 'border-slate-200 bg-slate-50 text-teal-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-teal-400'
                      }`}
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                  </div>

                  {/* Feature List */}
                  {isFoundationBand ? (
                    <ul
                      className={`grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-2 lg:grid-cols-4 ${dividerClasses}`}
                    >
                      {pillar.items.map((item, idx) => (
                        <li
                          key={item}
                          className="flex flex-col justify-between gap-2 rounded-xl p-1"
                        >
                          <span
                            className={`text-xs font-semibold tabular-nums ${
                              highContrast
                                ? 'text-teal-700 dark:text-teal-300'
                                : 'text-teal-700 dark:text-teal-400'
                            }`}
                          >
                            {pillar.index}.{idx + 1}
                          </span>
                          <span className="text-sm sm:text-[15px] font-medium leading-snug">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : isMarqueeHealth || isFiltered ? (
                    <ul
                      className={`grid grid-cols-1 gap-x-8 gap-y-3 border-t pt-6 sm:grid-cols-2 ${dividerClasses}`}
                    >
                      {pillar.items.map((item, idx) => (
                        <li
                          key={item}
                          className={`flex items-baseline gap-3 py-2 border-b last:border-b-0 sm:last:border-b ${dividerClasses}`}
                        >
                          <span
                            className={`text-xs font-semibold tabular-nums shrink-0 ${
                              highContrast
                                ? 'text-teal-700 dark:text-teal-300'
                                : 'text-teal-700 dark:text-teal-400'
                            }`}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[15px] font-medium leading-snug">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className={`divide-y border-t pt-2 mt-auto ${dividerClasses}`}>
                      {pillar.items.map((item, idx) => (
                        <li key={item} className="flex items-baseline gap-3 py-3.5 first:pt-4 last:pb-0">
                          <span
                            className={`text-xs font-semibold tabular-nums shrink-0 ${
                              highContrast
                                ? 'text-teal-700 dark:text-teal-300'
                                : 'text-teal-700 dark:text-teal-400'
                            }`}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[15px] font-medium leading-snug">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
