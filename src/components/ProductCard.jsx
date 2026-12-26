import React from 'react';
import { Link } from 'react-router-dom';
import { Gift } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductCard({
  image,
  name,
  priceLabel = '₹0*',
  tag = 'Refundable',
  isMoreCard = false,
  onClick,
  href,
}) {
  if (isMoreCard) {
    const isInternal = href && href.startsWith('/');
    const isExternal = href && href.startsWith('http');
    const Wrapper = isInternal ? Link : href ? 'a' : 'div';
    const wrapperProps = isInternal
      ? { to: href }
      : isExternal
        ? { href, target: '_blank', rel: 'noopener noreferrer' }
        : href
          ? { href }
          : {};
    return (
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ duration: 0.2 }}
        className="h-full"
      >
        <Wrapper
          {...wrapperProps}
          onClick={onClick}
          className="group flex h-full min-h-[210px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-violet-300 bg-white/85 p-4 text-center shadow-[0_12px_30px_-14px_rgba(91,33,182,0.3)] backdrop-blur transition-all hover:border-fuchsia-400 hover:bg-white cursor-pointer"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white shadow-lg shadow-fuchsia-500/30 transition-transform duration-200 group-hover:scale-110">
            <Gift className="h-7 w-7" />
          </span>
          <p className="mt-4 font-display text-base font-extrabold leading-snug text-[#22124a]">
            &amp; Many More
            <br />
            Products...
          </p>
          <span className="mt-2 rounded-full bg-violet-100 px-3 py-1 text-[0.7rem] font-semibold text-violet-800">
            Updated Daily
          </span>
        </Wrapper>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-violet-200/80 bg-white p-3 shadow-[0_12px_30px_-14px_rgba(76,29,149,0.28)] transition-shadow hover:shadow-[0_18px_36px_-14px_rgba(124,58,237,0.42)]"
    >
      <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-white p-2">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="mt-3 flex flex-1 flex-col items-center text-center">
        <h3 className="font-display text-sm sm:text-[0.95rem] font-bold leading-snug text-[#1c103b]">
          {name}
        </h3>
        <div className="mt-auto pt-2.5 flex flex-col items-center gap-1">
          <span className="inline-flex items-center justify-center rounded-lg bg-[#fde047] px-3.5 py-0.5 font-display text-base font-extrabold text-[#1e1040] shadow-sm">
            {priceLabel}
          </span>
          {tag && (
            <span className="text-[0.65rem] font-medium text-violet-700/80">
              {tag}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
