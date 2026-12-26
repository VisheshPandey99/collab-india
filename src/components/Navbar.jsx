import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { GraduationCap, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import { CORPORATE_NAV_LINKS, STUDENT_NAV_LINKS } from '../data/siteData';

export default function Navbar({ variant = 'corporate' }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isStudent = variant === 'student';
  const isFreePage = pathname === '/free-products' || pathname === '/free-perks';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Smooth scroll-spy for corporate single-page Home sections
  useEffect(() => {
    if (isStudent || pathname !== '/') return;

    const sectionIds = ['top', 'client-services', 'our-services', 'contact'];
    const handleScrollSpy = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [isStudent, pathname]);

  const handleCorporateLinkClick = (e, item) => {
    e.preventDefault();
    setOpen(false);

    if (pathname !== '/') {
      navigate(item.to);
      return;
    }

    if (item.sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('top');
      return;
    }

    const el = document.getElementById(item.sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(item.sectionId);
    }
  };

  const handleStudentFaqClick = (e) => {
    const el = document.getElementById('faqs');
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setOpen(false);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? isFreePage
            ? 'bg-[#f5ecff]/90 dark:bg-[#21104a]/88 backdrop-blur-xl border-b border-violet-300/60 dark:border-violet-300/20 shadow-md shadow-purple-900/10 dark:shadow-purple-950/30'
            : 'bg-white/90 dark:bg-[#070a1c]/88 backdrop-blur-xl border-b border-violet-200/80 dark:border-violet-500/20 shadow-md shadow-slate-900/5 dark:shadow-black/40'
          : isFreePage
            ? 'bg-[#f5ecff]/65 dark:bg-transparent backdrop-blur-sm border-b border-violet-300/35 dark:border-white/[0.06]'
            : 'bg-[#f6f7ff]/75 dark:bg-transparent backdrop-blur-sm border-b border-slate-200/70 dark:border-white/[0.06]'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo
          to={isStudent ? '/student-hub' : '/'}
          size="md"
          subtitle={
            isStudent
              ? isFreePage
                ? 'Free Products Community'
                : 'Student Hub'
              : 'Brand Growth & Reputation Agency'
          }
        />

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {!isStudent
            ? CORPORATE_NAV_LINKS.map((item) => {
                if (!item.isAnchor) {
                  return (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      className="relative px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-950 hover:bg-violet-500/10 dark:text-slate-200/80 dark:hover:text-white dark:hover:bg-white/[0.06] transition-colors rounded-lg"
                    >
                      <span>{item.label}</span>
                    </NavLink>
                  );
                }
                const isActive = pathname === '/' && activeSection === item.sectionId;
                return (
                  <a
                    key={item.label}
                    href={item.to}
                    onClick={(e) => handleCorporateLinkClick(e, item)}
                    className={`relative px-4 py-2 text-sm font-semibold transition-colors rounded-lg ${
                      isActive
                        ? 'text-[#1c103b] dark:text-white'
                        : 'text-slate-600 hover:text-slate-950 hover:bg-violet-500/10 dark:text-slate-200/80 dark:hover:text-white dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="corporate-navbar-active"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute left-4 right-4 -bottom-0.5 h-[3px] rounded-full bg-gradient-to-r from-sky-500 via-violet-500 to-emerald-500 dark:from-sky-400 dark:via-violet-400 dark:to-[#5ef27f]"
                      />
                    )}
                  </a>
                );
              })
            : STUDENT_NAV_LINKS.map((item) =>
                item.isAnchor ? (
                  <a
                    key={item.label}
                    href="#faqs"
                    onClick={handleStudentFaqClick}
                    className="relative px-3.5 py-2 text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-violet-500/10 dark:text-slate-200/90 dark:hover:text-white dark:hover:bg-white/[0.06] transition-colors rounded-lg"
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    className={({ isActive }) =>
                      `relative px-3.5 py-2 text-sm font-semibold transition-colors rounded-lg ${
                        isActive
                          ? 'text-[#1c103b] dark:text-white'
                          : 'text-slate-600 hover:text-slate-950 hover:bg-violet-500/10 dark:text-slate-200/80 dark:hover:text-white dark:hover:bg-white/[0.06]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive && (
                          <motion.span
                            layoutId="student-navbar-active"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className={`absolute left-3.5 right-3.5 -bottom-0.5 h-[3px] rounded-full ${
                              isFreePage
                                ? 'bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 dark:from-[#fde047] dark:via-fuchsia-400 dark:to-violet-300'
                                : 'bg-gradient-to-r from-sky-500 via-violet-500 to-emerald-500 dark:from-sky-400 dark:via-violet-400 dark:to-[#5ef27f]'
                            }`}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                )
              )}
        </nav>

        {/* Right controls */}
        <div className="hidden lg:flex items-center gap-2.5">
          <ThemeToggle />
          {!isStudent ? (
            <Link
              to="/student-hub"
              className="btn-green-glow inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-xs font-extrabold text-[#052e16] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Let&apos;s Work Together</span>
            </Link>
          ) : (
            <Link
              to="/free-products"
              className="inline-flex items-center gap-2 rounded-full border border-violet-400/50 bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-violet-600/25 hover:bg-violet-700 dark:border-violet-300/45 dark:bg-violet-950/60 dark:hover:border-violet-200/80 dark:hover:bg-violet-800/60 backdrop-blur transition-all duration-200"
            >
              <GraduationCap className="h-4 w-4 text-violet-100 dark:text-violet-200" />
              <span>For Students Only</span>
            </Link>
          )}
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-xl border border-violet-300/70 bg-white/90 p-2 text-slate-800 hover:bg-violet-50 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/20 backdrop-blur transition"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-violet-200/80 bg-white/95 dark:border-white/10 dark:bg-[#0a0f29]/95 backdrop-blur-2xl"
          >
            <div className="mx-auto max-w-7xl space-y-1.5 px-4 py-4 sm:px-6">
              {!isStudent
                ? CORPORATE_NAV_LINKS.map((item) => {
                    if (!item.isAnchor) {
                      return (
                        <NavLink
                          key={item.label}
                          to={item.to}
                          onClick={() => setOpen(false)}
                          className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-violet-50 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white transition"
                        >
                          {item.label}
                        </NavLink>
                      );
                    }
                    const isActive = pathname === '/' && activeSection === item.sectionId;
                    return (
                      <a
                        key={item.label}
                        href={item.to}
                        onClick={(e) => handleCorporateLinkClick(e, item)}
                        className={`block rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                          isActive
                            ? 'bg-violet-100 text-violet-900 border border-violet-300 dark:bg-violet-600/35 dark:text-white dark:border-violet-400/35'
                            : 'text-slate-700 hover:bg-violet-50 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })
                : STUDENT_NAV_LINKS.map((item) =>
                    item.isAnchor ? (
                      <a
                        key={item.label}
                        href="#faqs"
                        onClick={handleStudentFaqClick}
                        className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-violet-50 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white transition"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <NavLink
                        key={item.label}
                        to={item.to}
                        className={({ isActive }) =>
                          `block rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                            isActive
                              ? 'bg-violet-100 text-violet-900 border border-violet-300 dark:bg-violet-600/35 dark:text-white dark:border-violet-400/35'
                              : 'text-slate-700 hover:bg-violet-50 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    )
                  )}

              <div className="pt-2">
                {!isStudent ? (
                  <Link
                    to="/student-hub"
                    onClick={() => setOpen(false)}
                    className="btn-green-glow flex w-full items-center justify-center rounded-full px-4 py-2.5 font-display text-sm font-extrabold text-[#052e16]"
                  >
                    Let&apos;s Work Together
                  </Link>
                ) : (
                  <Link
                    to="/free-products"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-violet-600 hover:bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    <GraduationCap className="h-4 w-4 text-violet-100" />
                    <span>For Students Only</span>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
