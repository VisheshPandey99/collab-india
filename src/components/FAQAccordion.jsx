import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function FAQAccordion({ items, theme = 'auto' }) {
  const [openIndex, setOpenIndex] = useState(0);
  const isLightFixed = theme === 'light';

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className={`overflow-hidden rounded-2xl border transition-colors ${
              isLightFixed
                ? isOpen
                  ? 'border-violet-400 bg-white shadow-md shadow-violet-900/10'
                  : 'border-violet-200/80 bg-white/80 hover:bg-white'
                : isOpen
                  ? 'border-violet-400 bg-white shadow-md shadow-violet-900/10 dark:border-violet-400/50 dark:bg-[#12183a]/95 dark:shadow-lg dark:shadow-violet-950/40'
                  : 'border-violet-200/80 bg-white/85 hover:bg-white hover:border-violet-300 dark:border-white/10 dark:bg-[#0d122e]/75 dark:hover:bg-transparent dark:hover:border-violet-400/40'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
              aria-expanded={isOpen}
            >
              <span
                className={`font-display text-sm sm:text-base font-bold leading-snug ${
                  isLightFixed ? 'text-[#1c103b]' : 'text-slate-900 dark:text-white'
                }`}
              >
                {item.q}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                } ${isLightFixed ? 'text-violet-700' : 'text-violet-600 dark:text-violet-300'}`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <p
                    className={`px-5 pb-4 text-sm leading-relaxed ${
                      isLightFixed ? 'text-[#3c2d63]' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
