import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EXPLORATION_CONTENT } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const JournalGeometryPlate: React.FC<{ prefersReducedMotion: boolean | null }> = ({
  prefersReducedMotion,
}) => (
  <svg
    viewBox="0 0 280 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto"
    aria-hidden="true"
  >
    {/* Subtle concentric study arcs */}
    <motion.path
      d="M28 172A112 112 0 0 1 252 172"
      pathLength={1}
      stroke="#A47B4B"
      strokeOpacity="0.45"
      strokeWidth="0.9"
      strokeDasharray={1}
      initial={prefersReducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
      whileInView={{ strokeDashoffset: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
    />
    <path
      d="M64 172A76 76 0 0 1 216 172"
      stroke="#B99A72"
      strokeOpacity="0.35"
      strokeDasharray="2 5"
      strokeWidth="0.8"
    />
    <path
      d="M98 172A42 42 0 0 1 182 172"
      stroke="#A47B4B"
      strokeOpacity="0.4"
      strokeWidth="0.8"
    />
    {/* Datum and radial angle lines */}
    <line x1="14" y1="172" x2="266" y2="172" stroke="#A47B4B" strokeOpacity="0.55" strokeWidth="0.9" />
    <line x1="140" y1="172" x2="140" y2="28" stroke="#A47B4B" strokeOpacity="0.3" strokeWidth="0.8" />
    <line x1="140" y1="172" x2="62" y2="94" stroke="#B99A72" strokeOpacity="0.28" strokeWidth="0.75" />
    <line x1="140" y1="172" x2="218" y2="94" stroke="#B99A72" strokeOpacity="0.28" strokeWidth="0.75" />
    <circle cx="140" cy="60" r="3" fill="#B99A72" fillOpacity="0.75" />
    <circle cx="86" cy="118" r="2.2" fill="#A47B4B" fillOpacity="0.65" />
    <circle cx="194" cy="118" r="2.2" fill="#A47B4B" fillOpacity="0.65" />
    <circle cx="140" cy="172" r="3.5" fill="#211B16" stroke="#D6C4A1" strokeWidth="1" />
  </svg>
);

export const ExplorationSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="exploration" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="archive-rule mb-16 sm:mb-20" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left rail: heading & geometric study note */}
          <div className="lg:col-span-5">
            <SectionHeading
              number={EXPLORATION_CONTENT.sectionNumber}
              eyebrow={EXPLORATION_CONTENT.eyebrow}
              title={EXPLORATION_CONTENT.title}
              subtitle={EXPLORATION_CONTENT.subtitle}
            />

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mt-10 border border-bronze-line/75 bg-walnut/40 p-6 sm:p-7"
            >
              <JournalGeometryPlate prefersReducedMotion={prefersReducedMotion} />
              <p className="mt-3 pt-3 border-t border-bronze-line/55 font-serif italic text-[14.5px] text-ivory-muted text-center">
                Ongoing study notes · each area develops through reading, small tests and project builds
              </p>
            </motion.div>
          </div>

          {/* Right column: Research journal entries */}
          <div className="lg:col-span-7 border-t border-bronze/60">
            {EXPLORATION_CONTENT.entries.map((entry, idx) => (
              <motion.article
                key={entry.number}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group py-7 sm:py-8 border-b border-bronze-line/65 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 transition-colors hover:border-bronze/75"
              >
                <div className="sm:col-span-2">
                  <span className="font-serif text-[26px] leading-none text-bronze-bright group-hover:text-parchment transition-colors">
                    {entry.number}.
                  </span>
                </div>

                <div className="sm:col-span-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-[26px] sm:text-[28px] leading-tight text-ivory group-hover:text-parchment transition-colors">
                      {entry.title}
                    </h3>
                    <p className="font-mono text-[11px] tracking-[0.08em] text-sandstone">
                      {entry.focus}
                    </p>
                  </div>
                  <p className="mt-3 text-[15px] leading-[1.72] text-ivory-muted font-light max-w-[58ch]">
                    {entry.note}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
