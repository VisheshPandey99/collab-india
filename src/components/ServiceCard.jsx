import React from 'react';
import {
  ShieldCheck,
  Star,
  Megaphone,
  Sparkles,
  TrendingUp,
  Users,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';

const iconLookup = {
  shieldCheck: ShieldCheck,
  star: Star,
  megaphone: Megaphone,
  sparkles: Sparkles,
  trendingUp: TrendingUp,
  users: Users,
};

export default function ServiceCard({ service, onLearnMore }) {
  const Icon = iconLookup[service.icon] || Sparkles;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group glass-card-dark flex h-full flex-col rounded-2xl p-6 transition-all hover:border-violet-400/60 hover:shadow-[0_18px_40px_-14px_rgba(124,58,237,0.28)] dark:hover:shadow-[0_18px_40px_-14px_rgba(124,58,237,0.38)]"
    >
      <div className="flex items-center justify-between gap-3">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${service.color} shadow-lg ring-1 ring-white/25`}
        >
          <Icon className="h-6 w-6 text-white" strokeWidth={2.2} />
        </div>
        {(service.step || service.tag) && (
          <div className="flex items-center gap-2">
            {service.tag && (
              <span className="rounded-full bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-200 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider">
                {service.tag}
              </span>
            )}
            {service.step && (
              <span className="font-display text-lg font-extrabold text-violet-900/20 dark:text-white/20">
                {service.step}
              </span>
            )}
          </div>
        )}
      </div>

      <h3 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
        {service.title}
      </h3>

      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {service.shortDescription}
      </p>

      <div className="mt-6 pt-4 border-t border-violet-200/70 dark:border-white/10">
        <button
          type="button"
          onClick={() => onLearnMore(service)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 group-hover:text-emerald-600 dark:text-[#5ef27f] dark:group-hover:text-emerald-300 transition-colors cursor-pointer"
        >
          <span>Learn More</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </motion.article>
  );
}
