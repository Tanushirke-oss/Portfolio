import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EXPLORATION_CONTENT } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { PipelineDiagram } from './PipelineDiagram';

export const ExplorationSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="exploration" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="engraved-rule mb-20 sm:mb-24" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left column: section title & ongoing interests */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={EXPLORATION_CONTENT.eyebrow}
              title={EXPLORATION_CONTENT.title}
              subtitle="I’m learning these areas through study and hands-on project work."
            />

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-10"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-soft/90 mb-4">
                Current Technical Interests
              </p>
              <ul className="border-t border-gold-line/55">
                {EXPLORATION_CONTENT.interests.map((interest, idx) => (
                  <motion.li
                    key={interest}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, x: -8 }}
                    whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.7 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="group flex items-center justify-between py-3.5 border-b border-gold-line/40 text-sm sm:text-base text-ivory/90 transition-colors hover:text-gold-soft"
                  >
                    <span>{interest}</span>
                    <span className="font-mono text-[10px] text-ivory-dim transition-colors group-hover:text-gold">0{idx + 1}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right column: in-progress project brief */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, x: 12 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="lg:col-span-7 plate-corners border border-gold-line/75 bg-stone-900/75 p-7 sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-gold-line/50">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory-dim">
                Current Project · In Progress
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 border border-copper/75 bg-copper/15 font-mono text-[10px] tracking-[0.2em] uppercase text-gold-soft">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" />
                {EXPLORATION_CONTENT.project.status}
              </span>
            </div>

            <h3 className="mt-6 font-serif text-3xl sm:text-[34px] leading-snug text-ivory">
              {EXPLORATION_CONTENT.project.title}
            </h3>

            <p className="mt-4 text-base sm:text-[17px] leading-[1.78] text-ivory-muted font-light">
              {EXPLORATION_CONTENT.project.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              {EXPLORATION_CONTENT.project.confirmedTools.map((tool) => (
                <span
                  key={tool}
                  className="px-3.5 py-1.5 border border-gold-line/80 bg-obsidian/70 font-mono text-[11px] tracking-[0.12em] text-ivory/90"
                >
                  {tool}
                </span>
              ))}
              <span className="px-3.5 py-1.5 border border-dashed border-gold-line/70 font-mono text-[11px] tracking-[0.12em] text-ivory-dim">
                {EXPLORATION_CONTENT.project.plannedConcept}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Full-width conceptual pipeline schematic */}
        <PipelineDiagram stages={EXPLORATION_CONTENT.pipeline} />
      </div>
    </section>
  );
};
