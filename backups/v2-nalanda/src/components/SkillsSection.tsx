import React, { useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { SKILL_DETAILS, SKILL_GROUPS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import copperImg from '../assets/images/tamrapatra_copper_surface_1798744701684.jpg';

const QUADRANT_ANGLES: Record<string, number> = {
  '01': -45,
  '02': 45,
  '03': -135,
  '04': 135,
};

export const SkillsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState<string>('01');
  const [activeSkill, setActiveSkill] = useState<string>('Python');

  const selectedSkill =
    SKILL_DETAILS.find((detail) => detail.name === activeSkill) ?? SKILL_DETAILS[0];

  const handleSkillSelect = (groupNumber: string, skillName: string) => {
    setActiveGroup(groupNumber);
    setActiveSkill(skillName);
  };

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 bg-indigo text-ivory overflow-hidden scroll-mt-16"
    >
      {/* Subtle hammered copper & indigo patina texture */}
      <img
        src={copperImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.12] mix-blend-luminosity"
      />
      <div
        className="pointer-events-none absolute inset-0 yantra-grid opacity-75"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <SectionHeading
            number="02"
            eyebrow="Skills"
            title="Disciplines of Knowledge"
            subtitle="Structured as a four-quadrant Yantra chart inspired by ancient Indian astronomical instruments. Hover or tap any discipline to turn the dial and inspect its tools."
            tone="dark"
          />

          <p className="font-mono text-[11px] tracking-[0.1em] text-haldi-soft/85 max-w-xs lg:text-right">
            Listed by discipline — no arbitrary percentage bars.
          </p>
        </div>

        {/* 4-Quadrant Yantra Map */}
        <div className="relative">
          {/* Central rotating golden compass nexus on desktop */}
          <div
            className="pointer-events-none hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-24 h-24 items-center justify-center rounded-full bg-indigo-deep border-2 border-haldi-bright shadow-2xl"
            aria-hidden="true"
          >
            <svg viewBox="0 0 80 80" className="w-16 h-16" fill="none">
              <circle cx="40" cy="40" r="34" stroke="#DCA948" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 4" />
              <circle cx="40" cy="40" r="22" stroke="#E4BD6F" strokeOpacity="0.55" strokeWidth="1" />
              <motion.g
                animate={{ rotate: QUADRANT_ANGLES[activeGroup] ?? -45 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '40px 40px' }}
              >
                {/* Directional needle pointing to active discipline quadrant */}
                <polygon points="40,7 45,38 40,34 35,38" fill="#DCA948" />
                <polygon points="40,73 43,43 40,46 37,43" fill="#A83226" />
              </motion.g>
              <circle cx="40" cy="40" r="4.5" fill="#F5EBD6" />
            </svg>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 border border-haldi/55 bg-indigo-deep/75 backdrop-blur-sm indigo-shadow">
            {SKILL_GROUPS.map((group, idx) => {
              const isGroupActive = activeGroup === group.number;
              const borderClasses =
                idx === 0
                  ? 'border-b lg:border-r border-indigo-line'
                  : idx === 1
                    ? 'border-b border-indigo-line'
                    : idx === 2
                      ? 'border-b lg:border-b-0 lg:border-r border-indigo-line'
                      : '';

              return (
                <motion.div
                  key={group.number}
                  onMouseEnter={() => setActiveGroup(group.number)}
                  onFocus={() => setActiveGroup(group.number)}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`relative p-7 sm:p-9 lg:p-11 transition-colors duration-300 ${borderClasses} ${
                    isGroupActive ? 'bg-indigo-soft/85' : 'hover:bg-indigo-soft/45'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.16em] text-haldi-soft tabular-nums">
                        Quadrant {group.number}
                      </p>
                      <h3
                        className={`mt-1.5 font-serif text-[28px] sm:text-[32px] leading-tight transition-colors ${
                          isGroupActive ? 'text-haldi-soft' : 'text-ivory'
                        }`}
                      >
                        {group.title}
                      </h3>
                    </div>
                    <span
                      className={`mt-2 w-2.5 h-2.5 rotate-45 border transition-colors shrink-0 ${
                        isGroupActive
                          ? 'bg-haldi-bright border-ivory'
                          : 'border-haldi/55 bg-transparent'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-ivory-muted max-w-md font-light">
                    {group.disciplineNote}
                  </p>

                  <div className="mt-7 pt-5 border-t border-indigo-line flex flex-wrap gap-2.5">
                    {group.items.map((item) => {
                      const isSelected = activeSkill === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => handleSkillSelect(group.number, item)}
                          onMouseEnter={() => handleSkillSelect(group.number, item)}
                          aria-pressed={isSelected}
                          className={`min-h-[40px] px-4 py-2 border text-[13.5px] transition-colors duration-200 ${
                            isSelected
                              ? 'border-haldi-bright bg-haldi text-indigo-deep font-semibold'
                              : isGroupActive
                                ? 'border-haldi/65 bg-indigo-deep/80 text-ivory hover:border-haldi-bright hover:text-haldi-soft'
                                : 'border-indigo-line bg-indigo-deep/55 text-ivory-muted hover:border-haldi hover:text-ivory'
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

        {/* Bottom copperplate annotation strip */}
        <div
          className="mt-6 temple-frame temple-frame-gold border border-haldi/55 bg-indigo-deep/90 px-6 sm:px-8 py-6"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSkill.name}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-[10px] tracking-[0.14em] text-haldi-soft">
                  Inscription · {selectedSkill.group}
                </p>
                <p className="mt-1 font-serif text-[26px] leading-snug text-ivory">
                  {selectedSkill.name}
                </p>
              </div>
              <div className="md:col-span-8 md:border-l md:border-indigo-line md:pl-8">
                <p className="text-[15px] leading-relaxed text-ivory/92 font-light">
                  {selectedSkill.description}
                </p>
                {selectedSkill.project && (
                  <p className="mt-2 font-mono text-[11px] tracking-[0.08em] text-haldi-soft">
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
