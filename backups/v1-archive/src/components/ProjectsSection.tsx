import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import {
  ODINEYE_PROJECT,
  VISUAL_FINDER_PROJECT,
  WHISK_FROST_PROJECT,
} from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { WhiskFrostShowcase } from './WhiskFrostShowcase';
import { PipelineDiagram } from './PipelineDiagram';

interface ProjectActionProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

const ProjectAction: React.FC<ProjectActionProps> = ({
  href,
  children,
  variant = 'primary',
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`group inline-flex min-h-[44px] items-center justify-center gap-2 border px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 whitespace-nowrap ${
      variant === 'primary'
        ? 'border-bronze bg-bronze text-charcoal-deep hover:bg-parchment hover:border-parchment'
        : 'border-bronze/65 text-ivory hover:border-parchment hover:text-parchment hover:bg-walnut/50'
    }`}
  >
    {children}
    <ArrowUpRight
      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      strokeWidth={1.7}
      aria-hidden="true"
    />
  </a>
);

const OdinEyeRunePlate: React.FC<{ prefersReducedMotion: boolean | null }> = ({
  prefersReducedMotion,
}) => (
  <svg
    viewBox="0 0 320 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-[300px] h-auto"
    role="img"
    aria-label="Geometric illustration inspired by runes and OdinEye's focus quest theme"
  >
    {/* Outer rune compass ring */}
    <motion.circle
      cx="160"
      cy="140"
      r="112"
      pathLength={1}
      stroke="#A47B4B"
      strokeOpacity="0.4"
      strokeWidth="0.9"
      strokeDasharray={1}
      initial={prefersReducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
      whileInView={{ strokeDashoffset: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    />
    <circle
      cx="160"
      cy="140"
      r="94"
      stroke="#B99A72"
      strokeOpacity="0.32"
      strokeDasharray="2 7"
      strokeWidth="0.8"
    />
    {/* Subtle vertical spear / rune stave */}
    <motion.path
      d="M160 22V258M144 42L160 24L176 42M146 234L160 218L174 234"
      pathLength={1}
      stroke="#B99A72"
      strokeOpacity="0.55"
      strokeWidth="1"
      strokeDasharray={1}
      initial={prefersReducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
      whileInView={{ strokeDashoffset: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    />
    {/* Stylised eye geometry */}
    <motion.path
      d="M54 140C94 86 226 86 266 140C226 194 94 194 54 140Z"
      pathLength={1}
      stroke="#D6C4A1"
      strokeWidth="1.25"
      strokeDasharray={1}
      initial={prefersReducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
      whileInView={{ strokeDashoffset: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    />
    <path
      d="M84 140C114 102 206 102 236 140C206 178 114 178 84 140Z"
      stroke="#A47B4B"
      strokeOpacity="0.7"
      strokeWidth="0.9"
    />
    {/* Central iris rune */}
    <circle cx="160" cy="140" r="34" fill="#211B16" stroke="#B99A72" strokeWidth="1.1" />
    <path
      d="M160 112L182 140L160 168L138 140Z"
      stroke="#D6C4A1"
      strokeOpacity="0.85"
      strokeWidth="0.95"
    />
    <circle cx="160" cy="140" r="4.5" fill="#A47B4B" />
    {/* Subtle cardinal rune ticks */}
    <path d="M34 140H62M258 140H286" stroke="#A47B4B" strokeOpacity="0.5" strokeWidth="0.9" />
    <path d="M126 52L134 62M194 52L186 62M126 228L134 218M194 228L186 218" stroke="#A47B4B" strokeOpacity="0.45" strokeWidth="0.85" />
  </svg>
);

const VisionGridSchematic: React.FC<{ prefersReducedMotion: boolean | null }> = ({
  prefersReducedMotion,
}) => (
  <svg
    viewBox="0 0 340 210"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto"
    role="img"
    aria-label="Conceptual computer vision grid diagram showing bounding frames and feature points"
  >
    {/* Query frame */}
    <motion.rect
      x="18"
      y="32"
      width="108"
      height="136"
      fill="#211B16"
      stroke="#B99A72"
      strokeWidth="1"
      initial={prefersReducedMotion ? undefined : { opacity: 0 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    />
    {/* Query corner reticles */}
    <path d="M26 48V40H34M110 40H118V48M26 152V160H34M110 160H118V152" stroke="#D6C4A1" strokeWidth="1.2" />
    {/* Abstract object contour inside query frame */}
    <path d="M54 134V92C54 78 90 78 90 92V134Z" stroke="#A47B4B" strokeWidth="1" fill="#30251C" />
    <circle cx="66" cy="96" r="2.2" fill="#D6C4A1" />
    <circle cx="80" cy="112" r="2.2" fill="#D6C4A1" />
    <circle cx="60" cy="126" r="2.2" fill="#B99A72" />
    <circle cx="84" cy="128" r="2.2" fill="#B99A72" />
    <text x="72" y="186" textAnchor="middle" fill="#A19178" fontSize="9" fontFamily="JetBrains Mono, monospace">
      QUERY IMAGE
    </text>

    {/* Connecting dashed vector projection lines */}
    <motion.path
      d="M126 78L192 58M126 102L192 102M126 126L192 146"
      stroke="#A47B4B"
      strokeOpacity="0.55"
      strokeDasharray="3 4"
      strokeWidth="0.9"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, strokeDashoffset: 14 }}
      whileInView={{ opacity: 1, strokeDashoffset: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.85, delay: 0.2 }}
    />

    {/* Candidate grid cells */}
    {[
      { y: 32, active: true, label: 'CAND. A' },
      { y: 80, active: false, label: 'CAND. B' },
      { y: 128, active: false, label: 'CAND. C' },
    ].map((cell) => (
      <g key={cell.label}>
        <rect
          x="194"
          y={cell.y}
          width="126"
          height="40"
          fill={cell.active ? '#30251C' : '#211B16'}
          stroke={cell.active ? '#D6C4A1' : '#4D3C2B'}
          strokeDasharray={cell.active ? undefined : '3 3'}
          strokeWidth="0.9"
        />
        <rect x="206" y={cell.y + 10} width="20" height="20" stroke="#A47B4B" strokeWidth="0.8" fill="#191410" />
        <line x1="238" y1={cell.y + 15} x2="296" y2={cell.y + 15} stroke="#B99A72" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="238" y1={cell.y + 25} x2="278" y2={cell.y + 25} stroke="#7E5E38" strokeOpacity="0.55" strokeWidth="1" />
      </g>
    ))}
    <text x="257" y="186" textAnchor="middle" fill="#A19178" fontSize="9" fontFamily="JetBrains Mono, monospace">
      PLANNED COMPARISON
    </text>
  </svg>
);

export const ProjectsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const revealSide = (x: number, delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, x, y: 8 },
          whileInView: { opacity: 1, x: 0, y: 0 },
          viewport: { once: true, amount: 0.14 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="projects" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="archive-rule mb-16 sm:mb-20" aria-hidden="true" />

        <SectionHeading
          number="03"
          eyebrow="Projects"
          title="Works of Creation"
          subtitle="Every project is an experiment in turning an idea into something tangible."
        />

        <div className="mt-16 sm:mt-20 space-y-24 sm:space-y-28">
          {/* ============================================================== */}
          {/* PROJECT 01 — ODINEYE (Norse-inspired editorial plate, left visual) */}
          {/* ============================================================== */}
          <article className="group border-t border-bronze/65 pt-10 sm:pt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-7 border-b border-bronze-line/65">
              <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
                <span className="font-serif text-[32px] leading-none text-parchment tabular-nums">
                  {ODINEYE_PROJECT.number}
                </span>
                <span className="text-bronze-line" aria-hidden="true">
                  /
                </span>
                <p className="font-mono text-[11px] tracking-[0.12em] text-sandstone">
                  {ODINEYE_PROJECT.category}
                </p>
              </div>
              <p className="font-mono text-[11px] tracking-[0.08em] text-ivory-dim">
                {ODINEYE_PROJECT.technologies.join(' · ')}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left: Subtle Norse rune-eye plate */}
              <motion.div {...revealSide(-16)} className="lg:col-span-5">
                <div className="chola-frame border border-bronze-line/85 bg-charcoal-deep/80 p-8 sm:p-10 flex flex-col items-center justify-center transition-colors duration-300 group-hover:border-bronze/75">
                  <OdinEyeRunePlate prefersReducedMotion={prefersReducedMotion} />
                  <p className="mt-4 font-serif italic text-[14px] text-ivory-dim text-center">
                    Rune &amp; focus motif · illustrative emblem for OdinEye
                  </p>
                </div>
              </motion.div>

              {/* Right: Narrative and features */}
              <motion.div {...revealSide(16, 0.08)} className="lg:col-span-7">
                <h3 className="font-serif text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.06] text-ivory font-medium">
                  {ODINEYE_PROJECT.title}
                </h3>
                <p className="mt-3 font-serif italic text-[22px] sm:text-[26px] text-parchment leading-snug">
                  {ODINEYE_PROJECT.headline}
                </p>
                <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.78] text-ivory-muted max-w-[60ch] font-light">
                  {ODINEYE_PROJECT.description}
                </p>

                <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-bronze-line/65">
                  {ODINEYE_PROJECT.features.map((feature, idx) => (
                    <li
                      key={feature.title}
                      className="py-3.5 border-b border-bronze-line/50"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[10px] text-bronze-bright tabular-nums">
                          0{idx + 1}
                        </span>
                        <h4 className="text-[14.5px] font-medium text-ivory">
                          {feature.title}
                        </h4>
                      </div>
                      <p className="mt-1 pl-6 text-[13.5px] leading-relaxed text-ivory-dim">
                        {feature.description}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <ProjectAction href={ODINEYE_PROJECT.liveUrl}>
                    Live Demo
                  </ProjectAction>
                  <ProjectAction href={ODINEYE_PROJECT.githubUrl} variant="secondary">
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub
                  </ProjectAction>
                </div>
              </motion.div>
            </div>
          </article>

          {/* ============================================================== */}
          {/* PROJECT 02 — WHISK & FROST (Flagship interactive cake builder) */}
          {/* ============================================================== */}
          <article className="group border-t border-bronze/65 pt-10 sm:pt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-7 border-b border-bronze-line/65">
              <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
                <span className="font-serif text-[32px] leading-none text-parchment tabular-nums">
                  {WHISK_FROST_PROJECT.number}
                </span>
                <span className="text-bronze-line" aria-hidden="true">
                  /
                </span>
                <p className="font-mono text-[11px] tracking-[0.12em] text-sandstone">
                  {WHISK_FROST_PROJECT.category}
                </p>
              </div>
              <p className="font-mono text-[11px] tracking-[0.08em] text-ivory-dim">
                {WHISK_FROST_PROJECT.technologies.join(' · ')}
              </p>
            </div>

            {/* Editorial narrative header split */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <motion.div {...revealSide(-14)} className="lg:col-span-7">
                <h3 className="font-serif text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.06] text-ivory font-medium">
                  {WHISK_FROST_PROJECT.title}
                </h3>
                <p className="mt-3 font-serif italic text-[22px] sm:text-[26px] text-parchment leading-snug">
                  {WHISK_FROST_PROJECT.headline}
                </p>
                <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.78] text-ivory-muted max-w-[62ch] font-light">
                  {WHISK_FROST_PROJECT.description}
                </p>
              </motion.div>

              <motion.div
                {...revealSide(14, 0.08)}
                className="lg:col-span-5 border border-bronze/55 bg-walnut/50 p-6"
              >
                <p className="font-mono text-[10px] tracking-[0.14em] text-sandstone">
                  Custom Creation vs Ready-Made Catalogue
                </p>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-ivory/90">
                  {WHISK_FROST_PROJECT.distinction}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <ProjectAction href={WHISK_FROST_PROJECT.liveUrl}>
                    Live Demo
                  </ProjectAction>
                  <ProjectAction href={WHISK_FROST_PROJECT.githubUrl} variant="secondary">
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub
                  </ProjectAction>
                </div>
              </motion.div>
            </div>

            {/* Central highlight: Interactive illustrative Custom Cake Builder */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10"
            >
              <WhiskFrostShowcase />
            </motion.div>

            {/* 6 core features laid out in a refined 3-column hairline grid */}
            <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-9 border-t border-bronze-line/65">
              {WHISK_FROST_PROJECT.features.map((feature, idx) => (
                <li
                  key={feature.title}
                  className="py-5 border-b border-bronze-line/50"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[10px] text-bronze-bright tabular-nums">
                      0{idx + 1}
                    </span>
                    <h4 className="font-serif text-[20px] leading-snug text-ivory">
                      {feature.title}
                    </h4>
                  </div>
                  <p className="mt-2 pl-6 text-[14px] leading-relaxed text-ivory-muted font-light">
                    {feature.description}
                  </p>
                </li>
              ))}
            </ul>
          </article>

          {/* ============================================================== */}
          {/* PROJECT 03 — VISUAL SIMILAR PRODUCT FINDER (Research record)   */}
          {/* ============================================================== */}
          <article className="border-t border-bronze/65 pt-10 sm:pt-12">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-7 border-b border-bronze-line/65">
              <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
                <span className="font-serif text-[32px] leading-none text-parchment tabular-nums">
                  {VISUAL_FINDER_PROJECT.number}
                </span>
                <span className="text-bronze-line" aria-hidden="true">
                  /
                </span>
                <p className="font-mono text-[11px] tracking-[0.12em] text-sandstone">
                  {VISUAL_FINDER_PROJECT.category}
                </p>
              </div>
              <span className="font-mono text-[11px] tracking-[0.14em] text-parchment border border-terracotta-soft bg-terracotta/30 px-3 py-1">
                Status · {VISUAL_FINDER_PROJECT.status}
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div {...revealSide(-14)} className="lg:col-span-7">
                <h3 className="font-serif text-[clamp(2.1rem,3.6vw,3.1rem)] leading-[1.08] text-ivory font-medium">
                  {VISUAL_FINDER_PROJECT.title}
                </h3>
                <p className="mt-3 font-serif italic text-[21px] sm:text-[25px] text-parchment leading-snug">
                  {VISUAL_FINDER_PROJECT.headline}
                </p>
                <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.78] text-ivory-muted max-w-[60ch] font-light">
                  {VISUAL_FINDER_PROJECT.description}
                </p>

                {/* Honest current exploration record */}
                <div className="mt-8 border-t border-bronze-line/65">
                  {VISUAL_FINDER_PROJECT.currentExploration.map((item) => (
                    <div
                      key={item.number}
                      className="grid grid-cols-[auto_1fr] sm:grid-cols-[auto_100px_1fr] gap-3 sm:gap-5 py-4 border-b border-bronze-line/50 items-baseline"
                    >
                      <span className="font-mono text-[11px] text-bronze-bright tabular-nums">
                        {item.number}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.08em] text-sandstone hidden sm:inline">
                        {item.label}
                      </span>
                      <p className="text-[14.5px] text-ivory/90">{item.detail}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-5 font-mono text-[11px] tracking-[0.1em] text-ivory-dim">
                  Tools in use · {VISUAL_FINDER_PROJECT.technologies.join(' · ')}
                </p>
              </motion.div>

              {/* Right: Technical coordinate-grid research schematic */}
              <motion.div {...revealSide(14, 0.08)} className="lg:col-span-5">
                <div className="chola-frame border border-bronze-line/85 bg-charcoal-deep/80 p-6 sm:p-7 coordinate-grid">
                  <div className="flex items-center justify-between text-[10px] font-mono text-ivory-dim pb-3 mb-4 border-b border-bronze-line/60">
                    <span>Research Record · Fig. III</span>
                    <span className="text-terracotta-soft">In Progress</span>
                  </div>
                  <VisionGridSchematic prefersReducedMotion={prefersReducedMotion} />
                </div>
              </motion.div>
            </div>

            {/* Interactive conceptual pipeline integrated cleanly underneath */}
            <div className="mt-10">
              <PipelineDiagram stages={VISUAL_FINDER_PROJECT.pipeline} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
