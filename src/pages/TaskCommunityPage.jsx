import React from 'react';
import {
  Briefcase,
  ChevronsRight,
  Coins,
  Send,
  Play,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import JoinButtonsBlock from '../components/JoinButtonsBlock';
import Statistics from '../components/Statistics';
import SectionHeading from '../components/SectionHeading';
import CTAButton from '../components/CTAButton';
import BenefitsStrip from '../components/BenefitsStrip';
import FAQAccordion from '../components/FAQAccordion';
import { FadeInUp } from '../components/MotionWrapper';
import {
  TASK_STATS,
  TASK_STEPS,
  TASK_BENEFITS_STRIP,
  HOME_FAQS,
} from '../data/siteData';

import heroTaskStudent from '../assets/hero-task-student.jpg';
import promoGiftbox from '../assets/promo-giftbox.jpg';

function StepIcon({ type }) {
  if (type === 'youtube') {
    return (
      <span className="flex h-12 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-[#e11d48] to-[#9f1239] text-white shadow-lg shadow-rose-600/35 ring-1 ring-rose-300/35">
        <Play className="h-6 w-6 fill-white" />
      </span>
    );
  }
  if (type === 'telegram') {
    return (
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-lg shadow-sky-500/35 ring-1 ring-sky-200/40">
        <Send className="h-6 w-6 -translate-x-0.5 translate-y-0.5" />
      </span>
    );
  }
  return (
    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 via-yellow-400 to-orange-500 text-[#2b1502] shadow-lg shadow-amber-500/35 ring-1 ring-yellow-200/60">
      <Coins className="h-6 w-6" strokeWidth={2.3} />
    </span>
  );
}

export default function TaskCommunityPage() {
  return (
    <div className="bg-[#f6f7ff] text-slate-900 dark:bg-[#060919] dark:text-white transition-colors duration-300">
      {/* SECTION 2: HERO */}
      <HeroSection
        badge="Task & Earning Community"
        badgeIcon={Briefcase}
        badgeClassName="bg-gradient-to-r from-[#8b5cf6] via-[#a855f7] to-[#7c3aed] text-white border border-violet-200/45 shadow-violet-600/35"
        backgroundClassName="bg-task-hero"
        title={
          <>
            Do Simple Tasks,
            <br />
            Refer Friends &amp;
            <br />
            <span className="text-[#16a34a] dark:text-[#5ef27f] dark:drop-shadow-[0_0_24px_rgba(94,242,127,0.28)]">
              Earn Rewards
            </span>
          </>
        }
        description="A genuine student community where you can complete simple online tasks, refer friends, and earn eligible rewards — without any joining investment."
        benefits={[
          'Simple & Genuine Tasks',
          'Refer & Earn Extra Rewards',
          'Flexible & Student Friendly',
          'Guidance & Support',
        ]}
        media={
          <div className="relative mx-auto max-w-[460px] lg:max-w-[500px]">
            {/* Ambient glow behind student */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-violet-600/35 via-indigo-500/20 to-fuchsia-500/25 blur-3xl"
            />

            {/* Student editorial photo (clean blank laptop lid, built-in reward badges) */}
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl ring-1 ring-violet-300/60 shadow-2xl shadow-violet-900/20 dark:ring-0 dark:shadow-none">
              <img
                src={heroTaskStudent}
                alt="Smiling Indian student with blank laptop and headphones giving a thumbs up alongside task reward and referral bonus badges"
                className="h-full w-full object-cover object-center blend-dark-hero"
              />
            </div>

            <p className="mt-2 text-right text-[0.68rem] text-slate-500 dark:text-slate-400/80 pr-2">
              *Illustrative example rewards; actual payouts depend on active campaign terms.
            </p>
          </div>
        }
        /* SECTION 3: JOIN BUTTONS placed cleanly under hero split */
        belowContent={
          <div className="pt-2">
            <JoinButtonsBlock
              telegramSubtitle="Get Daily Tasks, Campaigns & Updates"
              youtubeSubtitle="Step-by-Step: How to Do Tasks & Earn"
              whatsappSubtitle="(For Rare Updates)"
              maxWidth="max-w-3xl"
            />
          </div>
        }
      />

      {/* SECTION 4: STATISTICS */}
      <section className="relative bg-gradient-to-b from-[#f4f1ff] to-[#faf9ff] dark:from-[#090d22] dark:to-[#0a0e26] py-8 sm:py-10 transition-colors duration-300">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Statistics
            items={TASK_STATS}
            note="*Placeholder statistics shown until verified community metrics are provided."
          />
        </div>
      </section>

      {/* SECTION 5: HOW IT WORKS */}
      <section className="relative bg-[#faf9ff] dark:bg-[#090d22] py-12 sm:py-16 transition-colors duration-300">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/15 dark:bg-violet-600/15 blur-[120px]"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeading
              theme="auto"
              title="How It"
              highlight="Works?"
              subtitle="Get started in 3 simple steps."
              bursts
            />
          </FadeInUp>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-11 md:gap-2">
            {TASK_STEPS.map((item, idx) => (
              <React.Fragment key={item.step}>
                <FadeInUp delay={idx * 0.08} className="md:col-span-3">
                  <div className="glass-card-purple relative flex h-full flex-col items-center rounded-2xl px-6 py-7 text-center transition-transform duration-200 hover:-translate-y-1">
                    {/* Numbered circular pill matching reference */}
                    <span className="absolute -left-2.5 -top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#a855f7] to-[#6d28d9] font-display text-sm font-extrabold text-white shadow-lg shadow-violet-600/35 ring-2 ring-[#faf9ff] dark:ring-[#090d22]">
                      {item.step}
                    </span>

                    <div className="mb-4">
                      <StepIcon type={item.icon} />
                    </div>

                    <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </FadeInUp>

                {idx < TASK_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:flex md:col-span-1 items-center justify-center text-violet-500/80 dark:text-fuchsia-400/90"
                  >
                    <ChevronsRight className="h-8 w-8" strokeWidth={2.4} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: FREE PRODUCTS PROMOTION BANNER */}
      <section className="relative bg-[#faf9ff] dark:bg-[#090d22] py-6 sm:py-10 transition-colors duration-300">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <div className="relative overflow-hidden rounded-3xl border border-fuchsia-400/45 bg-gradient-to-r from-[#0e1130] via-[#1c1146] to-[#23104c] p-6 sm:p-8 shadow-[0_18px_50px_-18px_rgba(192,38,211,0.48)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-fuchsia-500/20 blur-3xl"
              />

              <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
                <div className="flex flex-col items-center gap-5 sm:flex-row">
                  <div className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl bg-[#0d1025] shadow-xl ring-1 ring-fuchsia-300/30">
                    <img
                      src={promoGiftbox}
                      alt="3D glowing gift box representing refundable product campaigns"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-extrabold text-white leading-tight">
                      Also Interested in{' '}
                      <span className="text-[#fde047]">Free Products?</span>
                    </h2>
                    <p className="mt-2 max-w-md text-sm sm:text-[0.95rem] leading-relaxed text-slate-200/90">
                      Try branded &amp; useful products at{' '}
                      <strong className="text-[#fde047]">₹0* (Refundable)</strong> — order via the
                      listed link, use the product, and share your honest review.
                    </p>
                  </div>
                </div>

                <div className="shrink-0">
                  <CTAButton
                    variant="purple"
                    href="/free-products"
                    title="Explore Free Products"
                    size="md"
                    className="whitespace-nowrap px-6 py-3.5"
                  />
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* SECTION 7: BENEFITS STRIP */}
      <section className="relative bg-[#faf9ff] dark:bg-[#090d22] py-8 sm:py-10 transition-colors duration-300">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <BenefitsStrip items={TASK_BENEFITS_STRIP} theme="auto" />
          </FadeInUp>
        </div>
      </section>

      {/* FAQS ANCHOR SECTION (for navbar FAQs link) */}
      <section id="faqs" className="relative bg-gradient-to-b from-[#faf9ff] to-[#f1eefc] dark:from-[#090d22] dark:to-[#060919] py-14 sm:py-18 scroll-mt-20 border-t border-violet-200/70 dark:border-white/[0.06] transition-colors duration-300">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeading
              theme="auto"
              badge="Got Questions?"
              title="Frequently Asked"
              highlight="Questions"
              subtitle="Clear, straightforward answers about joining tasks, referrals, and refundable campaigns."
            />
          </FadeInUp>
          <div className="mt-8">
            <FAQAccordion items={HOME_FAQS} theme="auto" />
          </div>
        </div>
      </section>
    </div>
  );
}
