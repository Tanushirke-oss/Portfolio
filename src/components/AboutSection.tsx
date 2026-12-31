import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_CONTENT } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export const AboutSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="engraved-rule mb-20 sm:mb-24" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Personal introduction */}
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={ABOUT_CONTENT.eyebrow} title={ABOUT_CONTENT.title} />

            <div className="mt-10 pl-0 sm:pl-8 sm:border-l border-gold-line/60 space-y-6">
              {ABOUT_CONTENT.paragraphs.map((para, index) => (
                <motion.p
                  key={index}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: -8 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={
                    index === 0
                      ? 'font-serif text-xl sm:text-2xl leading-[1.6] text-ivory/95 font-normal'
                      : 'text-base sm:text-[17px] leading-[1.8] text-ivory-muted font-light max-w-2xl'
                  }
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </div>

          {/* Education */}
          <motion.aside
            initial={prefersReducedMotion ? undefined : { opacity: 0, x: 16 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:mt-16"
          >
            <div className="border border-gold-line/60 bg-stone-900/50 p-7 sm:p-9">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-gold-line/50">
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-gold-soft">
                  Education
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] text-ivory-dim">
                  {ABOUT_CONTENT.education.period}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-[26px] leading-snug text-ivory">
                  {ABOUT_CONTENT.education.institution}
                </h3>
              </div>

              <div className="mt-5 pt-5 border-t border-gold-line/40">
                <p className="text-sm text-ivory/90">{ABOUT_CONTENT.education.degree}</p>
              </div>
            </div>
          </motion.aside>
        </div>

      </div>
    </section>
  );
};
