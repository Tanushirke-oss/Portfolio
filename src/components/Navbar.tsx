import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';
import { scrollToSection } from '../utils/scroll';

export const Navbar: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(item.id);
          });
        },
        { rootMargin: '-34% 0px -52% 0px', threshold: 0.04 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  const lightChrome = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        lightChrome
          ? 'bg-sand/95 backdrop-blur-md border-b border-brass-line'
          : 'bg-indigo-deep/45 backdrop-blur-sm border-b border-haldi/25'
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6"
        aria-label="Primary Navigation"
      >
        {/* Brand monogram & name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="inline-flex items-center gap-3 group whitespace-nowrap shrink-0"
        >
          <span
            className={`inline-flex h-8 w-8 items-center justify-center border font-serif text-[13px] font-semibold tracking-wider transition-colors duration-200 ${
              lightChrome
                ? 'border-sindoor bg-sindoor text-ivory group-hover:bg-kajal group-hover:border-kajal'
                : 'border-haldi-bright bg-indigo/80 text-haldi-soft group-hover:bg-haldi group-hover:text-indigo-deep'
            }`}
            aria-hidden="true"
          >
            TS
          </span>
          <span
            className={`font-serif text-[20px] sm:text-[22px] font-semibold tracking-[0.03em] transition-colors ${
              lightChrome ? 'text-kajal' : 'text-ivory'
            }`}
          >
            Tanushree Shirke
          </span>
        </a>

        {/* Desktop Archive Index navigation */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative inline-flex items-baseline gap-1.5 py-2 whitespace-nowrap shrink-0 transition-colors duration-200 group ${
                    lightChrome
                      ? isActive
                        ? 'text-sindoor'
                        : 'text-kajal-soft hover:text-sindoor'
                      : isActive
                        ? 'text-haldi-soft'
                        : 'text-ivory/85 hover:text-ivory'
                  }`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <span
                    className={`font-mono text-[10px] tabular-nums transition-colors ${
                      lightChrome
                        ? isActive
                          ? 'text-sindoor'
                          : 'text-brass'
                        : isActive
                          ? 'text-haldi-bright'
                          : 'text-ivory-dim'
                    }`}
                    aria-hidden="true"
                  >
                    {item.number}
                  </span>
                  <span className="text-[13px] font-medium tracking-[0.02em]">
                    {item.label}
                  </span>
                  <span
                    className={`absolute left-0 right-0 -bottom-px h-[1.5px] origin-left transition-transform duration-200 ${
                      lightChrome ? 'bg-sindoor/70' : 'bg-haldi-bright/70'
                    } ${isActive ? 'scale-x-0' : 'scale-x-0 group-hover:scale-x-100'}`}
                    aria-hidden="true"
                  />
                  {isActive && (
                    <motion.span
                      layoutId="archiveNavMarker"
                      className={`absolute left-0 right-0 -bottom-px h-[2px] ${
                        lightChrome ? 'bg-sindoor' : 'bg-haldi-bright'
                      }`}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`md:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors shrink-0 ${
            lightChrome
              ? 'border-brass text-kajal hover:border-sindoor hover:text-sindoor'
              : 'border-haldi/60 text-ivory hover:border-haldi-bright'
          }`}
          aria-expanded={mobileOpen}
          aria-controls="mobile-archive-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </nav>

      {/* Vermilion-to-gold reading progress ribbon */}
      <div className="relative h-[2px] w-full bg-brass-line/30 overflow-hidden" aria-hidden="true">
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="h-full w-full bg-gradient-to-r from-sindoor via-haldi to-indigo"
        />
      </div>

      {/* Mobile navigation folio */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-archive-menu"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-sand border-b border-brass-line"
          >
            <div className="px-6 py-4">
              <p className="font-mono text-[10px] tracking-[0.18em] text-sindoor pb-3 border-b border-brass-line">
                Archive Index
              </p>
              <ul className="divide-y divide-brass-line/60">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`flex items-center justify-between min-h-[48px] py-3 transition-colors ${
                          isActive ? 'text-sindoor' : 'text-kajal hover:text-sindoor'
                        }`}
                        aria-current={isActive ? 'location' : undefined}
                      >
                        <span className="font-serif text-[22px] font-medium">{item.label}</span>
                        <span className="font-mono text-[11px] tabular-nums text-brass">
                          {item.number}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
