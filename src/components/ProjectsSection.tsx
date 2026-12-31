import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, Layers, LayoutList } from 'lucide-react';
import {
  ODINEYE_PROJECT,
  VISUAL_FINDER_PROJECT,
  WHISK_FROST_PROJECT,
} from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { LotusDivider } from './OrnamentMotifs';
import { OdinEyeShowcase } from './OdinEyeShowcase';
import { WhiskFrostShowcase } from './WhiskFrostShowcase';
import { PipelineDiagram } from './PipelineDiagram';
import palmLeafImg from '../assets/images/palm_leaf_parchment_1798744702904.jpg';

type FolioId = 'odineye' | 'whiskfrost' | 'visualfinder';

const FOLIO_TABS: { id: FolioId; roman: string; title: string; subtitle: string }[] = [
  { id: 'odineye', roman: 'I', title: 'OdinEye', subtitle: 'Gamified Productivity' },
  { id: 'whiskfrost', roman: 'II', title: 'Whisk & Frost', subtitle: 'Custom Cake Builder' },
  { id: 'visualfinder', roman: 'III', title: 'Visual Similar Product Finder', subtitle: 'Computer Vision · In Progress' },
];

interface ActionBtnProps {
  href: string;
  children: React.ReactNode;
  tone?: 'dark' | 'light';
  secondary?: boolean;
}

const ActionBtn: React.FC<ActionBtnProps> = ({
  href,
  children,
  tone = 'light',
  secondary = false,
}) => {
  const styles =
    tone === 'dark'
      ? secondary
        ? 'border-haldi/65 text-ivory hover:bg-ivory hover:text-indigo-deep'
        : 'border-haldi bg-haldi text-indigo-deep hover:bg-ivory hover:border-ivory font-semibold'
      : secondary
        ? 'border-brass text-kajal hover:bg-kajal hover:text-ivory hover:border-kajal'
        : 'border-sindoor bg-sindoor text-ivory hover:bg-kajal hover:border-kajal font-semibold';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex min-h-[44px] items-center justify-center gap-2 border px-5 py-2.5 text-[12px] uppercase tracking-[0.12em] transition-colors duration-200 whitespace-nowrap ${styles}`}
    >
      {children}
      <ArrowUpRight
        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </a>
  );
};

const OdinEyeFolio: React.FC = () => (
  <article className="relative overflow-hidden border-2 border-haldi/70 bg-indigo text-ivory p-6 sm:p-10 lg:p-12 indigo-shadow">
    <div className="flex flex-wrap items-baseline justify-between gap-3 pb-6 border-b border-indigo-line">
      <div className="flex flex-wrap items-baseline gap-3">
        <span className="font-serif text-[34px] leading-none text-haldi-soft font-semibold">I.</span>
        <p className="font-mono text-[11px] tracking-[0.14em] text-haldi-soft">
          {ODINEYE_PROJECT.category}
        </p>
      </div>
      <p className="font-mono text-[11px] text-ivory-dim">
        {ODINEYE_PROJECT.technologies.join(' · ')}
      </p>
    </div>

    <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-6">
        <h3 className="font-serif text-[clamp(2.4rem,4.5vw,3.6rem)] leading-[1.02] text-ivory font-semibold">
          {ODINEYE_PROJECT.title}
        </h3>
        <p className="mt-3 font-serif italic text-[23px] sm:text-[27px] text-haldi-soft leading-snug">
          {ODINEYE_PROJECT.headline}
        </p>
        <p className="mt-5 text-[15.5px] leading-[1.78] text-ivory-muted font-light max-w-[58ch]">
          {ODINEYE_PROJECT.description}
        </p>

        <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-7 border-t border-indigo-line">
          {ODINEYE_PROJECT.features.map((feature, idx) => (
            <li key={feature.title} className="py-3.5 border-b border-indigo-line/70">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[10px] text-haldi-bright tabular-nums">
                  0{idx + 1}
                </span>
                <h4 className="text-[14.5px] font-medium text-ivory">{feature.title}</h4>
              </div>
              <p className="mt-1 pl-6 text-[13px] leading-relaxed text-ivory-dim">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <ActionBtn href={ODINEYE_PROJECT.liveUrl} tone="dark">
            Live Demo
          </ActionBtn>
          <ActionBtn href={ODINEYE_PROJECT.githubUrl} tone="dark" secondary>
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            GitHub
          </ActionBtn>
        </div>
      </div>

      <div className="lg:col-span-6">
        <OdinEyeShowcase />
      </div>
    </div>
  </article>
);

const WhiskFrostFolio: React.FC = () => (
  <article className="relative overflow-hidden border-2 border-brass bg-sand-deep/55 text-kajal p-6 sm:p-10 lg:p-12 folio-shadow">
    <img
      src={palmLeafImg}
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.14] mix-blend-multiply"
    />
    <div className="relative z-10">
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-6 border-b border-brass-line">
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="font-serif text-[34px] leading-none text-sindoor font-semibold">II.</span>
          <p className="font-mono text-[11px] tracking-[0.14em] text-sindoor font-medium">
            {WHISK_FROST_PROJECT.category}
          </p>
        </div>
        <p className="font-mono text-[11px] text-clay">
          {WHISK_FROST_PROJECT.technologies.join(' · ')}
        </p>
      </div>

      <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7">
          <h3 className="font-serif text-[clamp(2.4rem,4.5vw,3.6rem)] leading-[1.02] text-kajal font-semibold">
            {WHISK_FROST_PROJECT.title}
          </h3>
          <p className="mt-3 font-serif italic text-[23px] sm:text-[27px] text-sindoor leading-snug">
            {WHISK_FROST_PROJECT.headline}
          </p>
          <p className="mt-4 text-[15.5px] leading-[1.78] text-clay max-w-[62ch]">
            {WHISK_FROST_PROJECT.description}
          </p>
        </div>

        <div className="lg:col-span-5 border border-brass bg-sand-light/90 p-5 sm:p-6">
          <p className="font-mono text-[10px] tracking-[0.14em] text-sindoor font-medium">
            Why It Stands Apart
          </p>
          <p className="mt-2 text-[14px] leading-relaxed text-kajal-soft">
            {WHISK_FROST_PROJECT.distinction}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <ActionBtn href={WHISK_FROST_PROJECT.liveUrl} tone="light">
              Live Demo
            </ActionBtn>
            <ActionBtn href={WHISK_FROST_PROJECT.githubUrl} tone="light" secondary>
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </ActionBtn>
          </div>
        </div>
      </div>

      <div className="mt-9">
        <WhiskFrostShowcase />
      </div>

      <ul className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-brass-line">
        {WHISK_FROST_PROJECT.features.map((feature, idx) => (
          <li key={feature.title} className="py-4 border-b border-brass-line/80">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-[10px] text-sindoor tabular-nums font-medium">
                0{idx + 1}
              </span>
              <h4 className="font-serif text-[20px] font-semibold text-kajal">
                {feature.title}
              </h4>
            </div>
            <p className="mt-1.5 pl-6 text-[13.5px] leading-relaxed text-clay">
              {feature.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </article>
);

const VisualFinderFolio: React.FC = () => (
  <article className="relative overflow-hidden border-2 border-sindoor/75 bg-sand-light text-kajal p-6 sm:p-10 lg:p-12 folio-shadow">
    <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-brass-line">
      <div className="flex flex-wrap items-baseline gap-3">
        <span className="font-serif text-[34px] leading-none text-sindoor font-semibold">III.</span>
        <p className="font-mono text-[11px] tracking-[0.14em] text-sindoor font-medium">
          {VISUAL_FINDER_PROJECT.category}
        </p>
      </div>

      {/* Vermilion wax stamp style status seal */}
      <span className="inline-flex items-center gap-2 border-2 border-sindoor bg-sindoor text-ivory px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] font-medium">
        Status · {VISUAL_FINDER_PROJECT.status}
      </span>
    </div>

    <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-6">
        <h3 className="font-serif text-[clamp(2.15rem,3.8vw,3.2rem)] leading-[1.05] text-kajal font-semibold">
          {VISUAL_FINDER_PROJECT.title}
        </h3>
        <p className="mt-3 font-serif italic text-[22px] sm:text-[26px] text-sindoor leading-snug">
          {VISUAL_FINDER_PROJECT.headline}
        </p>
        <p className="mt-4 text-[15.5px] leading-[1.78] text-clay max-w-[58ch]">
          {VISUAL_FINDER_PROJECT.description}
        </p>
        <p className="mt-4 font-mono text-[11px] tracking-[0.1em] text-brass">
          Tools currently explored · {VISUAL_FINDER_PROJECT.technologies.join(' · ')}
        </p>
      </div>

      <div className="lg:col-span-6 border border-brass-line bg-sand p-6">
        <p className="font-mono text-[10px] tracking-[0.14em] text-sindoor font-medium pb-3 border-b border-brass-line">
          Current Exploration Record
        </p>
        <div className="divide-y divide-brass-line/80">
          {VISUAL_FINDER_PROJECT.currentExploration.map((item) => (
            <div key={item.number} className="py-4 grid grid-cols-[auto_90px_1fr] gap-4 items-baseline">
              <span className="font-mono text-[11px] text-brass font-medium tabular-nums">
                {item.number}
              </span>
              <span className="font-mono text-[10px] tracking-[0.08em] text-sindoor">
                {item.label}
              </span>
              <p className="text-[14.5px] text-kajal">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="mt-9">
      <PipelineDiagram stages={VISUAL_FINDER_PROJECT.pipeline} />
    </div>
  </article>
);

export const ProjectsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeFolio, setActiveFolio] = useState<FolioId>('whiskfrost');
  const [viewAll, setViewAll] = useState<boolean>(false);

  return (
    <section id="projects" className="relative py-24 sm:py-32 bg-sand text-kajal scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <LotusDivider tone="light" className="mb-14 sm:mb-16" />

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            number="03"
            eyebrow="Projects"
            title="The Royal Folios"
            subtitle="Every project is an experiment in turning an idea into something tangible. Open a folio below to explore its interactive concept world, or view all three together."
            tone="light"
          />

          {/* Interactive Exhibition Stage vs Full Scroll Toggle */}
          <div className="flex items-center gap-1 p-1 border border-brass-line bg-sand-deep/60 self-start lg:self-end shrink-0">
            <button
              type="button"
              onClick={() => setViewAll(false)}
              aria-pressed={!viewAll}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-[12px] font-medium transition-colors whitespace-nowrap ${
                !viewAll ? 'bg-kajal text-ivory' : 'text-kajal-soft hover:text-sindoor'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Folio Stage</span>
            </button>
            <button
              type="button"
              onClick={() => setViewAll(true)}
              aria-pressed={viewAll}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-[12px] font-medium transition-colors whitespace-nowrap ${
                viewAll ? 'bg-kajal text-ivory' : 'text-kajal-soft hover:text-sindoor'
              }`}
            >
              <LayoutList className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View All Three</span>
            </button>
          </div>
        </div>

        {/* Interactive Folio Selector Strip (shown in Stage mode) */}
        {!viewAll && (
          <div
            className="mt-10 grid grid-cols-1 md:grid-cols-3 border border-brass-line bg-sand-light"
            role="tablist"
            aria-label="Project folios"
          >
            {FOLIO_TABS.map((tab, idx) => {
              const isActive = activeFolio === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFolio(tab.id)}
                  className={`relative p-5 sm:p-6 text-left transition-colors ${
                    idx < 2 ? 'border-b md:border-b-0 md:border-r border-brass-line' : ''
                  } ${
                    isActive
                      ? 'bg-kajal text-ivory'
                      : 'text-kajal hover:bg-sand-deep/55'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className={`font-serif text-[26px] leading-none font-semibold ${
                        isActive ? 'text-haldi-soft' : 'text-sindoor'
                      }`}
                    >
                      {tab.roman}.
                    </span>
                    <span
                      className={`font-mono text-[10px] tracking-[0.12em] ${
                        isActive ? 'text-haldi-soft' : 'text-clay-muted'
                      }`}
                    >
                      {isActive ? 'Open Folio' : 'Inspect'}
                    </span>
                  </div>
                  <p className="mt-2 font-serif text-[21px] font-semibold leading-snug">
                    {tab.title}
                  </p>
                  <p
                    className={`mt-1 text-[12.5px] ${
                      isActive ? 'text-ivory-muted' : 'text-clay'
                    }`}
                  >
                    {tab.subtitle}
                  </p>
                  {isActive && (
                    <motion.span
                      layoutId="activeFolioUnderline"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-haldi-bright"
                      transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Active Unfolded Folio Stage OR Full Three-Project Scroll */}
        <div className="mt-8">
          {!viewAll ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFolio}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18, scale: 0.99 }}
                animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12, scale: 0.99 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeFolio === 'odineye' && <OdinEyeFolio />}
                {activeFolio === 'whiskfrost' && <WhiskFrostFolio />}
                {activeFolio === 'visualfinder' && <VisualFinderFolio />}
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="space-y-14">
              {[OdinEyeFolio, WhiskFrostFolio, VisualFinderFolio].map((FolioComp, idx) => (
                <motion.div
                  key={idx}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <FolioComp />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
