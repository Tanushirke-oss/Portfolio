import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown, Image, SlidersHorizontal, ScanLine, GitCompareArrows, LayoutGrid } from 'lucide-react';
import { PipelineStage } from '../data/portfolio';
import copperImg from '../assets/images/tamrapatra_copper_surface_1798744701684.jpg';

const STAGE_ICONS = [Image, SlidersHorizontal, ScanLine, GitCompareArrows, LayoutGrid];

interface PipelineDiagramProps {
  stages: PipelineStage[];
}

export const PipelineDiagram: React.FC<PipelineDiagramProps> = ({ stages }) => {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const prefersReducedMotion = useReducedMotion();

  const activeStage = stages[activeIndex] ?? stages[0];

  return (
    <div className="relative overflow-hidden temple-frame temple-frame-gold border border-haldi/60 bg-indigo-deep p-5 sm:p-7 text-ivory">
      <img
        src={copperImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.14]"
      />
      <div className="pointer-events-none absolute inset-0 yantra-grid opacity-70" aria-hidden="true" />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-indigo-line">
          <span className="font-mono text-[11px] tracking-[0.14em] text-haldi-soft">
            Conceptual Computer Vision Pipeline · In Exploration
          </span>
          <span className="font-mono text-[10px] tracking-[0.12em] text-ivory-dim">
            Select a stage
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-stretch gap-2.5 lg:gap-1.5">
          {stages.map((stage, index) => {
            const Icon = STAGE_ICONS[index] ?? ScanLine;
            const isActive = index === activeIndex;
            const isPlanned = stage.status === 'Planned' || stage.status === 'Goal';

            return (
              <React.Fragment key={stage.step}>
                <motion.button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.38, delay: index * 0.05 }}
                  className={`group relative flex-1 min-h-[104px] text-left p-4 border transition-colors duration-200 ${
                    isActive
                      ? 'border-haldi-bright bg-indigo-soft'
                      : isPlanned
                        ? 'border-dashed border-indigo-line bg-indigo/40 hover:border-haldi/70'
                        : 'border-indigo-line bg-indigo/60 hover:border-haldi/70'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-haldi-soft' : 'text-ivory-dim'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? 'text-haldi-bright' : 'text-ivory-dim group-hover:text-haldi-soft'
                      }`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <p
                    className={`text-[13.5px] font-medium leading-snug ${
                      isActive ? 'text-ivory' : 'text-ivory-muted'
                    }`}
                  >
                    {stage.label}
                  </p>

                  <p
                    className={`mt-2 font-mono text-[10px] tracking-[0.1em] ${
                      stage.status === 'Planned'
                        ? 'text-sindoor-soft'
                        : stage.status === 'Exploring'
                          ? 'text-haldi-soft'
                          : 'text-ivory-dim'
                    }`}
                  >
                    {stage.status}
                  </p>

                  {isActive && (
                    <motion.span
                      layoutId="copperPipelineBar"
                      className="absolute inset-x-0 -bottom-px h-[2.5px] bg-haldi-bright"
                      transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
                    />
                  )}
                </motion.button>

                {index < stages.length - 1 && (
                  <div
                    className="flex items-center justify-center shrink-0 text-haldi/70 py-0.5 lg:py-0 lg:px-0.5"
                    aria-hidden="true"
                  >
                    <ArrowDown className="w-3.5 h-3.5 lg:hidden" strokeWidth={1.5} />
                    <ArrowRight className="w-3.5 h-3.5 hidden lg:block" strokeWidth={1.5} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-indigo-line flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
          <span className="font-mono text-[11px] tracking-[0.12em] text-haldi-soft shrink-0 tabular-nums">
            Stage {activeStage.step} · {activeStage.label}
          </span>
          <p className="text-[14px] text-ivory-muted leading-relaxed">{activeStage.note}</p>
        </div>

        <p className="mt-3 text-[12px] text-ivory-dim">
          Planned stages represent intended exploration steps, not completed features.
        </p>
      </div>
    </div>
  );
};
