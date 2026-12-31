import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_CONTENT } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const CholaElevationDrawing: React.FC<{ prefersReducedMotion: boolean | null }> = ({
  prefersReducedMotion,
}) => (
  <svg
    viewBox="0 0 360 116"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto"
    aria-hidden="true"
  >
    {/* Ground datum line */}
    <motion.line
      x1="12"
      y1="100"
      x2="348"
      y2="100"
      pathLength={1}
      stroke="#A47B4B"
      strokeOpacity="0.55"
      strokeWidth="0.9"
      strokeDasharray={1}
      initial={prefersReducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
      whileInView={{ strokeDashoffset: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    />
    {/* Stepped plinth and tiered vimana-inspired geometric abstraction */}
    <motion.path
      d="M54 100V88H306V100M76 88V74H284V88M104 74V60H256V74M128 60V46H232V60M150 46V33H210V46M167 33V21H193V33M180 21V9"
      pathLength={1}
      stroke="#B99A72"
      strokeOpacity="0.55"
      strokeWidth="0.85"
      strokeDasharray={1}
      initial={prefersReducedMotion ? { strokeDashoffset: 0, opacity: 1 } : { strokeDashoffset: 1, opacity: 0.25 }}
      whileInView={{ strokeDashoffset: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.25, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    />
    {/* Vertical symmetry axis */}
    <line
      x1="180"
      y1="4"
      x2="180"
      y2="108"
      stroke="#A47B4B"
      strokeOpacity="0.28"
      strokeDasharray="2 5"
      strokeWidth="0.75"
    />
    {/* Subtle stone proportion notches */}
    {[104, 150, 210, 256].map((x) => (
      <line
        key={x}
        x1={x}
        y1="88"
        x2={x}
        y2="100"
        stroke="#A47B4B"
        strokeOpacity="0.32"
        strokeWidth="0.7"
      />
    ))}
    <circle cx="180" cy="8" r="2.2" fill="#B99A72" fillOpacity="0.7" />
  </svg>
);

export const AboutSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="archive-rule mb-16 sm:mb-20" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Editorial narrative */}
          <div className="lg:col-span-7">
            <SectionHeading
              number={ABOUT_CONTENT.sectionNumber}
              eyebrow={ABOUT_CONTENT.eyebrow}
              title={ABOUT_CONTENT.title}
            />

            <div className="mt-9 pt-8 border-t border-bronze-line/60 space-y-5 max-w-[65ch]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={
                    index === 0
                      ? 'font-serif text-[22px] sm:text-[26px] leading-[1.48] text-ivory font-normal first-letter:text-[3.1rem] first-letter:leading-[0.85] first-letter:font-serif first-letter:text-parchment first-letter:float-left first-letter:mr-2.5 first-letter:mt-1'
                      : 'text-[15px] sm:text-[16.5px] leading-[1.78] text-ivory-muted font-light'
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>

          {/* Right column: Manuscript-inspired Scholar Record folio */}
          <motion.aside
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:mt-14"
          >
            <div className="chola-frame border border-bronze/60 manuscript-surface palm-leaf-lines p-7 sm:p-9">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-bronze-line/80">
                <span className="font-mono text-[11px] tracking-[0.14em] text-sandstone">
                  {ABOUT_CONTENT.folio.heading}
                </span>
                <span className="font-mono text-[11px] tracking-[0.12em] text-ivory-dim tabular-nums">
                  {ABOUT_CONTENT.folio.period}
                </span>
              </div>

              <dl className="divide-y divide-bronze-line/55">
                <div className="py-5">
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-ivory-dim">
                    Institution
                  </dt>
                  <dd className="mt-1.5 font-serif text-[25px] leading-snug text-ivory">
                    {ABOUT_CONTENT.folio.institution}
                  </dd>
                </div>

                <div className="py-5 grid grid-cols-2 gap-4">
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-ivory-dim">
                      Discipline
                    </dt>
                    <dd className="mt-1.5 text-[15px] text-parchment">
                      {ABOUT_CONTENT.folio.programme}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-ivory-dim">
                      Study Period
                    </dt>
                    <dd className="mt-1.5 text-[15px] text-parchment tabular-nums">
                      {ABOUT_CONTENT.folio.period}
                    </dd>
                  </div>
                </div>

                <div className="py-5">
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-ivory-dim">
                    Areas of Interest
                  </dt>
                  <dd className="mt-1.5 text-[14.5px] leading-relaxed text-ivory/90">
                    {ABOUT_CONTENT.folio.focus}
                  </dd>
                </div>

                <div className="py-5">
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-ivory-dim">
                    Approach
                  </dt>
                  <dd className="mt-1.5 text-[14.5px] leading-relaxed text-ivory-muted">
                    {ABOUT_CONTENT.folio.approach}
                  </dd>
                </div>
              </dl>

              {/* Subtle architectural elevation line drawing */}
              <div className="pt-4 border-t border-bronze-line/65">
                <CholaElevationDrawing prefersReducedMotion={prefersReducedMotion} />
                <p className="mt-2 font-serif italic text-[13px] text-ivory-dim text-center">
                  Proportion study · inspired by stepped temple geometry
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};
