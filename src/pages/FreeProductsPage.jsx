import React from 'react';
import {
  Gift,
  ChevronsRight,
  Send,
  Package,
  BadgeCheck,
  Info,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import JoinButtonsBlock from '../components/JoinButtonsBlock';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import CTAButton from '../components/CTAButton';
import BenefitsStrip from '../components/BenefitsStrip';
import FAQAccordion from '../components/FAQAccordion';
import { FadeInUp } from '../components/MotionWrapper';
import {
  COMMUNITY_LINKS,
  FREE_PRODUCT_STEPS,
  FREE_BENEFITS_STRIP,
  FREE_PRODUCT_FAQS,
} from '../data/siteData';

import heroFreeStudent from '../assets/hero-free-student.jpg';
import productBackpack from '../assets/product-backpack.jpg';
import productDermaRoller from '../assets/product-derma-roller.jpg';
import productDumplings from '../assets/product-dumplings.jpg';
import productShampoo from '../assets/product-shampoo.jpg';
import productSerum from '../assets/product-serum.jpg';
import promoCoins from '../assets/promo-coins.jpg';

const SHOWCASE_PRODUCTS = [
  { id: 'backpack', name: 'Backpack', image: productBackpack, priceLabel: '₹0*', tag: 'Refundable*' },
  { id: 'derma', name: 'Micro Needle Derma Roller', image: productDermaRoller, priceLabel: '₹0*', tag: 'Refundable*' },
  { id: 'dumplings', name: 'Food & Snacks', image: productDumplings, priceLabel: '₹0*', tag: 'Refundable*' },
  { id: 'shampoo', name: 'Shampoo & Care', image: productShampoo, priceLabel: '₹0*', tag: 'Refundable*' },
  { id: 'serum', name: 'Face Serum', image: productSerum, priceLabel: '₹0*', tag: 'Refundable*' },
];

function FreeStepIcon({ type }) {
  if (type === 'telegram') {
    return (
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-md">
        <Send className="h-5 w-5 -translate-x-0.5 translate-y-0.5" />
      </span>
    );
  }
  if (type === 'package') {
    return (
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white shadow-md">
        <Package className="h-6 w-6" />
      </span>
    );
  }
  return (
    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-md">
      <BadgeCheck className="h-6 w-6" />
    </span>
  );
}

export default function FreeProductsPage() {
  return (
    <div className="bg-[#efe7ff] text-[#1c103b]">
      {/* SECTION 2: HERO */}
      <HeroSection
        badge="Free Products Community"
        badgeIcon={Gift}
        badgeClassName="bg-gradient-to-r from-[#d946ef] to-[#9333ea] text-white border border-fuchsia-200/50 shadow-fuchsia-700/35"
        backgroundClassName="bg-free-hero"
        title={
          <>
            Get Branded &amp; Useful
            <br />
            Products for{' '}
            <span className="highlight-free">FREE*</span>
          </>
        }
        description="Try real and useful products at ₹0* (Refundable) — purchase via the listed official link, use the product, and share your honest review to receive eligible cashback."
        benefits={[
          'Genuine Review Campaigns',
          'Useful & Branded Products',
          '₹0* Cost (Refundable)',
          'Easy Review Process',
        ]}
        benefitsColumns={2}
        media={
          <div className="relative mx-auto flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[310px] sm:max-w-[350px] lg:max-w-[390px]">
              {/* Soft purple ambient glow giving breathing room around the portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-fuchsia-400/20 dark:bg-fuchsia-500/25 blur-3xl"
              />

              <div className="relative aspect-square w-full overflow-hidden rounded-3xl ring-1 ring-violet-400/50 shadow-2xl shadow-purple-900/20 dark:ring-white/10 dark:shadow-purple-950/50">
                <img
                  src={heroFreeStudent}
                  alt="Happy Indian student holding a blank delivery package"
                  className="h-full w-full object-contain object-center blend-purple-hero"
                />
              </div>
            </div>
          </div>
        }
        /* SECTION 6: Join Buttons matching reference layout */
        belowContent={
          <div className="pt-2">
            <JoinButtonsBlock
              telegramSubtitle="Get Daily Free Product Campaigns First"
              youtubeSubtitle="How to Get Free Products & Give Review"
              whatsappSubtitle="(For Rare Updates)"
              maxWidth="max-w-3xl"
            />
          </div>
        }
      />

      {/* LAVENDER LOWER SECTION */}
      <div className="bg-free-lavender">
        {/* SECTION 7 & 8: PRODUCTS YOU CAN GET */}
        <section className="mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 lg:px-8">
          <FadeInUp>
            <SectionHeading
              theme="light"
              title="Products You Can Get"
              subtitle="Sample categories of useful, everyday & branded products featured in refundable review campaigns."
              bursts
            />
          </FadeInUp>

          <div className="mt-9 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {SHOWCASE_PRODUCTS.map((product, idx) => (
              <FadeInUp key={product.id} delay={idx * 0.05}>
                <ProductCard
                  image={product.image}
                  name={product.name}
                  priceLabel={product.priceLabel}
                  tag={product.tag}
                />
              </FadeInUp>
            ))}
            <FadeInUp delay={0.28}>
              <ProductCard isMoreCard href={COMMUNITY_LINKS.telegram} />
            </FadeInUp>
          </div>

          {/* Transparent Refundable Payment Disclosure Box */}
          <FadeInUp delay={0.1}>
            <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-violet-300/90 bg-white/85 p-5 sm:p-6 shadow-[0_12px_28px_-16px_rgba(91,33,182,0.28)] backdrop-blur">
              <div className="flex flex-col sm:flex-row sm:items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800 ring-1 ring-amber-300">
                  <Info className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-sm sm:text-base font-extrabold text-[#1f1140]">
                    Important: Refundable Payment Conditions (*FREE / ₹0*)
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#3d2d66]">
                    Not every product is completely free upfront. In typical refundable review
                    campaigns, you first order the item using your own payment method through the
                    official marketplace link, receive and use the product, and submit an honest
                    review along with valid order proof. Eligible cashback or refund (full or
                    partial, exactly as stated in each campaign post) is processed only after
                    verification. Always read individual campaign terms before ordering.
                  </p>
                </div>
              </div>
            </div>
          </FadeInUp>
        </section>

        {/* SECTION 9: HOW IT WORKS (Free Products) */}
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <FadeInUp>
            <SectionHeading
              theme="light"
              title="How It Works"
              subtitle="Follow these three simple steps for every refundable campaign."
            />
          </FadeInUp>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-5 md:grid-cols-11 md:gap-2">
            {FREE_PRODUCT_STEPS.map((item, idx) => (
              <React.Fragment key={item.step}>
                <FadeInUp delay={idx * 0.08} className="md:col-span-3">
                  <div className="relative flex h-full flex-col items-center rounded-2xl border border-violet-200 bg-white/95 px-6 py-7 text-center shadow-[0_14px_32px_-16px_rgba(76,29,149,0.28)]">
                    <span className="absolute -left-2.5 -top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#7c3aed] to-[#a855f7] font-display text-sm font-extrabold text-white shadow-md ring-2 ring-[#f3ecff]">
                      {item.step}
                    </span>

                    <div className="mb-4">
                      <FreeStepIcon type={item.icon} />
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-[#1c103b]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#43336e]">
                      {item.description}
                    </p>
                  </div>
                </FadeInUp>

                {idx < FREE_PRODUCT_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:flex md:col-span-1 items-center justify-center text-violet-600/80"
                  >
                    <ChevronsRight className="h-8 w-8" strokeWidth={2.4} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* SECTION 10: PROMOTIONAL BANNER LINKING TO TASK COMMUNITY */}
        <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <FadeInUp>
            <div className="relative overflow-hidden rounded-3xl border border-violet-400/45 bg-gradient-to-r from-[#0e122d] via-[#13183d] to-[#1a1344] p-6 sm:p-8 shadow-[0_22px_50px_-18px_rgba(30,16,64,0.65)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 top-1/2 h-52 w-52 -translate-y-1/2 rounded-full bg-emerald-500/18 blur-3xl"
              />
              <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
                <div className="flex flex-col items-center gap-5 sm:flex-row">
                  <div className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl bg-[#0d1025] shadow-xl ring-1 ring-amber-300/30">
                    <img
                      src={promoCoins}
                      alt="3D golden coin stack representing Task and Earning Community"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-extrabold text-white leading-tight">
                      Want to <span className="text-[#fde047]">Earn Rewards</span> by Doing Tasks?
                    </h2>
                    <p className="mt-2 max-w-md text-sm sm:text-[0.95rem] leading-relaxed text-slate-200/90">
                      Explore our Task &amp; Earning Community where students complete simple
                      online tasks and refer friends for eligible rewards.
                    </p>
                  </div>
                </div>

                <div className="shrink-0">
                  <CTAButton
                    variant="green"
                    href="/student-hub"
                    title="Explore Task Community"
                    size="md"
                    className="whitespace-nowrap px-6 py-3.5"
                  />
                </div>
              </div>
            </div>
          </FadeInUp>
        </section>

        {/* SECTION 11: BENEFITS STRIP */}
        <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <FadeInUp>
            <BenefitsStrip items={FREE_BENEFITS_STRIP} theme="light" />
          </FadeInUp>
        </section>

        {/* FAQS */}
        <section id="faqs" className="mx-auto max-w-5xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 scroll-mt-20">
          <FadeInUp>
            <SectionHeading
              theme="light"
              badge="Campaign Terms & FAQs"
              title="Free Products FAQs"
              subtitle="Everything you should know before joining a refundable review campaign."
            />
          </FadeInUp>
          <div className="mt-8">
            <FAQAccordion items={FREE_PRODUCT_FAQS} theme="light" />
          </div>
        </section>
      </div>
    </div>
  );
}
