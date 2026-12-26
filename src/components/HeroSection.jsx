import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { HeroReveal } from './MotionWrapper';

export default function HeroSection({
  badge,
  badgeIcon: BadgeIcon,
  badgeClassName = 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border border-violet-300/40',
  title,
  description,
  benefits = [],
  benefitsColumns = 1,
  actions,
  media,
  belowContent,
  backgroundClassName = 'bg-task-hero',
  className = '',
}) {
  return (
    <section className={`relative overflow-hidden transition-colors duration-300 ${backgroundClassName} ${className}`}>
      {/* Subtle decorative ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-violet-400/20 dark:bg-violet-500/20 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-0 h-80 w-80 rounded-full bg-fuchsia-400/18 dark:bg-fuchsia-500/18 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-12 sm:pb-12 lg:px-8 lg:pt-14 lg:pb-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="lg:col-span-6 xl:col-span-6 z-10">
            {badge && (
              <HeroReveal delay={0}>
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold tracking-wide shadow-lg backdrop-blur ${badgeClassName}`}
                >
                  {BadgeIcon && <BadgeIcon className="h-4 w-4 shrink-0" />}
                  <span>{badge}</span>
                </span>
              </HeroReveal>
            )}

            <HeroReveal delay={0.07}>
              <h1 className="mt-4 font-display text-[2.25rem] sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.09] tracking-tight text-[#140e2e] dark:text-white transition-colors">
                {title}
              </h1>
            </HeroReveal>

            {description && (
              <HeroReveal delay={0.14}>
                <p className="mt-4 max-w-xl text-sm sm:text-base lg:text-[1.06rem] leading-relaxed text-slate-600 dark:text-slate-200/90 transition-colors">
                  {description}
                </p>
              </HeroReveal>
            )}

            {benefits.length > 0 && (
              <HeroReveal delay={0.2}>
                <ul
                  className={`mt-5 grid gap-y-2.5 gap-x-5 ${
                    benefitsColumns === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2.5 text-sm sm:text-[0.95rem] font-semibold text-slate-800 dark:text-white transition-colors"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22c55e] dark:bg-[#4ade80] text-white dark:text-[#052e16] shadow-sm shadow-emerald-500/40">
                        <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </HeroReveal>
            )}

            {actions && (
              <HeroReveal delay={0.26}>
                <div className="mt-7">{actions}</div>
              </HeroReveal>
            )}
          </div>

          {/* Right Media Column */}
          {media && (
            <HeroReveal delay={0.12} className="lg:col-span-6 xl:col-span-6 relative">
              {media}
            </HeroReveal>
          )}
        </div>

        {belowContent && <div className="relative z-10 mt-8 sm:mt-10">{belowContent}</div>}
      </div>
    </section>
  );
}
