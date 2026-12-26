import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { TelegramIcon, YouTubeIcon, WhatsAppIcon } from './CTAButton';
import { COMMUNITY_LINKS } from '../data/siteData';

export default function Footer({ variant = 'corporate' }) {
  const isStudent = variant === 'student';

  return (
    <footer className="relative overflow-hidden border-t border-violet-200/80 bg-[#f1eefc] text-slate-600 dark:border-violet-500/20 dark:bg-[#050816] dark:text-slate-300 transition-colors duration-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[640px] -translate-x-1/2 rounded-full bg-violet-400/20 dark:bg-violet-600/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <BrandLogo
              to={isStudent ? '/student-hub' : '/'}
              size="md"
              subtitle={
                isStudent
                  ? 'Student Community Platform'
                  : 'Brand Growth & Reputation Agency'
              }
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {isStudent
                ? 'A student-friendly community connecting learners with simple online tasks, referral campaigns, and refundable product review opportunities.'
                : 'Helping brands strengthen online reputation, improve digital visibility, and execute transparent growth campaigns that deliver lasting impact.'}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={COMMUNITY_LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 ring-1 ring-sky-500/30 hover:bg-sky-500 hover:text-white dark:text-sky-400 dark:ring-sky-400/30 transition"
              >
                <TelegramIcon className="h-4 w-4" />
              </a>
              <a
                href={COMMUNITY_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600 ring-1 ring-rose-500/30 hover:bg-rose-500 hover:text-white dark:text-rose-400 dark:ring-rose-400/30 transition"
              >
                <YouTubeIcon className="h-5 w-5" />
              </a>
              <a
                href={COMMUNITY_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 ring-1 ring-emerald-500/30 hover:bg-emerald-500 hover:text-white dark:text-emerald-400 dark:ring-emerald-400/30 transition"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {isStudent ? 'Community Pages' : 'Navigation'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {!isStudent ? (
                <>
                  <li>
                    <Link to="/#top" className="transition hover:text-emerald-600 dark:hover:text-[#5ef27f]">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/#client-services" className="transition hover:text-violet-700 dark:hover:text-violet-300">
                      Client Services
                    </Link>
                  </li>
                  <li>
                    <Link to="/#our-services" className="transition hover:text-violet-700 dark:hover:text-violet-300">
                      Our Services
                    </Link>
                  </li>
                  <li>
                    <Link to="/#contact" className="transition hover:text-violet-700 dark:hover:text-violet-300">
                      Contact Us
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link to="/student-hub" className="transition hover:text-emerald-600 dark:hover:text-[#5ef27f]">
                      Student Hub
                    </Link>
                  </li>
                  <li>
                    <Link to="/free-products" className="transition hover:text-violet-700 dark:hover:text-[#fde047]">
                      Free Products
                    </Link>
                  </li>
                  <li>
                    <a href="#faqs" className="transition hover:text-slate-950 dark:hover:text-white">
                      FAQs
                    </a>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Standards */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {isStudent ? 'Transparency' : 'Our Standards'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              {!isStudent ? (
                <>
                  <li>Brand-safe &amp; guideline-aware execution</li>
                  <li>Clear campaign briefs &amp; reporting</li>
                  <li>Authentic feedback &amp; reputation focus</li>
                  <li>Placeholder metrics marked until verified</li>
                </>
              ) : (
                <>
                  <li>Free to join — no registration fee</li>
                  <li>Refund terms clearly posted per campaign</li>
                  <li>Honest reviews always encouraged</li>
                  <li>Placeholder stats shown until verified</li>
                </>
              )}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {isStudent ? 'Support & Updates' : 'Get In Touch'}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {isStudent
                ? 'Have a question about an active campaign? Reach out via our official channels.'
                : 'Ready to strengthen your brand presence or launch a growth campaign?'}
            </p>
            <a
              href={`mailto:${COMMUNITY_LINKS.email}`}
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-sky-700 hover:text-sky-800 dark:text-sky-300 dark:hover:text-sky-200 transition"
            >
              <Mail className="h-4 w-4" />
              <span>{COMMUNITY_LINKS.email}</span>
            </a>
            <div className="mt-2">
              <a
                href={COMMUNITY_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 hover:text-emerald-800 dark:text-[#5ef27f] dark:hover:text-emerald-300 transition"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{COMMUNITY_LINKS.whatsappDisplay}</span>
              </a>
            </div>
            {!isStudent && (
              <div className="mt-4">
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-violet-400/50 bg-violet-600 text-white hover:bg-violet-700 dark:border-violet-400/35 dark:bg-violet-500/15 dark:text-violet-100 dark:hover:bg-violet-500/25 px-4 py-2 text-xs font-semibold transition"
                >
                  <span>Let&apos;s Grow Together</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-violet-200/80 dark:border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-600 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Collab India. All rights reserved.</p>
          <p className="max-w-xl sm:text-right leading-relaxed text-slate-500 dark:text-slate-500">
            {isStudent
              ? '*FREE / ₹0* refers to eligible refundable review campaigns where upfront purchase and verification conditions apply. Community statistics shown are placeholder values pending verification.'
              : 'Impact metrics displayed on this site are placeholder values awaiting verified company figures.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
