import React from 'react';
import { IndianRupee, Gift, Package, Headphones, ShieldCheck, Users, Zap } from 'lucide-react';

const iconMap = {
  indianRupee: IndianRupee,
  gift: Gift,
  package: Package,
  headphones: Headphones,
  shieldCheck: ShieldCheck,
  users: Users,
  zap: Zap,
};

export default function BenefitsStrip({ items, theme = 'auto' }) {
  const isLightFixed = theme === 'light';

  return (
    <div
      className={`rounded-2xl p-2 sm:p-2.5 ${
        isLightFixed
          ? 'bg-white/90 border border-violet-200 shadow-[0_10px_28px_-14px_rgba(76,29,149,0.28)]'
          : 'glass-card-dark'
      }`}
    >
      <div
        className={`grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x ${
          isLightFixed ? 'divide-violet-200/80' : 'divide-violet-200/70 dark:divide-white/10'
        }`}
      >
        {items.map((item) => {
          const Icon = iconMap[item.icon] || ShieldCheck;
          return (
            <div
              key={item.label}
              className="flex items-center justify-center sm:justify-start gap-3 px-3.5 py-3 sm:px-5"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  isLightFixed
                    ? 'bg-violet-100 text-violet-800'
                    : 'bg-violet-100 text-violet-700 dark:bg-gradient-to-br dark:from-violet-500/30 dark:to-emerald-500/20 dark:text-[#5ef27f] ring-1 ring-violet-300/60 dark:ring-white/10'
                }`}
              >
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.2} />
              </span>
              <div className="min-w-0">
                <p
                  className={`font-display text-xs sm:text-sm font-bold leading-tight ${
                    isLightFixed ? 'text-[#1c103b]' : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {item.label}
                </p>
                {item.sub && (
                  <p
                    className={`mt-0.5 text-[0.68rem] sm:text-xs truncate ${
                      isLightFixed ? 'text-violet-800/75' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {item.sub}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
