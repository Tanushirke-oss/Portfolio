import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SKILL_DETAILS, SKILL_GROUPS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export const SkillsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeSkill, setActiveSkill] = useState('Python');
  const selected = SKILL_DETAILS.find((skill) => skill.name === activeSkill) ?? SKILL_DETAILS[0];

  return (
    <section id="skills" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="engraved-rule mb-20 sm:mb-24" aria-hidden="true" />

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Skills"
            title="Technical Skills"
            subtitle="A snapshot of the technologies I use and the areas I’m still learning."
          />
        </div>

        {/* Skills are grouped by discipline without proficiency rankings. */}
        <div className="border-t border-gold-line/70">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.code}
              initial={prefersReducedMotion ? undefined : {
                opacity: 0,
                x: idx % 2 === 0 ? -10 : 10,
              }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 py-9 sm:py-11 border-b border-gold-line/55 hover:border-gold/60 transition-colors duration-300"
            >
              {/* Index & title */}
              <div className="lg:col-span-5 flex items-start gap-5">
                <span className="font-mono text-[11px] tracking-[0.2em] text-gold/80 pt-1.5 shrink-0 transition-colors group-hover:text-gold-soft">
                  {group.code}
                </span>
                <div>
                  <h3 className="font-serif text-2xl sm:text-[28px] leading-tight text-ivory group-hover:text-gold-soft transition-colors duration-300">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ivory-dim">{group.subtitle}</p>
                </div>
              </div>

              {/* Interactive technical entries */}
              <div className="lg:col-span-7 flex flex-wrap items-center gap-3 lg:pl-4">
                {group.items.map((item) => (
                  <motion.button
                    key={item}
                    type="button"
                    onClick={() => setActiveSkill(item)}
                    aria-pressed={activeSkill === item}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    className={`inline-flex items-center gap-2.5 px-4 py-2.5 border text-sm transition-all duration-250 ${
                      activeSkill === item
                        ? 'border-gold bg-gold text-obsidian'
                        : 'border-gold-line/65 bg-stone-900/65 text-ivory/90 hover:border-gold'
                    }`}
                  >
                    <span
                      className={`inline-block w-1.5 h-1.5 rotate-45 border ${activeSkill === item ? 'border-obsidian' : 'border-gold/75'}`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          key={selected.name}
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          className="mt-7 grid grid-cols-1 sm:grid-cols-12 gap-5 border-l border-gold/70 pl-5 sm:pl-7 py-2"
          aria-live="polite"
        >
          <div className="sm:col-span-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-soft">Selected Study</span>
            <p className="mt-2 font-serif text-xl text-ivory">{selected.name}</p>
          </div>
          <div className="sm:col-span-9">
            <p className="text-sm sm:text-base leading-relaxed text-ivory-muted">{selected.description}</p>
            {selected.project && (
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-gold/85">
                Related: {selected.project}
              </p>
            )}
          </div>
        </motion.div>

        <p className="mt-7 font-mono text-[10px] tracking-[0.16em] uppercase text-ivory-dim/85">
          Note: Listed by domain without percentage proficiency bars — reflecting areas of ongoing study and project practice.
        </p>
      </div>
    </section>
  );
};
