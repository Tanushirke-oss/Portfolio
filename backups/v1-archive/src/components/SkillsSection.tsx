import React, { useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { SKILL_DETAILS, SKILL_GROUPS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export const SkillsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState<string>('01');
  const [activeSkill, setActiveSkill] = useState<string>('Python');

  const selectedSkill =
    SKILL_DETAILS.find((detail) => detail.name === activeSkill) ?? SKILL_DETAILS[0];

  const handleGroupEnter = (groupNumber: string) => {
    setActiveGroup(groupNumber);
  };

  const handleSkillSelect = (groupNumber: string, skillName: string) => {
    setActiveGroup(groupNumber);
    setActiveSkill(skillName);
  };

  return (
    <section id="skills" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="archive-rule mb-16 sm:mb-20" aria-hidden="true" />

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <SectionHeading
            number="02"
            eyebrow="Skills"
            title="Disciplines of Knowledge"
            subtitle="Structured like a scientific classification chart — select or hover a discipline to inspect its tools and areas of practice."
          />

          <p className="font-mono text-[11px] tracking-[0.1em] text-ivory-dim max-w-xs lg:text-right">
            Grouped by discipline without percentage bars or arbitrary ratings.
          </p>
        </div>

        {/* Interactive Knowledge Map: connected 2x2 architectural chart with subtle central SVG nexus */}
        <div className="relative">
          {/* Fine connecting axis lines visible on desktop */}
          <div
            className="pointer-events-none hidden lg:block absolute inset-0"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
              className="w-full h-full"
              fill="none"
            >
              <motion.line
                x1="500"
                y1="20"
                x2="500"
                y2="480"
                pathLength={1}
                stroke="#A47B4B"
                strokeOpacity="0.28"
                strokeWidth="1"
                strokeDasharray={1}
                initial={prefersReducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
                whileInView={{ strokeDashoffset: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.line
                x1="20"
                y1="250"
                x2="980"
                y2="250"
                pathLength={1}
                stroke="#A47B4B"
                strokeOpacity="0.28"
                strokeWidth="1"
                strokeDasharray={1}
                initial={prefersReducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
                whileInView={{ strokeDashoffset: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.0, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            {/* Central brass nexus compass diamond */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-charcoal border border-bronze/75 rotate-45 flex items-center justify-center">
              <div className="w-3 h-3 border border-parchment/75" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 border border-bronze-line/75 bg-walnut/35">
            {SKILL_GROUPS.map((group, idx) => {
              const isGroupActive = activeGroup === group.number;
              const borderClasses =
                idx === 0
                  ? 'border-b lg:border-r border-bronze-line/70'
                  : idx === 1
                    ? 'border-b border-bronze-line/70'
                    : idx === 2
                      ? 'border-b lg:border-b-0 lg:border-r border-bronze-line/70'
                      : '';

              return (
                <motion.div
                  key={group.number}
                  onMouseEnter={() => handleGroupEnter(group.number)}
                  onFocus={() => handleGroupEnter(group.number)}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative p-7 sm:p-9 lg:p-11 transition-colors duration-300 ${borderClasses} ${
                    isGroupActive ? 'bg-walnut/75' : 'bg-transparent hover:bg-walnut/50'
                  }`}
                >
                  {/* Numbered discipline marker */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.16em] text-sandstone tabular-nums">
                        Discipline {group.number}
                      </p>
                      <h3
                        className={`mt-2 font-serif text-[27px] sm:text-[30px] leading-tight transition-colors duration-200 ${
                          isGroupActive ? 'text-parchment' : 'text-ivory'
                        }`}
                      >
                        {group.title}
                      </h3>
                    </div>
                    <span
                      className={`mt-1.5 inline-block w-2 h-2 rotate-45 border transition-colors duration-200 shrink-0 ${
                        isGroupActive ? 'border-parchment bg-bronze' : 'border-bronze-line'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-ivory-muted max-w-md">
                    {group.disciplineNote}
                  </p>

                  {/* Interactive skill index items (clean editorial buttons, zero pill capsules) */}
                  <div className="mt-7 pt-5 border-t border-bronze-line/55 flex flex-wrap gap-x-2 gap-y-2.5">
                    {group.items.map((item) => {
                      const isSelected = activeSkill === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => handleSkillSelect(group.number, item)}
                          onMouseEnter={() => handleSkillSelect(group.number, item)}
                          aria-pressed={isSelected}
                          className={`group/skill min-h-[40px] px-4 py-2 border text-[13.5px] transition-colors duration-200 text-left ${
                            isSelected
                              ? 'border-parchment bg-bronze text-charcoal-deep font-medium'
                              : isGroupActive
                                ? 'border-bronze/65 bg-charcoal-deep/65 text-ivory hover:border-parchment hover:text-parchment'
                                : 'border-bronze-line/80 bg-charcoal/55 text-ivory-muted hover:border-bronze hover:text-ivory'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Selected annotation ledger below the knowledge map */}
        <div
          className="mt-6 border border-bronze-line/75 bg-charcoal-deep/80 px-6 sm:px-8 py-6"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSkill.name}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-[10px] tracking-[0.14em] text-sandstone">
                  Selected Entry · {selectedSkill.group}
                </p>
                <p className="mt-1.5 font-serif text-[24px] leading-snug text-parchment">
                  {selectedSkill.name}
                </p>
              </div>
              <div className="md:col-span-8 md:border-l md:border-bronze-line/65 md:pl-8">
                <p className="text-[15px] leading-relaxed text-ivory/90 font-light">
                  {selectedSkill.description}
                </p>
                {selectedSkill.project && (
                  <p className="mt-2 font-mono text-[11px] tracking-[0.08em] text-sandstone">
                    Applied in · {selectedSkill.project}
                  </p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
