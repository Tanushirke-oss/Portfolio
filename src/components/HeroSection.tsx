import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, User } from 'lucide-react';
import { HERO_CONTENT } from '../data/portfolio';
import { scrollToSection } from '../utils/scroll';
import courtyardImg from '../assets/images/ancient_nalanda_courtyard_1798744702988.jpg';

/* Carved Padma/Surya Lotus Mandala that rotates gently with scroll */
const PadmaMandala: React.FC = () => (
  <svg
    viewBox="0 0 420 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
    aria-hidden="true"
  >
    <circle cx="210" cy="210" r="200" stroke="#DCA948" strokeOpacity="0.34" strokeWidth="1" />
    <circle cx="210" cy="210" r="184" stroke="#E4BD6F" strokeOpacity="0.28" strokeDasharray="3 8" strokeWidth="1" />
    <circle cx="210" cy="210" r="154" stroke="#DCA948" strokeOpacity="0.26" strokeWidth="0.9" />
    {/* 16 lotus petals radiating outward */}
    {Array.from({ length: 16 }).map((_, idx) => {
      const angle = idx * 22.5;
      return (
        <path
          key={idx}
          d="M210 18C200 44 198 62 210 78C222 62 220 44 210 18Z"
          stroke="#DCA948"
          strokeOpacity={idx % 2 === 0 ? '0.45' : '0.24'}
          strokeWidth="0.9"
          fill="#DCA948"
          fillOpacity={idx % 2 === 0 ? '0.07' : '0.03'}
          transform={`rotate(${angle} 210 210)`}
        />
      );
    })}
    {/* Interlocking geometric squares (Yantra proportion) */}
    <rect x="108" y="108" width="204" height="204" stroke="#DCA948" strokeOpacity="0.22" strokeWidth="0.85" />
    <rect
      x="108"
      y="108"
      width="204"
      height="204"
      stroke="#E4BD6F"
      strokeOpacity="0.22"
      strokeWidth="0.85"
      transform="rotate(45 210 210)"
    />
  </svg>
);

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const mandalaRotate = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const reveal = (delay: number, y = 18) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-center pt-24 sm:pt-28 pb-14 overflow-hidden bg-indigo-deep text-ivory"
    >
      {/* Full-bleed golden-hour Nalanda & Jantar Mantar courtyard backdrop */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY }}
        className="pointer-events-none absolute inset-0 scale-105"
        aria-hidden="true"
      >
        <img
          src={courtyardImg}
          alt=""
          className="w-full h-full object-cover object-center opacity-60"
        />
      </motion.div>

      {/* Rich twilight-indigo + warm sandstone measured scrim keeping high contrast */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(108deg, rgba(14,32,43,0.92) 0%, rgba(21,46,60,0.78) 52%, rgba(36,21,14,0.68) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-sand via-sand/20 to-transparent"
        aria-hidden="true"
      />

      {/* Quiet drifting sunlit golden dust motes */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[
            { left: '14%', top: '26%', dur: '8s', delay: '0s', size: 3 },
            { left: '28%', top: '62%', dur: '9.5s', delay: '1.2s', size: 2.5 },
            { left: '46%', top: '22%', dur: '7.5s', delay: '0.6s', size: 3 },
            { left: '58%', top: '74%', dur: '10s', delay: '2.1s', size: 2.5 },
            { left: '72%', top: '32%', dur: '8.5s', delay: '1.7s', size: 3 },
            { left: '88%', top: '58%', dur: '9s', delay: '0.9s', size: 2.5 },
          ].map((m, idx) => (
            <span
              key={idx}
              className="sunbeam-mote absolute rounded-full bg-haldi-soft"
              style={
                {
                  left: m.left,
                  top: m.top,
                  width: m.size,
                  height: m.size,
                  '--mote-dur': m.dur,
                  '--mote-delay': m.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: Scholar introduction */}
          <div className="lg:col-span-7">
            <motion.div {...reveal(0.05)} className="inline-flex items-center gap-3 mb-5">
              <span className="w-8 h-[1.5px] bg-haldi-bright" aria-hidden="true" />
              <p className="font-mono text-[11px] tracking-[0.16em] text-haldi-soft">
                {HERO_CONTENT.kicker}
              </p>
            </motion.div>

            <motion.h1
              {...reveal(0.14, 22)}
              className="font-serif text-[clamp(3.15rem,6.8vw,5.6rem)] leading-[0.95] tracking-[0.02em] text-ivory font-semibold"
            >
              <span className="block">TANUSHREE</span>
              <span className="block text-haldi-soft font-medium mt-1">SHIRKE</span>
            </motion.h1>

            <motion.p
              {...reveal(0.24)}
              className="mt-5 font-sans text-sm sm:text-[15px] tracking-[0.04em] text-ivory/90"
            >
              {HERO_CONTENT.roleLine}
            </motion.p>

            {/* Ornamental sindoor & gold divider bar */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { scaleX: 0, opacity: 0 }}
              animate={prefersReducedMotion ? undefined : { scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '0% 50%' }}
              className="mt-6 flex items-center gap-2.5 max-w-[280px]"
              aria-hidden="true"
            >
              <span className="h-[1.5px] flex-1 bg-haldi-bright" />
              <span className="w-2.5 h-2.5 rotate-45 bg-sindoor-bright border border-haldi-soft" />
              <span className="h-[1.5px] w-12 bg-haldi/60" />
            </motion.div>

            <motion.p
              {...reveal(0.36)}
              className="mt-6 max-w-[56ch] text-[15px] sm:text-[17px] leading-[1.75] text-ivory/92 font-light"
            >
              {HERO_CONTENT.description}
            </motion.p>

            <motion.p
              {...reveal(0.42)}
              className="mt-3.5 font-mono text-[11px] tracking-[0.12em] text-haldi-soft/90"
            >
              {HERO_CONTENT.institution}
            </motion.p>

            <motion.div
              {...reveal(0.5)}
              className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 px-7 py-3 bg-sindoor-bright text-ivory border border-haldi/60 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] hover:bg-haldi hover:text-indigo-deep hover:border-haldi transition-colors duration-200 whitespace-nowrap"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowDownRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 px-7 py-3 border border-haldi-soft/75 bg-indigo-deep/50 text-ivory font-sans text-[12px] font-medium uppercase tracking-[0.14em] hover:bg-ivory hover:text-indigo-deep transition-colors duration-200 whitespace-nowrap backdrop-blur-sm"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right column: Actual portrait framed in a scalloped Rajput/Chola Mehraab arch with scroll-linked mandala */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24, scale: 0.96 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px] flex flex-col items-center">
              {/* Scroll-linked rotating carved Padma Mandala behind the arch */}
              <motion.div
                style={prefersReducedMotion ? undefined : { rotate: mandalaRotate }}
                className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[132%] max-w-[490px] aspect-square"
                aria-hidden="true"
              >
                <PadmaMandala />
              </motion.div>

              {/* Decorative brass lotus finial perched above the arch apex */}
              <div className="relative z-10 -mb-2.5 flex flex-col items-center" aria-hidden="true">
                <svg width="40" height="24" viewBox="0 0 40 24" fill="none">
                  <path d="M20 2L24 12L20 20L16 12L20 2Z" fill="#DCA948" stroke="#152E3C" strokeWidth="1" />
                  <circle cx="20" cy="2" r="2" fill="#E4BD6F" />
                  <path d="M8 20Q20 12 32 20" stroke="#DCA948" strokeWidth="1.2" />
                </svg>
              </div>

              {/* Architectural double-arch frame */}
              <figure className="relative z-10 w-full p-2.5 bg-gradient-to-b from-haldi-bright/85 via-haldi/70 to-sindoor-bright/85 rounded-t-[190px] indigo-shadow">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[180px] border-2 border-indigo-deep bg-indigo-deep">
                  {!imgFailed ? (
                    <img
                      src="/images/tanushree.jpg"
                      alt="Portrait of Tanushree Shirke, Computer Engineering student"
                      onError={() => setImgFailed(true)}
                      className="absolute max-w-none w-[170%] h-auto left-[-35%] top-[-8.2%] brightness-[0.98] contrast-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-indigo text-haldi-soft gap-3 px-6 text-center">
                      <User className="w-10 h-10 opacity-80" strokeWidth={1.3} />
                      <p className="font-serif text-xl text-ivory">Tanushree Shirke</p>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-ivory-muted">
                        Computer Engineering
                      </p>
                    </div>
                  )}

                  {/* Measured warm bottom scrim for legibility */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-indigo-deep/85 via-transparent to-indigo-deep/15"
                    aria-hidden="true"
                  />
                  {/* Scalloped inner golden hairline arch hint */}
                  <div
                    className="pointer-events-none absolute inset-2 rounded-t-[170px] border border-haldi-soft/50"
                    aria-hidden="true"
                  />
                </div>

                {/* Engraved plinth caption bar */}
                <figcaption className="mt-2 bg-indigo-deep/95 px-4 py-2.5 flex items-center justify-between gap-2 text-ivory">
                  <span className="font-serif italic text-[16px] text-haldi-soft">
                    Tanushree Shirke
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-ivory-muted tabular-nums">
                    B.E. · 2024–2028
                  </span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>

        {/* Bottom heritage scroll bar */}
        <motion.div
          {...reveal(0.62, 10)}
          className="mt-12 lg:mt-16 pt-5 border-t border-haldi/35 flex flex-wrap items-center justify-between gap-4"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            className="group inline-flex items-center gap-3.5 text-ivory/90 hover:text-haldi-soft transition-colors"
          >
            <span className="relative flex flex-col items-center w-3 h-7" aria-hidden="true">
              <span className="w-[1.5px] h-5 bg-haldi-bright group-hover:bg-ivory transition-colors" />
              <span className="w-2 h-2 rotate-45 border-r-[1.5px] border-b-[1.5px] border-haldi-bright -mt-1.5" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.16em]">
              Scroll to open the archive
            </span>
          </a>

          <p className="font-mono text-[11px] tracking-[0.16em] text-haldi-soft/90 hidden sm:block">
            Takshashila · Aryabhata · Chola Heritage
          </p>
        </motion.div>
      </div>
    </section>
  );
};
