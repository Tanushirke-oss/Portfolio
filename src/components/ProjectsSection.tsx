import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { EXPLORATION_CONTENT, ODINEYE_PROJECT, WHISK_FROST_PROJECT } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

interface ProjectLinkProps {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}

const ProjectLink: React.FC<ProjectLinkProps> = ({ href, children, secondary = false }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
      secondary
        ? 'border border-current/30 text-current hover:border-current'
        : 'bg-obsidian text-ivory hover:bg-stone-800'
    }`}
  >
    {children}
    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
  </a>
);

export const ProjectsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="engraved-rule mb-16 sm:mb-20" aria-hidden="true" />
        <SectionHeading
          eyebrow="Selected Projects"
          title="Projects"
          subtitle="A custom cake configurator, a productivity app with a puzzle loop, and a computer vision project in progress."
        />

        <div className="mt-14 sm:mt-20 space-y-16 sm:space-y-24">
          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65 }}
            className="overflow-hidden border border-bakery-champagne/60 bg-bakery-alabaster text-bakery-espresso"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12">
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-bakery-rose">
                  <span>{WHISK_FROST_PROJECT.number}</span>
                  <span className="h-px w-8 bg-bakery-champagne" aria-hidden="true" />
                  <span>{WHISK_FROST_PROJECT.category}</span>
                </div>
                <h3 className="mt-7 font-serif text-4xl sm:text-5xl leading-tight">
                  {WHISK_FROST_PROJECT.title}
                </h3>
                <p className="mt-6 text-base leading-[1.8] text-bakery-cocoa">
                  {WHISK_FROST_PROJECT.description}
                </p>
                <div className="mt-8 border-l-2 border-bakery-rose pl-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-bakery-rose">
                    What makes it different?
                  </p>
                  <p className="mt-2 font-serif text-xl leading-snug text-bakery-espresso">
                    Customers create a cake that reflects their choices; they’re not limited to picking a pre-designed one.
                  </p>
                </div>
                <div className="mt-8">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-bakery-cocoa/75">
                    Technologies
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    {WHISK_FROST_PROJECT.technologies.map((technology) => (
                      <li key={technology} className="text-xs text-bakery-cocoa">{technology}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ProjectLink href={WHISK_FROST_PROJECT.liveUrl}>Live Demo</ProjectLink>
                  <ProjectLink href={WHISK_FROST_PROJECT.githubUrl} secondary>
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub
                  </ProjectLink>
                </div>
              </div>

              <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-bakery-champagne/45">
                <div className="p-7 sm:p-10 lg:p-12 bg-[#F3EBDD]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bakery-rose">
                    The custom cake builder
                  </p>
                  <h4 className="mt-4 max-w-lg font-serif text-3xl sm:text-4xl leading-tight text-bakery-espresso">
                    Design your custom cake
                  </h4>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-bakery-cocoa">
                    The core experience is a set of connected choices: customise the cake, see the design update and follow the changing price.
                  </p>
                </div>
                <ol className="divide-y divide-bakery-champagne/35 px-7 sm:px-10 lg:px-12">
                  {WHISK_FROST_PROJECT.features.map((feature, index) => (
                    <li key={feature.title} className="grid grid-cols-[36px_1fr] gap-4 py-5">
                      <span className="pt-0.5 font-mono text-[10px] tracking-[0.12em] text-bakery-rose">
                        0{index + 1}
                      </span>
                      <div>
                        <h5 className="font-medium text-bakery-espresso">{feature.title}</h5>
                        <p className="mt-1 text-sm leading-relaxed text-bakery-cocoa">{feature.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.article>

          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65 }}
            className="grid grid-cols-1 lg:grid-cols-12 border-y border-gold-line/70"
          >
            <div className="lg:col-span-4 py-7 sm:py-9 lg:pr-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-soft">
                {ODINEYE_PROJECT.number} / {ODINEYE_PROJECT.category}
              </p>
              <h3 className="mt-5 font-display text-3xl sm:text-4xl tracking-[0.025em] text-ivory">
                OdinEye
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ivory-muted">
                {ODINEYE_PROJECT.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ProjectLink href={ODINEYE_PROJECT.liveUrl}>Live Demo</ProjectLink>
                <ProjectLink href={ODINEYE_PROJECT.githubUrl} secondary>
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </ProjectLink>
              </div>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-gold-line/50 lg:pl-10 py-7 sm:py-9">
              <p className="max-w-2xl font-serif text-2xl sm:text-3xl leading-snug text-ivory">
                Complete a task, focus with a timer, then unlock a word puzzle.
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory-muted">
                OdinEye brings task completion and focused work together with puzzle-solving, using a Norse-inspired quest guide and “Today’s Visions” to make the productivity loop more engaging.
              </p>
              <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                {ODINEYE_PROJECT.features.map((feature) => (
                  <li key={feature} className="flex gap-3 border-t border-gold-line/45 py-3 text-sm text-ivory/90">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold/80" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>

          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65 }}
            className="grid grid-cols-1 lg:grid-cols-12 border border-gold-line/65 bg-stone-900/50"
          >
            <div className="lg:col-span-4 p-7 sm:p-9 border-b lg:border-b-0 lg:border-r border-gold-line/50">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-soft">
                03 / Computer Vision
              </p>
              <h3 className="mt-5 font-serif text-3xl leading-tight text-ivory">
                {EXPLORATION_CONTENT.project.title}
              </h3>
              <span className="mt-6 inline-flex border border-copper/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-gold-soft">
                In Progress
              </span>
            </div>
            <div className="lg:col-span-8 p-7 sm:p-9">
              <p className="text-base leading-relaxed text-ivory-muted">
                {EXPLORATION_CONTENT.project.description}
              </p>
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-gold-soft">Exploring</p>
                  <p className="mt-2 text-sm text-ivory">Image preprocessing with Python and OpenCV</p>
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-gold-soft">Investigating</p>
                  <p className="mt-2 text-sm text-ivory">Feature extraction</p>
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-gold-soft">Planned</p>
                  <p className="mt-2 text-sm text-ivory">Nearest-neighbour similarity search</p>
                </div>
              </div>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-dim">
                Technologies explored: Python · OpenCV
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
