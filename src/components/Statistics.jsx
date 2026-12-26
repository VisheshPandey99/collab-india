import React from 'react';
import { Users, Zap, Star, ShieldCheck, Building2, Award, CheckCircle2 } from 'lucide-react';
import { FadeInUp } from './MotionWrapper';

const iconMap = {
  users: Users,
  zap: Zap,
  star: Star,
  shield: ShieldCheck,
  building: Building2,
  award: Award,
  checkCircle: CheckCircle2,
};

export default function Statistics({ items, note }) {
  return (
    <FadeInUp>
      <div className="glass-card-purple rounded-2xl sm:rounded-3xl p-2 sm:p-2.5">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y divide-x divide-violet-200/70 dark:divide-white/10 lg:divide-y-0">
          {items.map((stat) => {
            const Icon = iconMap[stat.icon] || Users;
            return (
              <div
                key={stat.id}
                className="flex items-center gap-3 px-3.5 py-3.5 sm:px-5 sm:py-4 transition-colors hover:bg-violet-500/[0.04] dark:hover:bg-white/[0.03] rounded-xl"
              >
                <span
                  className={`flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}
                >
                  <Icon className="h-5 w-5 text-white drop-shadow-sm" strokeWidth={2.3} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[0.7rem] sm:text-xs font-medium leading-tight text-slate-600 dark:text-slate-300">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {note && (
        <p className="mt-2.5 text-center text-[0.72rem] text-slate-500 dark:text-slate-400/90">
          {note}
        </p>
      )}
    </FadeInUp>
  );
}
