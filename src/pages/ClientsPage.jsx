import React from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  ArrowRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  Handshake,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { FadeInUp, HeroReveal } from '../components/MotionWrapper';
import { CLIENT_CATEGORIES, CAMPAIGN_TYPES } from '../data/siteData';

export default function ClientsPage() {
  return (
    <div className="bg-[#f6f7ff] text-slate-900 dark:bg-[#060919] dark:text-white transition-colors duration-300">
      {/* HERO */}
      <section className="relative overflow-hidden bg-business-hero border-b border-violet-200/70 dark:border-white/[0.06] transition-colors duration-300">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-violet-400/20 dark:bg-violet-600/20 blur-[120px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeroReveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/80 bg-violet-100 text-violet-900 dark:border-violet-300/35 dark:bg-violet-500/20 dark:text-violet-100 px-4 py-1.5 text-xs sm:text-sm font-bold">
                  <Building2 className="h-4 w-4 text-emerald-600 dark:text-[#5ef27f]" />
                  <span>Our Clients &amp; Brand Collaborations</span>
                </span>
              </HeroReveal>

              <HeroReveal delay={0.07}>
                <h1 className="mt-5 font-display text-3xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight text-[#140e2e] dark:text-white">
                  Built for Brands That Value{' '}
                  <span className="text-[#16a34a] dark:text-[#5ef27f]">Real Student Voices</span>
                </h1>
              </HeroReveal>

              <HeroReveal delay={0.14}>
                <p className="mt-4 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                  Collab India connects D2C startups, consumer brands, and digital apps with active
                  student communities across India — focused on transparent briefs, honest feedback,
                  and well-managed campaign execution.
                </p>
              </HeroReveal>

              <HeroReveal delay={0.2}>
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link
                    to="/services#enquiry"
                    className="btn-green-glow inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-display text-sm sm:text-base font-extrabold text-[#052e16] transition hover:-translate-y-0.5"
                  >
                    <span>Start a Brand Collaboration</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-2xl border border-violet-300 bg-white text-violet-900 hover:bg-violet-50 dark:border-violet-300/35 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/[0.12] px-6 py-3.5 font-display text-sm sm:text-base font-bold backdrop-blur transition"
                  >
                    <span>Explore Our Services</span>
                  </Link>
                </div>
              </HeroReveal>
            </div>

            <HeroReveal delay={0.15} className="lg:col-span-5">
              <div className="glass-card-purple rounded-3xl p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                  Why Brands Partner With Us
                </p>
                <div className="mt-5 space-y-4">
                  {[
                    {
                      icon: Users,
                      title: 'Student-First Reach',
                      text: 'Engage college audiences who actively discover and discuss everyday products and apps.',
                    },
                    {
                      icon: ShieldCheck,
                      title: 'Clear Guidelines',
                      text: 'Structured campaign briefs, proof checks, and honest review standards on every drop.',
                    },
                    {
                      icon: Layers,
                      title: 'Multi-Channel Coordination',
                      text: 'Seamless announcements across Telegram, WhatsApp, and guided YouTube explainers.',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-violet-200/80 bg-white/80 dark:border-white/10 dark:bg-white/[0.04] p-4"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-emerald-700 ring-1 ring-violet-300/60 dark:bg-violet-500/25 dark:text-[#5ef27f] dark:ring-violet-300/30">
                        <item.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* TRUSTED BRANDS & CLIENT LOGO GRID (Honest placeholders, no invented logos) */}
      <section className="relative bg-white dark:bg-[#090d22] py-16 sm:py-20 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeading
              theme="auto"
              badge="Partner Showcase"
              title="Trusted Brands &"
              highlight="Clients"
              subtitle="We only display verified partner logos and approved brand assets. The slots below represent active collaboration categories awaiting verified client logos."
            />
          </FadeInUp>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENT_CATEGORIES.map((category, idx) => (
              <FadeInUp key={category.title} delay={idx * 0.05}>
                <div className="group flex h-full flex-col rounded-2xl border border-dashed border-violet-300 bg-[#faf9ff] hover:border-violet-500 hover:bg-white dark:border-violet-400/30 dark:bg-[#0e1433]/80 dark:hover:border-violet-400/65 dark:hover:bg-[#121a40] p-6 transition-all">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 text-violet-800 border border-violet-300/70 dark:bg-violet-500/18 dark:text-violet-200 dark:border-violet-400/25 px-3 py-1 text-[0.7rem] font-semibold">
                      <Sparkles className="h-3 w-3 text-emerald-600 dark:text-[#5ef27f]" />
                      <span>Partner Logo Slot</span>
                    </span>
                    <span className="text-[0.7rem] font-medium text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Clean logo placeholder frame */}
                  <div className="mt-4 flex h-16 items-center justify-center rounded-xl border border-violet-200/80 bg-white dark:border-white/[0.07] dark:bg-white/[0.03] px-4 text-center">
                    <span className="font-display text-sm font-bold tracking-wide text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors">
                      Verified Brand Asset Pending
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {category.description}
                  </p>
                </div>
              </FadeInUp>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
            Note: No fictional brand logos or fabricated campaign results are shown on this page. Verified partner logos will be added here with written brand permission.
          </p>
        </div>
      </section>

      {/* CAMPAIGN SHOWCASE */}
      <section className="relative bg-gradient-to-b from-[#f6f5ff] to-[#eeecfd] dark:from-[#0b1029] dark:via-[#101638] dark:to-[#080b1f] py-16 sm:py-20 border-t border-violet-200/70 dark:border-white/[0.06] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeading
              theme="auto"
              badge="Campaign Formats"
              title="Campaign"
              highlight="Showcase"
              subtitle="Flexible execution structures designed for consumer brands, growing apps, and youth-focused launches."
            />
          </FadeInUp>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CAMPAIGN_TYPES.map((campaign, idx) => (
              <FadeInUp key={campaign.title} delay={idx * 0.07}>
                <article className="glass-card-dark flex h-full flex-col rounded-3xl p-6 sm:p-7">
                  <span className="w-fit rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-500/15 dark:text-[#5ef27f] dark:border-emerald-400/30 px-3 py-1 text-xs font-semibold">
                    {campaign.badge}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {campaign.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {campaign.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5 pt-4 border-t border-violet-200/70 dark:border-white/10">
                    {campaign.highlights.map((point) => (
                      <li key={point} className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-[#5ef27f]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND COLLABORATION CTA */}
      <section className="relative bg-[#eeecfd] dark:bg-[#070a1c] py-14 sm:py-20 transition-colors duration-300">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <div className="relative overflow-hidden rounded-3xl border border-violet-400/40 bg-gradient-to-r from-[#1a1348] via-[#26185e] to-[#132248] p-8 sm:p-12 shadow-[0_24px_60px_-20px_rgba(124,58,237,0.5)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-fuchsia-500/25 blur-3xl"
              />
              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#fde047]">
                    <Handshake className="h-3.5 w-3.5" />
                    <span>Partner With Collab India</span>
                  </span>
                  <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    Want Your Brand Featured in Our Next Student Campaign?
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-200/90 leading-relaxed">
                    Tell us about your product, app, or launch goal and we will share a tailored,
                    transparent collaboration outline.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <Link
                    to="/services#enquiry"
                    className="btn-purple-glow inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-display text-sm sm:text-base font-extrabold text-[#160b2f] transition hover:-translate-y-0.5"
                  >
                    <span>Send Brand Enquiry</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                  </Link>
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
    </div>
  );
}
