import React from 'react';
import { Link } from 'react-router-dom';
import collabIndiaLogo from '../assets/collab-india-logo.png';

export default function BrandLogo({
  to = '/',
  size = 'md',
  subtitle = 'Brand Growth & Reputation Agency',
  className = '',
}) {
  const iconSize = size === 'sm' ? 'h-9 w-9 p-1' : size === 'lg' ? 'h-12 w-12 p-1.5' : 'h-10 w-10 p-1';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-[1.35rem]';

  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-2.5 focus:outline-none ${className}`}
      aria-label="Collab India Home"
    >
      {/* Official Collab India 3-wave blue C emblem on crisp badge for high contrast in dark & light themes */}
      <span
        className={`relative flex shrink-0 items-center justify-center rounded-xl bg-white shadow-md shadow-sky-900/20 ring-1 ring-sky-200/80 dark:shadow-sky-500/20 dark:ring-white/30 transition-transform duration-200 group-hover:scale-105 ${iconSize}`}
      >
        <img
          src={collabIndiaLogo}
          alt="Collab India logo"
          className="h-full w-full object-contain"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span className={`font-display font-extrabold tracking-tight ${textSize}`}>
          <span className="text-[#161030] dark:text-white transition-colors">Collab </span>
          <span className="text-[#16a34a] dark:text-[#5ef27f] transition-colors">India</span>
        </span>
        {subtitle && (
          <span className="mt-1 text-[0.68rem] font-medium tracking-wide text-slate-600 dark:text-slate-200/80 transition-colors">
            {subtitle}
          </span>
        )}
      </span>
    </Link>
  );
}
