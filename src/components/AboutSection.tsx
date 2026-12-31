import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ABOUT_CONTENT } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { LotusDivider } from './OrnamentMotifs';
import palmLeafImg from '../assets/images/palm_leaf_parchment_1798744702904.jpg';
import cholaReliefImg from '../assets/images/chola_lotus_relief_1798744703739.jpg';

const CholaElevationDrawing: React.FC<{ prefersReducedMotion: boolean | null }> = ({
  prefersReducedMotion,
}) => (
  <svg
    viewBox="0 0 360 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto"
    aria-hidden="true"
  >
    <motion.line
      x1="12"
      y1="96"
      x2="348"
      y2="96"
      pathLength={1}
      stroke="#8F2D22"
      strokeOpacity="0.7"
      strokeWidth="1"
      strokeDasharray={1}
      initial={prefersReducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
      whileInView={{ strokeDashoffset: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    />
    <motion.path
      d="M48 96V84H312V96M72 84V70H288V84M100 70V56H260V70M126 56V42H234V56M150 42V30H210V42M167 30V18H193V30M180 18V7"
      pathLength={1}
      stroke="#9D6F22"
      strokeWidth="1.15"
      strokeDasharray={1}
      initial={prefersReducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
      whileInView={{ strokeDashoffset: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.2, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
    />
    <line
      x1="180"
      y1="3"
      x2="180"
      y2="104"
      stroke="#8F2D22"
      strokeOpacity="0.35"
      strokeDasharray="2 5"
      strokeWidth="0.8"
    />
    <circle cx="180" cy="7" r="2.6" fill="#8F2D22" />
  </svg>
);

export const AboutSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const friezeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: friezeProgress } = useScroll({
    target: friezeRef,
    offset: ['start end', 'end start'],
  });
  const friezeX = useTransform(friezeProgress, [0, 1], ['-3%', '3%']);
  const friezeScale = useTransform(friezeProgress, [0, 0.5, 1], [1.08, 1.03, 1.08]);

  return (
    <section id="about" className="relative pt-20 sm:pt-28 bg-sand text-kajal scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24">
        <LotusDivider tone="light" className="mb-14 sm:mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Scholar introduction */}
          <div className="lg:col-span-7">
            <SectionHeading
              number={ABOUT_CONTENT.sectionNumber}
              eyebrow={ABOUT_CONTENT.eyebrow}
              title={ABOUT_CONTENT.title}
              tone="light"
            />

            <div className="mt-8 pt-7 border-t border-brass-line space-y-5 max-w-[64ch]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={
                    index === 0
                      ? 'font-serif text-[23px] sm:text-[27px] leading-[1.42] text-kajal font-medium first-letter:text-[3.4rem] first-letter:leading-[0.82] first-letter:font-serif first-letter:font-semibold first-letter:text-sindoor first-letter:float-left first-letter:mr-3 first-letter:mt-1'
                      : 'text-[15.5px] sm:text-[16.5px] leading-[1.78] text-clay'
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>

          {/* Right column: Authentic Tālapatra Palm-Leaf Manuscript Record */}
          <motion.aside
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:mt-10"
          >
            <div className="relative overflow-hidden temple-frame border border-brass bg-sand-light folio-shadow">
              {/* Subtle authentic palm-leaf parchment texture background */}
              <img
                src={palmLeafImg}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-22 mix-blend-multiply"
              />
              <div className="relative p-7 sm:p-9 talapatra-lines">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-brass">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-sindoor font-medium">
                    {ABOUT_CONTENT.folio.heading}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.12em] text-brass tabular-nums">
                    {ABOUT_CONTENT.folio.period}
                  </span>
                </div>

                <dl className="divide-y divide-brass-line/80">
                  <div className="py-5">
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-clay-muted">
                      Institution
                    </dt>
                    <dd className="mt-1.5 font-serif text-[26px] leading-snug font-semibold text-kajal">
                      {ABOUT_CONTENT.folio.institution}
                    </dd>
                  </div>

                  <div className="py-5 grid grid-cols-2 gap-4">
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.14em] text-clay-muted">
                        Discipline
                      </dt>
                      <dd className="mt-1.5 text-[15px] font-medium text-kajal">
                        {ABOUT_CONTENT.folio.programme}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.14em] text-clay-muted">
                        Study Period
                      </dt>
                      <dd className="mt-1.5 text-[15px] font-medium text-kajal tabular-nums">
                        {ABOUT_CONTENT.folio.period}
                      </dd>
                    </div>
                  </div>

                  <div className="py-5">
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-clay-muted">
                      Areas of Interest
                    </dt>
                    <dd className="mt-1.5 text-[14.5px] leading-relaxed text-kajal-soft">
                      {ABOUT_CONTENT.folio.focus}
                    </dd>
                  </div>

                  <div className="py-5">
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-clay-muted">
                      Approach
                    </dt>
                    <dd className="mt-1.5 text-[14.5px] leading-relaxed text-clay">
                      {ABOUT_CONTENT.folio.approach}
                    </dd>
                  </div>
                </dl>

                <div className="pt-4 border-t border-brass-line">
                  <CholaElevationDrawing prefersReducedMotion={prefersReducedMotion} />
                  <p className="mt-1.5 font-serif italic text-[13.5px] text-clay text-center">
                    Geometric proportion study inspired by Chola temple towers
                  </p>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>

      {/* Full-width carved Chola sandstone lotus frieze with gentle scroll parallax */}
      <div
        ref={friezeRef}
        className="relative h-24 sm:h-32 overflow-hidden border-y-2 border-haldi/70 bg-indigo-deep"
      >
        <motion.img
          src={cholaReliefImg}
          alt="Carved red sandstone and bronze lotus rosette architectural frieze"
          style={prefersReducedMotion ? undefined : { x: friezeX, scale: friezeScale }}
          className="w-full h-full object-cover object-center opacity-85"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-indigo-deep/75 via-transparent to-indigo-deep/75"
          aria-hidden="true"
        />
      </div>
    </section>
  );
};
