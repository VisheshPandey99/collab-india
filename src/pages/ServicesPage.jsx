import React, { useState } from 'react';
import {
  Briefcase,
  ArrowRight,
  X,
  CheckCircle2,
  Send,
  ShieldCheck,
  Target,
  MessageSquare,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { FadeInUp, HeroReveal } from '../components/MotionWrapper';
import { SERVICES_LIST, COMMUNITY_LINKS } from '../data/siteData';

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    service: SERVICES_LIST[0].title,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormState({
      name: '',
      company: '',
      email: '',
      service: SERVICES_LIST[0].title,
      message: '',
    });
  };

  return (
    <div className="bg-[#f6f7ff] text-slate-900 dark:bg-[#060919] dark:text-white transition-colors duration-300">
      {/* HERO */}
      <section className="relative overflow-hidden bg-business-hero border-b border-violet-200/70 dark:border-white/[0.06] transition-colors duration-300">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-violet-400/20 dark:bg-violet-600/20 blur-[120px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 text-center">
          <HeroReveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/80 bg-violet-100 text-violet-900 dark:border-violet-300/35 dark:bg-violet-500/20 dark:text-violet-100 px-4 py-1.5 text-xs sm:text-sm font-bold">
              <Briefcase className="h-4 w-4 text-emerald-600 dark:text-[#5ef27f]" />
              <span>Our Services</span>
            </span>
          </HeroReveal>

          <HeroReveal delay={0.07}>
            <h1 className="mx-auto mt-5 max-w-4xl font-display text-3xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight text-[#140e2e] dark:text-white">
              Community-Powered Growth &amp;{' '}
              <span className="text-[#16a34a] dark:text-[#5ef27f]">Digital Brand Services</span>
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.14}>
            <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Practical, student-connected marketing and reputation services tailored for modern
              D2C brands, mobile apps, and growing digital businesses.
            </p>
          </HeroReveal>

          <HeroReveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#enquiry"
                className="btn-green-glow inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-display text-sm sm:text-base font-extrabold text-[#052e16] transition hover:-translate-y-0.5"
              >
                <span>Request a Business Enquiry</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </a>
              <a
                href="#services-grid"
                className="inline-flex items-center gap-2 rounded-2xl border border-violet-300 bg-white text-violet-900 hover:bg-violet-50 dark:border-violet-300/35 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/[0.12] px-6 py-3.5 font-display text-sm sm:text-base font-bold backdrop-blur transition"
              >
                <span>Browse All 6 Services</span>
              </a>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section id="services-grid" className="relative bg-white dark:bg-[#090d22] py-16 sm:py-20 scroll-mt-20 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeading
              theme="auto"
              badge="What We Offer"
              title="Services Designed for"
              highlight="Modern Brands"
              subtitle="Click Learn More on any service to view deliverables, workflow highlights, and ideal brand fit."
            />
          </FadeInUp>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_LIST.map((service, idx) => (
              <FadeInUp key={service.id} delay={idx * 0.05}>
                <ServiceCard service={service} onLearnMore={setSelectedService} />
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK STRIP */}
      <section className="border-t border-violet-200/70 dark:border-white/[0.06] bg-gradient-to-b from-[#f6f5ff] to-[#eeecfd] dark:from-[#0b1029] dark:to-[#080b1f] py-14 sm:py-16 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeading
              theme="auto"
              title="Simple, Transparent"
              highlight="Workflow"
              subtitle="Every engagement follows clear deliverables, brand-safe guidelines, and honest reporting."
            />
          </FadeInUp>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: MessageSquare,
                step: '01',
                title: 'Share Your Goal',
                desc: 'Tell us your product, target audience, platform links, and launch timeline.',
              },
              {
                icon: Target,
                step: '02',
                title: 'Align Brief & Guidelines',
                desc: 'We craft clear student-friendly instructions, eligibility criteria, and proof rules.',
              },
              {
                icon: ShieldCheck,
                step: '03',
                title: 'Launch & Track',
                desc: 'Roll out across relevant community channels with structured verification updates.',
              },
            ].map((item, idx) => (
              <FadeInUp key={item.step} delay={idx * 0.07}>
                <div className="glass-card-dark rounded-2xl p-6 h-full">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-emerald-700 ring-1 ring-violet-300/60 dark:bg-violet-500/25 dark:text-[#5ef27f] dark:ring-violet-300/30">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-2xl font-extrabold text-violet-900/15 dark:text-white/20">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.desc}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS ENQUIRY CTA & FORM */}
      <section id="enquiry" className="relative bg-[#eeecfd] dark:bg-[#070a1c] py-16 sm:py-20 scroll-mt-20 transition-colors duration-300">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <FadeInUp className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/80 bg-violet-100 text-violet-800 dark:border-violet-400/35 dark:bg-violet-500/18 dark:text-violet-200 px-3.5 py-1 text-xs font-semibold">
                Business Enquiry
              </span>
              <h2 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold leading-tight text-[#140e2e] dark:text-white">
                Let&apos;s Plan Your Next{' '}
                <span className="text-[#16a34a] dark:text-[#5ef27f]">Campaign</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Whether you are launching a new product, growing your mobile app, or building an
                engaged student community, send us a brief note and we will follow up with options.
              </p>

              <div className="mt-6 space-y-3 rounded-2xl border border-violet-200/80 bg-white/90 text-slate-600 dark:border-white/10 dark:bg-[#0d122f]/80 dark:text-slate-300 p-5 text-sm shadow-sm">
                <p className="font-semibold text-slate-900 dark:text-white">Direct Email (Placeholder)</p>
                <a
                  href={`mailto:${COMMUNITY_LINKS.email}`}
                  className="text-sky-700 hover:text-sky-800 dark:text-sky-300 dark:hover:text-sky-200 transition break-all"
                >
                  {COMMUNITY_LINKS.email}
                </a>
                <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-violet-200/70 dark:border-white/10">
                  Tip: Connect this enquiry form to your backend API, email relay, or CRM endpoint
                  before going live.
                </p>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.08} className="lg:col-span-7">
              <div className="glass-card-purple rounded-3xl p-6 sm:p-8">
                {submitted ? (
                  <div className="py-8 text-center">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 ring-1 ring-emerald-300 dark:bg-emerald-500/20 dark:text-[#5ef27f] dark:ring-emerald-400/40">
                      <CheckCircle2 className="h-7 w-7" />
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                      Enquiry Ready!
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Thank you, <span className="font-semibold text-slate-900 dark:text-white">{formState.name}</span>.
                      Your enquiry for{' '}
                      <span className="font-semibold text-violet-700 dark:text-violet-200">{formState.service}</span> has
                      been captured in this demo preview. Wire this form to your email/API endpoint
                      for live submissions.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-6 inline-flex items-center gap-2 rounded-xl border border-violet-300 bg-violet-100 text-violet-900 hover:bg-violet-200 dark:border-violet-300/40 dark:bg-violet-500/20 dark:text-white dark:hover:bg-violet-500/30 px-5 py-2.5 text-sm font-semibold cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          Your Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Full name"
                          className="w-full rounded-xl border border-violet-200 bg-white text-slate-900 placeholder-slate-400 dark:border-white/15 dark:bg-[#080c20]/90 dark:text-white dark:placeholder-slate-500 px-4 py-2.5 text-sm outline-none transition focus:border-violet-500 dark:focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25"
                        />
                      </div>
                      <div>
                        <label htmlFor="company" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          Brand / Company
                        </label>
                        <input
                          id="company"
                          type="text"
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          placeholder="Company or startup name"
                          className="w-full rounded-xl border border-violet-200 bg-white text-slate-900 placeholder-slate-400 dark:border-white/15 dark:bg-[#080c20]/90 dark:text-white dark:placeholder-slate-500 px-4 py-2.5 text-sm outline-none transition focus:border-violet-500 dark:focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          Work Email *
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-violet-200 bg-white text-slate-900 placeholder-slate-400 dark:border-white/15 dark:bg-[#080c20]/90 dark:text-white dark:placeholder-slate-500 px-4 py-2.5 text-sm outline-none transition focus:border-violet-500 dark:focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25"
                        />
                      </div>
                      <div>
                        <label htmlFor="service" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          Service Interested In
                        </label>
                        <select
                          id="service"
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
                      <label htmlFor="message" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                        Campaign Details *
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Share your product/app link, target timeline, and goals..."
                        className="w-full rounded-xl border border-violet-200 bg-white text-slate-900 placeholder-slate-400 dark:border-white/15 dark:bg-[#080c20]/90 dark:text-white dark:placeholder-slate-500 px-4 py-2.5 text-sm outline-none transition focus:border-violet-500 dark:focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-purple-glow inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-display text-sm sm:text-base font-extrabold text-[#160b2f] transition hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Business Enquiry</span>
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
              aria-labelledby="service-modal-title"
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
                Service Overview
              </span>
              <h3
                id="service-modal-title"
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

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#enquiry"
                  onClick={() => {
                    setFormState((prev) => ({ ...prev, service: selectedService.title }));
                    setSelectedService(null);
                  }}
                  className="btn-green-glow flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-display text-sm font-extrabold text-[#052e16]"
                >
                  <span>Enquire About This Service</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
