import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EXPLORATION_CONTENT } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { LotusDivider } from './OrnamentMotifs';

const JournalGeometryPlate: React.FC<{ prefersReducedMotion: boolean | null }> = ({
  prefersReducedMotion,
}) => (
  <svg
    viewBox="0 0 280 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto"
    aria-hidden="true"
  >
    <motion.path
      d="M24 156A116 116 0 0 1 256 156"
      pathLength={1}
      stroke="#8F2D22"
      strokeOpacity="0.65"
      strokeWidth="1.2"
      strokeDasharray={1}
      initial={prefersReducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
      whileInView={{ strokeDashoffset: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
    />
    <path
      d="M60 156A80 80 0 0 1 220 156"
      stroke="#9D6F22"
      strokeOpacity="0.65"
      strokeDasharray="3 5"
      strokeWidth="1"
    />
    <path
      d="M96 156A44 44 0 0 1 184 156"
      stroke="#152E3C"
      strokeOpacity="0.55"
      strokeWidth="1"
    />
    <line x1="12" y1="156" x2="268" y2="156" stroke="#9D6F22" strokeWidth="1.2" />
    <line x1="140" y1="156" x2="140" y2="22" stroke="#9D6F22" strokeOpacity="0.45" strokeWidth="0.9" />
    <line x1="140" y1="156" x2="60" y2="76" stroke="#8F2D22" strokeOpacity="0.4" strokeWidth="0.9" />
    <line x1="140" y1="156" x2="220" y2="76" stroke="#8F2D22" strokeOpacity="0.4" strokeWidth="0.9" />
    <circle cx="140" cy="40" r="3.5" fill="#8F2D22" />
    <circle cx="84" cy="100" r="2.5" fill="#9D6F22" />
    <circle cx="196" cy="100" r="2.5" fill="#9D6F22" />
    <circle cx="140" cy="156" r="4" fill="#F3E6CE" stroke="#152E3C" strokeWidth="1.5" />
  </svg>
);

export const ExplorationSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="exploration"
      className="relative py-24 sm:py-32 bg-sand-deep/65 text-kajal border-t border-brass-line scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <LotusDivider tone="light" className="mb-14 sm:mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              number={EXPLORATION_CONTENT.sectionNumber}
              eyebrow={EXPLORATION_CONTENT.eyebrow}
              title={EXPLORATION_CONTENT.title}
              subtitle={EXPLORATION_CONTENT.subtitle}
              tone="light"
            />

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-9 temple-frame border border-brass bg-sand-light p-6 sm:p-7 folio-shadow"
            >
              <JournalGeometryPlate prefersReducedMotion={prefersReducedMotion} />
              <p className="mt-3 pt-3 border-t border-brass-line font-serif italic text-[15px] text-clay text-center">
                Inspired by astronomical arcs — study notes growing step by step
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-7 border-t-2 border-sindoor/75 talapatra-lines bg-sand-light/70 px-6 sm:px-8 border-x border-b border-brass-line">
            {EXPLORATION_CONTENT.entries.map((entry, idx) => (
              <motion.article
                key={entry.number}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group py-7 border-b last:border-b-0 border-brass-line/85 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5"
              >
                <div className="sm:col-span-2">
                  <span className="font-serif text-[28px] leading-none font-semibold text-sindoor">
                    {entry.number}.
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-[27px] leading-tight font-semibold text-kajal group-hover:text-sindoor transition-colors">
                      {entry.title}
                    </h3>
                    <p className="font-mono text-[11px] tracking-[0.08em] text-brass font-medium">
                      {entry.focus}
                    </p>
                  </div>
                  <p className="mt-2.5 text-[15px] leading-[1.72] text-clay max-w-[58ch]">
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
