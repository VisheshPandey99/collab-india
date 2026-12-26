import React from 'react';

export default function SectionHeading({
  badge,
  title,
  highlight,
  subtitle,
  theme = 'auto', // 'auto' (follows light/dark toggle) | 'light' (always light lavender) | 'dark' (always dark)
  align = 'center',
  bursts = false,
  className = '',
}) {
  const badgeClasses =
    theme === 'light'
      ? 'bg-violet-200/80 text-violet-900 border border-violet-300'
      : theme === 'dark'
        ? 'bg-violet-500/18 text-violet-200 border border-violet-400/35'
        : 'bg-violet-100 text-violet-800 border border-violet-300/80 dark:bg-violet-500/18 dark:text-violet-200 dark:border-violet-400/35';

  const headingClasses =
    theme === 'light'
      ? 'text-[#1b1138]'
      : theme === 'dark'
        ? 'text-white'
        : 'text-[#140e2e] dark:text-white';

  const highlightClasses =
    theme === 'light'
      ? 'text-violet-700'
      : theme === 'dark'
        ? 'text-[#5ef27f]'
        : 'text-emerald-600 dark:text-[#5ef27f]';

  const subtitleClasses =
    theme === 'light'
      ? 'text-[#3c2d63]'
      : theme === 'dark'
        ? 'text-slate-300'
        : 'text-slate-600 dark:text-slate-300';

  const burstA =
    theme === 'light'
      ? 'bg-violet-700'
      : theme === 'dark'
        ? 'bg-[#5ef27f]'
        : 'bg-emerald-500 dark:bg-[#5ef27f]';

  const burstB =
    theme === 'light'
      ? 'bg-fuchsia-500'
      : theme === 'dark'
        ? 'bg-sky-400'
        : 'bg-violet-500 dark:bg-sky-400';

  return (
    <div
      className={`${align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'} ${className}`}
    >
      {badge && (
        <span
          className={`mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide ${badgeClasses}`}
        >
          {badge}
        </span>
      )}

      <div className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
        {bursts && (
          <span aria-hidden="true" className="hidden sm:flex flex-col gap-1.5 -rotate-12">
            <span className={`block h-1 w-4 rounded-full ${burstA}`} />
            <span className={`block h-1 w-3 rounded-full ml-1 ${burstB}`} />
          </span>
        )}

        <h2
          className={`font-display text-2xl sm:text-3xl md:text-[2.3rem] font-extrabold tracking-tight leading-[1.15] transition-colors ${headingClasses}`}
        >
          {title}{' '}
          {highlight && <span className={highlightClasses}>{highlight}</span>}
        </h2>

        {bursts && (
          <span aria-hidden="true" className="hidden sm:flex flex-col gap-1.5 rotate-12">
            <span className={`block h-1 w-4 rounded-full ${burstB}`} />
            <span className={`block h-1 w-3 rounded-full ${burstA}`} />
          </span>
        )}
      </div>

      {subtitle && (
        <p className={`mt-2.5 text-sm sm:text-base leading-relaxed transition-colors ${subtitleClasses}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
