import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import {
  EXPLORATION_CONTENT,
  ODINEYE_PROJECT,
  WHISK_FROST_PROJECT,
} from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

interface ProjectLinkProps {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}

interface Feature {
  title: string;
  description: string;
}

const featureListVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055 } },
};

const featureVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const ProjectLink: React.FC<ProjectLinkProps> = ({
  href,
  children,
  secondary = false,
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`group inline-flex min-h-11 items-center justify-center gap-2 border px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-200 ${
      secondary
        ? 'border-gold-line text-ivory hover:border-gold hover:text-gold-soft'
        : 'border-gold bg-gold text-obsidian hover:bg-gold-soft'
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

const Technologies: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ivory-dim">
      Stack
    </span>
    {items.map((item) => (
      <span key={item} className="font-mono text-[10px] text-ivory-muted">
        {item}
      </span>
    ))}
  </div>
);

const FeatureList: React.FC<{
  items: Feature[];
  prefersReducedMotion: boolean | null;
  columns?: boolean;
}> = ({ items, prefersReducedMotion, columns = false }) => (
  <motion.ul
    variants={featureListVariants}
    initial={prefersReducedMotion ? false : 'hidden'}
    whileInView={prefersReducedMotion ? undefined : 'visible'}
    viewport={{ once: true, amount: 0.2 }}
    className={columns ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-7' : ''}
  >
    {items.map((feature, index) => (
      <motion.li
        key={feature.title}
        variants={featureVariants}
        className={`border-t border-gold-line/55 py-4 ${
          index === 0 ? 'border-gold/65' : ''
        }`}
      >
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[9px] tracking-[0.12em] text-gold/80">
            0{index + 1}
          </span>
          <h4 className="font-medium text-sm text-ivory">{feature.title}</h4>
        </div>
        <p className="mt-1.5 pl-7 text-sm leading-relaxed text-ivory-muted">
          {feature.description}
        </p>
      </motion.li>
    ))}
  </motion.ul>
);

const CakeIllustration: React.FC = () => (
  <svg
    viewBox="0 0 300 190"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-auto w-full max-w-[310px]"
    role="img"
    aria-label="Illustration of a custom tiered cake, not a screenshot of the website"
  >
    <path d="M35 160H265" stroke="#9A7B4F" strokeWidth="1" />
    <path d="M74 155L83 145H217L226 155" stroke="#C5A265" strokeWidth="1" />
    <path d="M91 144V96H209V144" fill="#191612" stroke="#C5A265" strokeWidth="1" />
    <path d="M91 106C100 114 108 98 117 106C126 114 134 98 143 106C152 114 160 98 169 106C178 114 186 98 195 106C201 111 205 108 209 105" stroke="#D6BC8B" strokeWidth="1.4" />
    <path d="M112 95V66H188V95" fill="#211D17" stroke="#C5A265" strokeWidth="1" />
    <path d="M112 74C120 81 127 67 135 74C143 81 150 67 158 74C166 81 173 67 181 74C184 77 186 76 188 74" stroke="#D6BC8B" strokeWidth="1.4" />
    <path d="M130 65V43H170V65" fill="#191612" stroke="#C5A265" strokeWidth="1" />
    <path d="M130 50C136 56 142 45 148 50C154 56 160 45 166 50C168 52 169 51 170 50" stroke="#D6BC8B" strokeWidth="1.4" />
    <path d="M150 42V30M144 35L150 29L156 35" stroke="#C5A265" strokeWidth="1" />
    <circle cx="150" cy="23" r="3" fill="#C5A265" />
    <circle cx="105" cy="123" r="2" fill="#C5A265" />
    <circle cx="150" cy="132" r="2" fill="#C5A265" />
    <circle cx="195" cy="123" r="2" fill="#C5A265" />
    <path d="M57 170H243" stroke="#4A3F2E" strokeWidth="1" />
  </svg>
);

const OdinEyeIllustration: React.FC = () => (
  <svg
    viewBox="0 0 280 250"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-auto w-full max-w-[280px]"
    role="img"
    aria-label="Abstract line illustration representing OdinEye's focus and puzzle theme"
  >
    <circle cx="140" cy="125" r="93" stroke="#4A3F2E" />
    <circle cx="140" cy="125" r="78" stroke="#9A7B4F" strokeOpacity=".65" strokeDasharray="2 6" />
    <path d="M62 125C91 84 189 84 218 125C189 166 91 166 62 125Z" stroke="#D6BC8B" strokeWidth="1.2" />
    <path d="M82 125C104 96 176 96 198 125C176 154 104 154 82 125Z" stroke="#9A7B4F" />
    <circle cx="140" cy="125" r="28" stroke="#C5A265" />
    <path d="M140 107V143M122 125H158M128 113L152 137M152 113L128 137" stroke="#D6BC8B" strokeWidth="1" />
    <circle cx="140" cy="125" r="4" fill="#C5A265" />
    <path d="M140 32V57M140 193V218M47 125H72M208 125H233" stroke="#9A7B4F" />
    <path d="M133 45L140 36L147 45M133 205L140 214L147 205" stroke="#C5A265" />
  </svg>
);

export const ProjectsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (
    x: number,
    delay = 0,
  ) => ({
    initial: prefersReducedMotion ? undefined : { opacity: 0, x, y: 8 },
    whileInView: prefersReducedMotion ? undefined : { opacity: 1, x: 0, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  const whiskFeatures = WHISK_FROST_PROJECT.features;
  const odinFeatures = ODINEYE_PROJECT.features.map((title) => ({
    title,
    description:
      title === 'Task-gated word puzzles'
        ? 'Complete tasks to open short word-puzzle challenges.'
        : title === 'Focus timer'
          ? 'Set aside focused time as part of the productivity loop.'
          : title === 'To-do list'
            ? 'Keep tasks visible and track what needs doing.'
            : title === 'Animated Norse quest guide'
              ? 'An animated guide adds a Norse-inspired thread to the experience.'
              : title === "Today's Visions section"
                ? 'A dedicated space for the day’s focus.'
                : 'Solve interactive word puzzles as part of the quest.',
  }));

  return (
    <section id="projects" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="engraved-rule mb-16 sm:mb-20" aria-hidden="true" />
        <SectionHeading
          eyebrow="Selected Projects"
          title="Projects"
          subtitle="Three different problems, explored through interfaces, interaction and code."
        />

        <div className="mt-14 sm:mt-20">
          <motion.article
            {...reveal(0)}
            className="group border-y border-gold-line/70 py-8 sm:py-10 transition-colors duration-300 hover:border-gold/70"
          >
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-gold-line/45 pb-5">
              <div className="flex items-center gap-4">
                <span className="font-display text-2xl text-gold-soft transition-colors group-hover:text-gold">
                  {WHISK_FROST_PROJECT.number}
                </span>
                <span className="h-5 w-px bg-gold-line" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-dim">
                  {WHISK_FROST_PROJECT.category}
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-gold-soft">
                Design · Preview · Order
              </span>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <motion.div {...reveal(-12)} className="lg:col-span-5">
                <h3 className="font-display text-3xl font-semibold tracking-[0.01em] text-ivory sm:text-4xl">
                  {WHISK_FROST_PROJECT.title}
                </h3>
                <p className="mt-5 max-w-xl font-serif text-2xl leading-snug text-gold-soft sm:text-[28px]">
                  {WHISK_FROST_PROJECT.headline}
                </p>
                <p className="mt-5 text-sm leading-[1.8] text-ivory-muted sm:text-base">
                  {WHISK_FROST_PROJECT.description}
                </p>

                <div className="mt-6 border-l border-gold/70 pl-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-gold-soft">
                    What makes it different?
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/90">
                    {WHISK_FROST_PROJECT.difference}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <ProjectLink href={WHISK_FROST_PROJECT.liveUrl}>Live Demo</ProjectLink>
                  <ProjectLink href={WHISK_FROST_PROJECT.githubUrl} secondary>
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub
                  </ProjectLink>
                </div>
                <div className="mt-7">
                  <Technologies items={WHISK_FROST_PROJECT.technologies} />
                </div>
              </motion.div>

              <motion.div {...reveal(12, 0.08)} className="lg:col-span-7">
                <div className="grid grid-cols-1 items-center gap-5 border border-gold-line/55 bg-stone-950/55 p-5 sm:grid-cols-[minmax(150px,0.8fr)_1.2fr] sm:p-7">
                  <div className="flex justify-center">
                    <CakeIllustration />
                  </div>
                  <div className="sm:border-l sm:border-gold-line/45 sm:pl-6">
                    <p className="font-mono text-[9px] uppercase tracking-[0.17em] text-gold-soft">
                      Design Your Custom Cake
                    </p>
                    <p className="mt-3 font-serif text-xl leading-snug text-ivory">
                      Make choices. Watch the cake take shape.
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
                      The cake drawing is illustrative, not a screenshot. The real builder lets the live preview and displayed price respond to the selected options.
                    </p>
                    <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.12em] text-ivory-dim">
                      Flavour · Size · Tiers · Frosting · Toppings
                    </p>
                  </div>
                </div>

                <p className="mb-3 mt-7 font-mono text-[9px] uppercase tracking-[0.17em] text-ivory-dim">
                  Inside the experience
                </p>
                <FeatureList
                  items={whiskFeatures}
                  prefersReducedMotion={prefersReducedMotion}
                  columns
                />
              </motion.div>
            </div>
          </motion.article>

          <motion.article
            {...reveal(0, 0.04)}
            className="group border-b border-gold-line/70 py-8 sm:py-10 transition-colors duration-300 hover:border-gold/70"
          >
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-gold-line/45 pb-5">
              <div className="flex items-center gap-4">
                <span className="font-display text-2xl text-gold-soft transition-colors group-hover:text-gold">
                  {ODINEYE_PROJECT.number}
                </span>
                <span className="h-5 w-px bg-gold-line" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-dim">
                  {ODINEYE_PROJECT.category}
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-gold-soft">
                Tasks · Focus · Puzzles
              </span>
            </div>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <motion.div {...reveal(-12)} className="order-2 lg:order-1 lg:col-span-5">
                <div className="flex min-h-[250px] flex-col items-center justify-center border border-gold-line/45 bg-stone-950/45 px-5 py-6">
                  <OdinEyeIllustration />
                  <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-ivory-dim">
                    Focus → task completion → puzzle
                  </p>
                </div>
              </motion.div>

              <motion.div {...reveal(12, 0.08)} className="order-1 lg:order-2 lg:col-span-7">
                <h3 className="font-display text-3xl font-semibold tracking-[0.01em] text-ivory sm:text-4xl">
                  OdinEye
                </h3>
                <p className="mt-5 max-w-2xl font-serif text-2xl leading-snug text-gold-soft sm:text-[28px]">
                  {ODINEYE_PROJECT.headline}
                </p>
                <p className="mt-5 max-w-2xl text-sm leading-[1.8] text-ivory-muted sm:text-base">
                  {ODINEYE_PROJECT.description}
                </p>

                <FeatureList
                  items={odinFeatures}
                  prefersReducedMotion={prefersReducedMotion}
                  columns
                />

                <div className="mt-6 flex flex-wrap gap-3">
                  <ProjectLink href={ODINEYE_PROJECT.liveUrl}>Live Demo</ProjectLink>
                  <ProjectLink href={ODINEYE_PROJECT.githubUrl} secondary>
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub
                  </ProjectLink>
                </div>
                <div className="mt-6">
                  <Technologies items={ODINEYE_PROJECT.technologies} />
                </div>
              </motion.div>
            </div>
          </motion.article>

          <motion.article
            {...reveal(0, 0.05)}
            className="grid grid-cols-1 gap-7 border-b border-gold-line/70 py-8 sm:py-10 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4">
                <span className="font-display text-2xl text-gold-soft">
                  03
                </span>
                <span className="h-5 w-px bg-gold-line" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-dim">
                  Computer Vision · Research
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold tracking-[0.01em] text-ivory sm:text-3xl">
                {EXPLORATION_CONTENT.project.title}
              </h3>
              <span className="mt-4 inline-flex border border-copper/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-gold-soft">
                In Progress
              </span>
            </div>

            <div className="lg:col-span-8">
              <p className="max-w-3xl text-sm leading-relaxed text-ivory-muted sm:text-base">
                {EXPLORATION_CONTENT.project.description}
              </p>
              <div className="mt-6 grid grid-cols-1 gap-x-6 sm:grid-cols-3">
                {[
                  ['01', 'Exploring', 'Image preprocessing · Python · OpenCV'],
                  ['02', 'Investigating', 'Feature extraction'],
                  ['03', 'Planned', 'Nearest-neighbour similarity search'],
                ].map(([number, status, detail]) => (
                  <div key={number} className="border-t border-gold-line/55 py-4">
                    <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-gold-soft">
                      {number} · {status}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/90">
                      {detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
