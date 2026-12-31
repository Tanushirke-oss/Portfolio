import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HERO_CONTENT } from '../data/portfolio';

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-24 sm:pt-28 pb-14 overflow-hidden"
    >
      {/* Subtle architectural framing vertical lines */}
      <div
        className="pointer-events-none hidden xl:block absolute top-0 bottom-0 left-10 w-px bg-gold-line/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none hidden xl:block absolute top-0 bottom-0 right-10 w-px bg-gold-line/25"
        aria-hidden="true"
      />

      <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left column: editorial identity */}
          <div className="lg:col-span-6 xl:col-span-6 order-1 lg:order-1">
            <motion.div {...fadeUp(0.05)} className="inline-flex items-center gap-3 mb-7">
              <span className="w-8 h-px bg-gold/70" aria-hidden="true" />
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-gold-soft">
                {HERO_CONTENT.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.14)}
              className="font-display text-4xl sm:text-6xl xl:text-[4.65rem] leading-[1.06] tracking-[0.01em] text-ivory font-semibold"
            >
              Tanushree<br className="hidden sm:block" /> <span className="text-gold font-normal">Shirke</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.22)}
              className="mt-4 max-w-xl font-sans text-sm sm:text-base leading-relaxed tracking-[0.04em] text-gold-soft/90"
            >
              {HERO_CONTENT.subheading}
            </motion.p>

            <motion.div {...fadeUp(0.28)} className="mt-7 w-24 h-px bg-gold-line" aria-hidden="true" />

            <motion.p
              {...fadeUp(0.34)}
              className="mt-7 max-w-xl text-base sm:text-[17px] text-ivory/90 leading-[1.72] font-light"
            >
              {HERO_CONTENT.intro}
            </motion.p>

            <motion.p
              {...fadeUp(0.4)}
              className="mt-3 max-w-lg text-sm text-ivory-dim leading-relaxed"
            >
              {HERO_CONTENT.supporting}
            </motion.p>

            <motion.div
              {...fadeUp(0.48)}
              className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gold text-obsidian font-mono text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-gold-soft transition-colors duration-250"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-gold-line text-ivory font-mono text-[11px] uppercase tracking-[0.2em] hover:border-gold hover:text-gold-soft transition-colors duration-250"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </a>
            </motion.div>
          </div>

          {/* Right column: personal portrait with a restrained technical plate */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6 order-2 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[430px]">
              <div className="absolute -inset-5 border border-gold-line/25 pointer-events-none" aria-hidden="true" />
              <div className="absolute -inset-10 hidden sm:block border-t border-b border-gold-line/10 pointer-events-none" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden border border-gold-line/70 bg-stone-900 portrait-frame">
                <img
                  src="/images/tanushree.jpg"
                  alt="Portrait of Tanushree Shirke"
                  className="h-full w-full object-cover object-center"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent pointer-events-none" />
                <div className="absolute left-5 right-5 bottom-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold-soft">Computer Engineering · Developer</p>
                    <p className="mt-1 font-serif text-xl text-ivory">Tanushree Shirke</p>
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ivory-dim">Portfolio</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quiet bottom scroll cue */}
        <motion.div
          {...fadeUp(0.62)}
          className="mt-14 lg:mt-20 flex items-center justify-between pt-6 border-t border-gold-line/35"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-ivory-dim hover:text-gold-soft transition-colors"
          >
            <span className="inline-block w-5 h-px bg-gold/60" aria-hidden="true" />
            <span>Scroll to explore</span>
          </a>

        </motion.div>
      </div>
    </section>
  );
};
