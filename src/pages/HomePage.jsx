import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  Mail,
  Phone,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserRound,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Statistics from '../components/Statistics';
import ServiceCard from '../components/ServiceCard';
import { TelegramIcon, YouTubeIcon, WhatsAppIcon } from '../components/CTAButton';
import { FadeInUp, HeroReveal } from '../components/MotionWrapper';
import collabIndiaLogo from '../assets/collab-india-logo.png';
import heroBrandGrowth from '../assets/hero-brand-growth.jpg';
import {
  ALL_CLIENTS_LIST,
  CASE_STUDIES,
  CLIENT_CATEGORIES,
  COMMUNITY_LINKS,
  FEATURED_CLIENTS,
  FOUNDER_INFO,
  IMPACT_HIGHLIGHTS,
  IMPACT_STATS,
  JOURNEY_TIMELINE,
  SERVICES_LIST,
} from '../data/siteData';

const processIconMap = {
  search: Search,
  compass: Compass,
  shieldCheck: ShieldCheck,
  eye: Eye,
  rocket: Rocket,
  barChart: BarChart3,
};

export default function HomePage() {
  const [selectedService, setSelectedService] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: SERVICES_LIST[0].title,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', { content_name: formState.service });
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormState({
      name: '',
      email: '',
      phone: '',
      service: SERVICES_LIST[0].title,
      message: '',
    });
  };

  return (
    <div id="top" className="bg-[#f6f7ff] text-slate-900 dark:bg-[#060919] dark:text-white transition-colors duration-300">
      {/* SECTION 1 — HERO / WHAT WE CAN HELP YOU WITH */}
      <section className="relative overflow-hidden bg-business-hero border-b border-violet-200/70 dark:border-white/[0.06] transition-colors duration-300">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-violet-400/20 dark:bg-violet-600/20 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-emerald-400/12 dark:bg-emerald-500/10 blur-[120px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[55fr_45fr] lg:gap-8">
            {/* Left content (55%) */}
            <div>
              <HeroReveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/80 bg-violet-100/90 text-[#7026C9] dark:border-violet-300/35 dark:bg-violet-500/20 dark:text-violet-100 px-4 py-1.5 text-xs sm:text-sm font-bold shadow-sm">
                  <Sparkles className="h-4 w-4 text-[#19B45B] dark:text-[#5ef27f]" />
                  <span>Brand Growth &amp; Reputation Agency</span>
                </span>
              </HeroReveal>

              <HeroReveal delay={0.07}>
                <h1 className="mt-5 font-display text-3xl sm:text-5xl lg:text-[3.45rem] font-extrabold leading-[1.08] tracking-tight text-[#10132F] dark:text-white">
                  Building Brands.
                  <br />
                  Creating Growth.
                  <br />
                  <span className="text-[#19B45B] dark:text-[#5ef27f]">
                    Delivering Impact.
                  </span>
                </h1>
              </HeroReveal>

              <HeroReveal delay={0.14}>
                <p className="mt-5 max-w-xl text-sm sm:text-base lg:text-[1.05rem] leading-relaxed text-slate-600 dark:text-slate-300">
                  Collab India helps ambitious brands overcome low visibility, weak online trust,
                  and scattered marketing efforts. We design structured reputation management,
                  influencer, and growth campaigns that strengthen presence and drive lasting
                  business momentum.
                </p>
              </HeroReveal>

              <HeroReveal delay={0.2}>
                <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 max-w-xl">
                  {[
                    'Stronger Brand Presence & Visibility',
                    'Credible Digital Reputation & Trust',
                    'Ethical, Guideline-Aware Campaigns',
                    'Transparent Strategy & Reporting',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-semibold text-[#10132F] dark:text-slate-100"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#19B45B] dark:bg-[#4ade80] text-white dark:text-[#052e16] shadow-sm">
                        <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </HeroReveal>

              <HeroReveal delay={0.26}>
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('our-services')}
                    className="btn-green-glow inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-display text-sm sm:text-base font-extrabold text-[#052e16] transition hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                  </button>
                </div>
              </HeroReveal>
            </div>

            {/* Right 3D visual illustration (45%) */}
            <HeroReveal delay={0.14} className="w-full flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[460px] lg:max-w-[500px]">
                {/* Soft ambient depth behind illustration */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#7026C9]/15 via-transparent to-[#19B45B]/15 blur-3xl dark:from-[#7026C9]/35 dark:to-[#19B45B]/25"
                />
                <div className="relative overflow-hidden rounded-3xl dark:bg-white/95 dark:p-2 dark:shadow-2xl dark:shadow-violet-950/60 dark:ring-1 dark:ring-violet-300/40">
                  <img
                    src={heroBrandGrowth}
                    alt="3D brand growth illustration featuring a laptop analytics dashboard, upward green chart, megaphone, floating Google, YouTube, Instagram, and star icons, growth stats card, and community icon card"
                    className="w-full h-auto object-contain mix-blend-multiply dark:mix-blend-normal rounded-2xl select-none"
                  />
                </div>
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* SECTION 2 — ABOUT THE FOUNDER (BANTI KUMAR) */}
      <section id="founder" className="relative bg-white dark:bg-[#090d22] py-16 sm:py-20 scroll-mt-20 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <div className="glass-card-dark rounded-3xl p-6 sm:p-10 lg:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Official Founder & Brand Card */}
                <div className="lg:col-span-4 flex flex-col items-center">
                  <div className="relative flex aspect-[4/5] w-full max-w-[280px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-violet-300/70 bg-gradient-to-br from-violet-100 via-white to-sky-50 dark:border-violet-400/35 dark:from-[#161c45] dark:via-[#111738] dark:to-[#1e1246] p-6 text-center shadow-lg">
                    <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white p-3 shadow-lg ring-4 ring-violet-300/60 dark:ring-violet-400/40">
                      <img
                        src={collabIndiaLogo}
                        alt="Collab India emblem"
                        className="h-full w-full object-contain"
                      />
                    </span>
                    <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300/80 dark:bg-emerald-500/15 dark:text-[#5ef27f] dark:border-emerald-400/30 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider">
                      <UserRound className="h-3.5 w-3.5" />
                      <span>Founder &amp; CEO</span>
                    </div>
                    <p className="mt-3 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                      {FOUNDER_INFO.name}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {FOUNDER_INFO.meta}
                    </p>
                  </div>
                </div>

                {/* Founder story & What Sets Him Apart */}
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/80 bg-violet-100 text-violet-800 dark:border-violet-400/35 dark:bg-violet-500/18 dark:text-violet-200 px-3.5 py-1 text-xs font-semibold">
                    <Award className="h-3.5 w-3.5 text-emerald-600 dark:text-[#5ef27f]" />
                    <span>{FOUNDER_INFO.badge}</span>
                  </span>

                  <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight text-[#140e2e] dark:text-white">
                    {FOUNDER_INFO.name} —{' '}
                    <span className="text-[#16a34a] dark:text-[#5ef27f]">Est. 2019</span>
                  </h2>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {FOUNDER_INFO.intro}
                  </p>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {FOUNDER_INFO.vision}
                  </p>

                  <div className="mt-6 pt-5 border-t border-violet-200/70 dark:border-white/10">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                      What Sets Him Apart
                    </p>
                    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {FOUNDER_INFO.pillars.map((pillar) => (
                        <li
                          key={pillar}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-[#5ef27f]" />
                          <span>{pillar}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* SECTION 3 — OUR IMPACT & 250+ BRANDS SERVED */}
      <section
        id="impact"
        className="relative bg-gradient-to-b from-[#f6f5ff] to-[#eeecfd] dark:from-[#0b1029] dark:to-[#080b1f] py-16 sm:py-20 border-t border-violet-200/70 dark:border-white/[0.06] scroll-mt-20 transition-colors duration-300"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeading
              theme="auto"
              badge="Our Impact · Since 2019"
              title="Work Done"
              highlight="So Far"
              subtitle="Reputation management experts delivering verified reviews, app growth, and social engagement across India & Dubai."
            />
          </FadeInUp>

          <div className="mt-10 mx-auto max-w-5xl">
            <Statistics items={IMPACT_STATS} />
          </div>

          {/* 250+ Brands We Have Proudly Served */}
          <FadeInUp delay={0.06} className="mt-12">
            <div className="text-center mb-6">
              <p className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                Our Clients
              </p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#140e2e] dark:text-white">
                250+ Brands We Have Proudly Served
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
              {FEATURED_CLIENTS.map((client) => (
                <div
                  key={client.name}
                  className="glass-card-dark flex flex-col items-center justify-center rounded-2xl px-4 py-5 text-center transition hover:-translate-y-0.5 hover:border-violet-400/55"
                >
                  <span className="font-display text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    {client.name}
                  </span>
                  <span className="mt-1.5 rounded-full bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-200 px-2.5 py-0.5 text-[0.65rem] font-semibold">
                    {client.category}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {ALL_CLIENTS_LIST.map((brand) => (
                <span
                  key={brand}
                  className="rounded-full border border-violet-200/80 bg-white/85 px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300"
                >
                  {brand}
                </span>
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* SECTION 4 — CLIENT SERVICES (WHAT WE DELIVER) */}
      <section
        id="client-services"
        className="relative bg-white dark:bg-[#090d22] py-16 sm:py-20 border-t border-violet-200/70 dark:border-white/[0.06] scroll-mt-20 transition-colors duration-300"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeading
              theme="auto"
              badge="Client Services"
              title="What We Deliver —"
              highlight="Across Every Platform"
              subtitle="Full-stack app reputation, ASO installs, social media growth, user acquisition, and influencer campaigns under one roof."
            />
          </FadeInUp>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_LIST.map((service, idx) => (
              <FadeInUp key={service.id} delay={idx * 0.05}>
                <ServiceCard service={service} onLearnMore={setSelectedService} />
              </FadeInUp>
            ))}
          </div>

          {/* Real Case Studies — Before & After */}
          <div className="mt-16 pt-14 border-t border-violet-200/70 dark:border-white/10">
            <FadeInUp>
              <SectionHeading
                theme="auto"
                badge="Case Studies"
                title="Real Campaigns. Real Results."
                highlight="Before & After"
                subtitle="Documented rating and review transformations from our official client portfolio."
              />
            </FadeInUp>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {CASE_STUDIES.map((cs, idx) => (
                <FadeInUp key={cs.brand} delay={idx * 0.06}>
                  <div className="glass-card-purple rounded-3xl p-6 sm:p-7 h-full flex flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
                          {cs.brand}
                        </h3>
                        <p className="text-xs font-semibold text-violet-700 dark:text-violet-300">
                          {cs.category}
                        </p>
                      </div>
                      <span className="rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-500/15 dark:text-[#5ef27f] dark:border-emerald-400/30 px-3 py-1 text-xs font-bold">
                        {cs.summary}
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                      <div className="rounded-2xl border border-amber-300/60 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-500/10 p-3.5 text-center">
                        <p className="text-[0.65rem] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                          Before
                        </p>
                        <p className="mt-1 font-display text-lg font-extrabold text-slate-900 dark:text-white">
                          {cs.beforeRating}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {cs.beforeReviews}
                        </p>
                      </div>

                      <ArrowRight className="h-5 w-5 text-emerald-600 dark:text-[#5ef27f] shrink-0" strokeWidth={2.5} />

                      <div className="rounded-2xl border border-emerald-300/80 bg-emerald-50/80 dark:border-emerald-400/40 dark:bg-emerald-500/15 p-3.5 text-center">
                        <p className="text-[0.65rem] font-bold uppercase tracking-wider text-emerald-700 dark:text-[#5ef27f]">
                          After
                        </p>
                        <p className="mt-1 font-display text-lg font-extrabold text-slate-900 dark:text-white">
                          {cs.afterRating}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {cs.afterReviews}
                        </p>
                      </div>
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>

          <FadeInUp delay={0.1}>
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="btn-purple-glow inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-display text-sm sm:text-base font-extrabold text-[#160b2f] transition hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Discuss a Custom Campaign</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* SECTION 5 — INDUSTRIES, 7-YEAR JOURNEY & WHY CHOOSE US */}
      <section
        id="our-services"
        className="relative bg-gradient-to-b from-[#f6f5ff] to-[#eeecfd] dark:from-[#0b1029] dark:via-[#101638] dark:to-[#080b1f] py-16 sm:py-20 border-t border-violet-200/70 dark:border-white/[0.06] scroll-mt-20 transition-colors duration-300"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Industries We Have Mastered */}
          <FadeInUp>
            <SectionHeading
              theme="auto"
              badge="Our Expertise"
              title="Industries We Have"
              highlight="Mastered"
              subtitle="Specialized reputation management and growth strategies across India & Dubai's most competitive verticals."
            />
          </FadeInUp>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENT_CATEGORIES.map((category, idx) => (
              <FadeInUp key={category.title} delay={idx * 0.05}>
                <div className="glass-card-dark flex h-full flex-col rounded-2xl p-6 transition hover:border-violet-400/60">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-200 px-2.5 py-0.5 text-[0.68rem] font-bold uppercase tracking-wider">
                      {category.tag}
                    </span>
                    <span className="font-display text-xl font-extrabold text-violet-900/20 dark:text-white/20">
                      {category.step}
                    </span>
                  </div>
                  <h3 className="mt-3.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {category.description}
                  </p>
                </div>
              </FadeInUp>
            ))}
          </div>

          {/* 7 Years of Excellence Timeline (2019 → 2026) */}
          <div className="mt-16 pt-14 border-t border-violet-200/70 dark:border-white/10">
            <FadeInUp>
              <SectionHeading
                theme="auto"
                badge="Our Journey"
                title="7 Years of Excellence"
                highlight="2019 → 2026"
                subtitle="Key milestones that shaped Collab India from first clients to 25+ active campaigns across India & Dubai."
              />
            </FadeInUp>

            <div className="mt-10 mx-auto max-w-4xl space-y-4">
              {JOURNEY_TIMELINE.map((item, idx) => (
                <FadeInUp key={item.year} delay={idx * 0.05}>
                  <div className="glass-card-dark flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center sm:gap-6">
                    <span className="w-fit shrink-0 rounded-xl bg-gradient-to-r from-[#7026C9] to-[#8b5cf6] px-4 py-1.5 font-display text-sm font-extrabold text-white shadow-md">
                      {item.year}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mt-16 pt-14 border-t border-violet-200/70 dark:border-white/10">
            <FadeInUp>
              <SectionHeading
                theme="auto"
                badge="Why Choose Us"
                title="We Deliver What"
                highlight="Others Only Promise"
              />
            </FadeInUp>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {IMPACT_HIGHLIGHTS.map((item, idx) => (
                <FadeInUp key={item.title} delay={idx * 0.05}>
                  <div className="glass-card-dark flex h-full flex-col rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-emerald-700 dark:bg-violet-500/20 dark:text-[#5ef27f]">
                        <Building2 className="h-4.5 w-4.5" />
                      </span>
                      <span className="font-display text-xl font-extrabold text-violet-900/20 dark:text-white/20">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — CONTACT US */}
      <section
        id="contact"
        className="relative bg-white dark:bg-[#070a1c] py-16 sm:py-20 border-t border-violet-200/70 dark:border-white/[0.06] scroll-mt-20 transition-colors duration-300"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Direct Contact Details */}
            <FadeInUp className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/80 bg-violet-100 text-violet-800 dark:border-violet-400/35 dark:bg-violet-500/18 dark:text-violet-200 px-3.5 py-1 text-xs font-semibold">
                Contact Us
              </span>
              <h2 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold leading-tight text-[#140e2e] dark:text-white">
                Let&apos;s Grow{' '}
                <span className="text-[#16a34a] dark:text-[#5ef27f]">Together</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Share your goals, timeline, and service requirements. Our team will follow up with
                a clear, tailored plan for your brand.
              </p>

              <div className="mt-6 space-y-3 rounded-2xl border border-violet-200/80 bg-[#faf9ff] dark:border-white/10 dark:bg-[#0d122f]/80 p-5 text-sm shadow-sm">
                <a
                  href={COMMUNITY_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl p-2 -mx-2 transition hover:bg-emerald-500/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-[#5ef27f]">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      WhatsApp
                    </p>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {COMMUNITY_LINKS.whatsappDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMMUNITY_LINKS.email}`}
                  className="flex items-center gap-3 rounded-xl p-2 -mx-2 transition hover:bg-sky-500/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <p className="font-semibold text-slate-900 dark:text-white truncate">
                      {COMMUNITY_LINKS.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-2.5 pt-3 border-t border-violet-200/70 dark:border-white/10">
                  <a
                    href={COMMUNITY_LINKS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-sky-300/60 bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-700 hover:bg-sky-500 hover:text-white dark:border-sky-400/30 dark:text-sky-300 transition"
                  >
                    <TelegramIcon className="h-4 w-4" />
                    <span>Telegram</span>
                  </a>
                  <a
                    href={COMMUNITY_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-rose-300/60 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-500 hover:text-white dark:border-rose-400/30 dark:text-rose-300 transition"
                  >
                    <YouTubeIcon className="h-4 w-4" />
                    <span>YouTube</span>
                  </a>
                </div>
              </div>
            </FadeInUp>

            {/* Contact Form */}
            <FadeInUp delay={0.08} className="lg:col-span-7">
              <div className="glass-card-purple rounded-3xl p-6 sm:p-8">
                {submitted ? (
                  <div className="py-8 text-center">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 ring-1 ring-emerald-300 dark:bg-emerald-500/20 dark:text-[#5ef27f] dark:ring-emerald-400/40">
                      <CheckCircle2 className="h-7 w-7" />
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                      Message Received!
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Thank you, <span className="font-semibold text-slate-900 dark:text-white">{formState.name}</span>.
                      Your enquiry regarding{' '}
                      <span className="font-semibold text-violet-700 dark:text-violet-200">{formState.service}</span>{' '}
                      has been recorded in this preview. Connect this form to your backend or email
                      relay for live delivery.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-6 inline-flex items-center gap-2 rounded-xl border border-violet-300 bg-violet-100 text-violet-900 hover:bg-violet-200 dark:border-violet-300/40 dark:bg-violet-500/20 dark:text-white dark:hover:bg-violet-500/30 px-5 py-2.5 text-sm font-semibold cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-violet-200 bg-white text-slate-900 placeholder-slate-400 dark:border-white/15 dark:bg-[#080c20]/90 dark:text-white dark:placeholder-slate-500 px-4 py-2.5 text-sm outline-none transition focus:border-violet-500 dark:focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-violet-200 bg-white text-slate-900 placeholder-slate-400 dark:border-white/15 dark:bg-[#080c20]/90 dark:text-white dark:placeholder-slate-500 px-4 py-2.5 text-sm outline-none transition focus:border-violet-500 dark:focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <input
                            id="contact-phone"
                            type="tel"
                            value={formState.phone}
                            onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                            placeholder="+91 XXXXX XXXXX"
                            className="w-full rounded-xl border border-violet-200 bg-white text-slate-900 placeholder-slate-400 dark:border-white/15 dark:bg-[#080c20]/90 dark:text-white dark:placeholder-slate-500 pl-10 pr-4 py-2.5 text-sm outline-none transition focus:border-violet-500 dark:focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="contact-service" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          Service Interested In
                        </label>
                        <select
                          id="contact-service"
                          value={formState.service}
                          onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                          className="w-full rounded-xl border border-violet-200 bg-white text-slate-900 dark:border-white/15 dark:bg-[#080c20]/90 dark:text-white px-4 py-2.5 text-sm outline-none transition focus:border-violet-500 dark:focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25"
                        >
                          {SERVICES_LIST.map((s) => (
                            <option key={s.id} value={s.title} className="bg-white text-slate-900 dark:bg-[#0b1029] dark:text-white">
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Tell us about your brand, campaign goals, and timeline..."
                        className="w-full rounded-xl border border-violet-200 bg-white text-slate-900 placeholder-slate-400 dark:border-white/15 dark:bg-[#080c20]/90 dark:text-white dark:placeholder-slate-500 px-4 py-2.5 text-sm outline-none transition focus:border-violet-500 dark:focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-green-glow inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-display text-sm sm:text-base font-extrabold text-[#052e16] transition hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Let&apos;s Grow Together</span>
                    </button>
                  </form>
                )}
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* SERVICE DETAILS MODAL */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 dark:bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg rounded-3xl border border-violet-300 bg-white dark:border-violet-400/40 dark:bg-[#0d1230] p-6 sm:p-7 shadow-2xl shadow-purple-950/40 dark:shadow-purple-950/60"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="home-service-modal-title"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-violet-200 bg-violet-50 text-slate-600 hover:bg-violet-100 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/15 dark:hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex rounded-full bg-violet-100 text-violet-800 border border-violet-300/70 dark:bg-violet-500/20 dark:text-violet-200 dark:border-violet-400/30 px-3 py-1 text-xs font-semibold">
                Client Service
              </span>
              <h3
                id="home-service-modal-title"
                className="mt-3 font-display text-2xl font-extrabold text-slate-900 dark:text-white pr-8"
              >
                {selectedService.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedService.shortDescription}
              </p>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-[#5ef27f]">
                  Key Scope &amp; Deliverables
                </p>
                <ul className="mt-3 space-y-2.5">
                  {selectedService.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-[#5ef27f]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-xl border border-violet-200 bg-violet-50/70 text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 p-3.5 text-xs">
                <span className="font-semibold text-slate-900 dark:text-white">Ideal for: </span>
                {selectedService.idealFor}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setFormState((prev) => ({ ...prev, service: selectedService.title }));
                    setSelectedService(null);
                    scrollToSection('contact');
                  }}
                  className="btn-green-glow w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-display text-sm font-extrabold text-[#052e16] cursor-pointer"
                >
                  <span>Enquire About This Service</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
