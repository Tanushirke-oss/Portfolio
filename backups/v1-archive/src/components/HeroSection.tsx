import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, User } from 'lucide-react';
import { HERO_CONTENT } from '../data/portfolio';
import { scrollToSection } from '../utils/scroll';

const AstronomicalDial: React.FC<{ prefersReducedMotion: boolean | null }> = ({
  prefersReducedMotion,
}) => (
  <svg
    viewBox="0 0 520 520"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
    aria-hidden="true"
  >
    {/* Outer ecliptic ring */}
    <motion.circle
      cx="260"
      cy="260"
      r="242"
      pathLength={1}
      stroke="#A47B4B"
      strokeOpacity="0.26"
      strokeWidth="0.9"
      strokeDasharray={1}
      initial={prefersReducedMotion ? { strokeDashoffset: 0, opacity: 1 } : { strokeDashoffset: 1, opacity: 0 }}
      animate={{ strokeDashoffset: 0, opacity: 1 }}
      transition={{ duration: 1.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    />
    {/* Secondary graduated circle */}
    <motion.circle
      cx="260"
      cy="260"
      r="224"
      stroke="#B99A72"
      strokeOpacity="0.22"
      strokeWidth="0.75"
      strokeDasharray="2 7"
      initial={prefersReducedMotion ? undefined : { opacity: 0 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1 }}
      transition={{ duration: 1.1, delay: 0.45 }}
    />
    {/* Inner solstice ring */}
    <motion.circle
      cx="260"
      cy="260"
      r="176"
      pathLength={1}
      stroke="#A47B4B"
      strokeOpacity="0.2"
      strokeWidth="0.8"
      strokeDasharray={1}
      initial={prefersReducedMotion ? { strokeDashoffset: 0, opacity: 1 } : { strokeDashoffset: 1, opacity: 0 }}
      animate={{ strokeDashoffset: 0, opacity: 1 }}
      transition={{ duration: 1.35, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
    />
    {/* Cardinal meridian and equator hairlines */}
    <line x1="260" y1="6" x2="260" y2="514" stroke="#A47B4B" strokeOpacity="0.16" strokeWidth="0.75" />
    <line x1="6" y1="260" x2="514" y2="260" stroke="#A47B4B" strokeOpacity="0.16" strokeWidth="0.75" />
    {/* Subtle diagonal chord axes inspired by geometric astronomy */}
    <line x1="89" y1="89" x2="431" y2="431" stroke="#A47B4B" strokeOpacity="0.1" strokeWidth="0.7" />
    <line x1="431" y1="89" x2="89" y2="431" stroke="#A47B4B" strokeOpacity="0.1" strokeWidth="0.7" />
    {/* Subtle inscribed square (Vastu / Chola proportion reference) */}
    <motion.rect
      x="114"
      y="114"
      width="292"
      height="292"
      pathLength={1}
      stroke="#B99A72"
      strokeOpacity="0.13"
      strokeWidth="0.75"
      strokeDasharray={1}
      transform="rotate(45 260 260)"
      initial={prefersReducedMotion ? { strokeDashoffset: 0, opacity: 1 } : { strokeDashoffset: 1, opacity: 0 }}
      animate={{ strokeDashoffset: 0, opacity: 1 }}
      transition={{ duration: 1.4, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
    />
    {/* Degree tick marks at 30° intervals */}
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      const x1 = 260 + Math.cos(angle) * 234;
      const y1 = 260 + Math.sin(angle) * 234;
      const x2 = 260 + Math.cos(angle) * 248;
      const y2 = 260 + Math.sin(angle) * 248;
      return (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#B99A72"
          strokeOpacity="0.45"
          strokeWidth={i % 3 === 0 ? '1.3' : '0.8'}
        />
      );
    })}
    {/* Small cardinal brass points */}
    <circle cx="260" cy="18" r="2.5" fill="#B99A72" fillOpacity="0.65" />
    <circle cx="260" cy="502" r="2.5" fill="#B99A72" fillOpacity="0.65" />
    <circle cx="18" cy="260" r="2.5" fill="#B99A72" fillOpacity="0.65" />
    <circle cx="502" cy="260" r="2.5" fill="#B99A72" fillOpacity="0.65" />
  </svg>
);

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const reveal = (delay: number, y = 16) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-center pt-24 sm:pt-28 pb-12 overflow-x-clip"
    >
      {/* Subtle full-height vertical architectural side rules on wide screens */}
      <div
        className="pointer-events-none hidden xl:block absolute top-16 bottom-0 left-9 w-px bg-gradient-to-b from-bronze-line/60 via-bronze-line/20 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none hidden xl:block absolute top-16 bottom-0 right-9 w-px bg-gradient-to-b from-bronze-line/60 via-bronze-line/20 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: The Scholar's Introduction */}
          <div className="lg:col-span-7">
            <motion.div {...reveal(0.05)} className="inline-flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-bronze" aria-hidden="true" />
              <p className="font-mono text-[11px] tracking-[0.14em] text-sandstone">
                {HERO_CONTENT.kicker}
              </p>
            </motion.div>

            <motion.h1
              {...reveal(0.14, 20)}
              className="font-serif text-[clamp(3rem,6.5vw,5.4rem)] leading-[0.98] tracking-[0.02em] text-ivory font-medium"
            >
              <span className="block">TANUSHREE</span>
              <span className="block text-parchment font-normal mt-1">SHIRKE</span>
            </motion.h1>

            <motion.p
              {...reveal(0.24)}
              className="mt-5 font-sans text-sm sm:text-[15px] tracking-[0.03em] text-sandstone"
            >
              {HERO_CONTENT.roleLine}
            </motion.p>

            {/* Fine Chola-inspired rule with subtle bronze center diamond */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { scaleX: 0, opacity: 0 }}
              animate={prefersReducedMotion ? undefined : { scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '0% 50%' }}
              className="mt-7 flex items-center gap-2 max-w-[260px]"
              aria-hidden="true"
            >
              <span className="h-px flex-1 bg-bronze/65" />
              <span className="w-1.5 h-1.5 rotate-45 border border-sandstone/80" />
              <span className="h-px w-10 bg-bronze-line" />
            </motion.div>

            <motion.p
              {...reveal(0.36)}
              className="mt-7 max-w-[58ch] text-[15px] sm:text-[17px] leading-[1.75] text-ivory/90 font-light"
            >
              {HERO_CONTENT.description}
            </motion.p>

            <motion.p
              {...reveal(0.42)}
              className="mt-4 font-mono text-[11px] tracking-[0.12em] text-ivory-dim"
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
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 px-7 py-3 bg-bronze text-charcoal-deep font-sans text-[12px] font-semibold uppercase tracking-[0.14em] hover:bg-parchment transition-colors duration-200 whitespace-nowrap"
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
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 px-7 py-3 border border-bronze/70 text-ivory font-sans text-[12px] font-medium uppercase tracking-[0.14em] hover:border-parchment hover:text-parchment hover:bg-walnut/50 transition-colors duration-200 whitespace-nowrap"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right column: Architectural portrait frame backed by Aryabhata-inspired astronomical dial */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20, scale: 0.98 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px] py-4 px-4">
              {/* Subtle astronomical circle behind the frame */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[138%] max-w-[510px] aspect-square"
                aria-hidden="true"
              >
                <AstronomicalDial prefersReducedMotion={prefersReducedMotion} />
              </div>

              {/* Outer manuscript double-frame offset */}
              <div
                className="pointer-events-none absolute inset-1 border border-bronze-line/70"
                aria-hidden="true"
              />

              {/* Chola-inspired architectural plate */}
              <figure className="relative chola-frame border border-bronze/75 bg-walnut p-2.5 portrait-depth">
                {/* Inner arched bronze frame holding the cropped actual portrait */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[160px] border border-bronze-line/85 bg-charcoal-deep">
                  {!imgFailed ? (
                    <img
                      src="/images/tanushree.jpg"
                      alt="Portrait of Tanushree Shirke, Computer Engineering student"
                      onError={() => setImgFailed(true)}
                      className="absolute max-w-none w-[170%] h-auto left-[-35%] top-[-8.2%] brightness-[0.94] contrast-[1.03] saturate-[0.92]"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-walnut/80 text-sandstone gap-3 px-6 text-center">
                      <User className="w-10 h-10 opacity-75" strokeWidth={1.3} />
                      <p className="font-serif text-xl text-ivory">Tanushree Shirke</p>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-ivory-dim">
                        Computer Engineering
                      </p>
                    </div>
                  )}

                  {/* Measured bottom contrast scrim integrating portrait gently into the dark archive */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-deep/85 via-charcoal/10 to-charcoal/20"
                    aria-hidden="true"
                  />
                  {/* Subtle warm bronze glaze along the top arch */}
                  <div
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-bronze/35 rounded-t-[160px]"
                    aria-hidden="true"
                  />
                </div>

                <figcaption className="mt-3 px-2 pb-1 flex items-center justify-between gap-3">
                  <span className="font-serif italic text-[15px] text-parchment">
                    Fig. I · Scholar Portrait
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-ivory-dim tabular-nums">
                    2024–2028
                  </span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>

        {/* Manuscript page-marker scroll indicator */}
        <motion.div
          {...reveal(0.62, 10)}
          className="mt-14 lg:mt-16 pt-6 border-t border-bronze-line/55 flex flex-wrap items-center justify-between gap-4"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            className="group inline-flex items-center gap-3.5 text-ivory-muted hover:text-parchment transition-colors"
          >
            <span className="relative flex flex-col items-center w-3 h-7" aria-hidden="true">
              <span className="w-px h-5 bg-bronze group-hover:bg-parchment transition-colors" />
              <span className="w-1.5 h-1.5 rotate-45 border-r border-b border-bronze group-hover:border-parchment -mt-1 transition-colors" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.16em]">
              Begin reading · Folio 01
            </span>
          </a>

          <p className="font-mono text-[11px] tracking-[0.14em] text-ivory-dim hidden sm:block">
            Takshashila · Aryabhata · Chola Geometry
          </p>
        </motion.div>
      </div>
    </section>
  );
};
