import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown, Image, SlidersHorizontal, ScanLine, GitCompareArrows, LayoutGrid } from 'lucide-react';
import { PipelineStage } from '../data/portfolio';

const STAGE_ICONS = [Image, SlidersHorizontal, ScanLine, GitCompareArrows, LayoutGrid];

interface PipelineDiagramProps {
  stages: PipelineStage[];
}

export const PipelineDiagram: React.FC<PipelineDiagramProps> = ({ stages }) => {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const prefersReducedMotion = useReducedMotion();

  const activeStage = stages[activeIndex] ?? stages[0];

  return (
    <div className="border border-bronze-line/80 bg-charcoal-deep/85 p-5 sm:p-7 coordinate-grid">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-bronze-line/70">
        <span className="font-mono text-[11px] tracking-[0.14em] text-parchment">
          Conceptual Pipeline · In Exploration
        </span>
        <span className="font-mono text-[10px] tracking-[0.12em] text-ivory-dim">
          Select a stage to inspect
        </span>
      </div>

      {/* Horizontal flow on desktop, vertical stack on mobile */}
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
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`group relative flex-1 min-h-[104px] text-left p-4 border transition-colors duration-200 ${
                  isActive
                    ? 'border-parchment bg-walnut'
                    : isPlanned
                      ? 'border-dashed border-bronze-line bg-charcoal/70 hover:border-bronze'
                      : 'border-bronze-line bg-charcoal/85 hover:border-bronze'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-parchment' : 'text-ivory-dim'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <Icon
                    className={`w-4 h-4 transition-colors duration-200 ${
                      isActive ? 'text-parchment' : 'text-sandstone/75 group-hover:text-parchment'
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <p
                  className={`font-sans text-[13.5px] font-medium leading-snug transition-colors ${
                    isActive ? 'text-ivory' : 'text-ivory-muted'
                  }`}
                >
                  {stage.label}
                </p>

                <p
                  className={`mt-2 font-mono text-[10px] tracking-[0.1em] ${
                    stage.status === 'Planned'
                      ? 'text-terracotta-soft'
                      : stage.status === 'Exploring'
                        ? 'text-sandstone'
                        : 'text-ivory-dim'
                  }`}
                >
                  {stage.status}
                </p>

                {isActive && (
                  <motion.span
                    layoutId="pipelineMarker"
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-parchment"
                    transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                  />
                )}
              </motion.button>

              {index < stages.length - 1 && (
                <div
                  className="flex items-center justify-center shrink-0 text-bronze/70 py-0.5 lg:py-0 lg:px-0.5"
                  aria-hidden="true"
                >
                  <ArrowDown className="w-3.5 h-3.5 lg:hidden" strokeWidth={1.4} />
                  <ArrowRight className="w-3.5 h-3.5 hidden lg:block" strokeWidth={1.4} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-bronze-line/65 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
        <span className="font-mono text-[11px] tracking-[0.12em] text-parchment shrink-0 tabular-nums">
          Stage {activeStage.step} · {activeStage.label}
        </span>
        <p className="text-[14px] text-ivory-muted leading-relaxed">{activeStage.note}</p>
      </div>

      <p className="mt-3 text-[12px] text-ivory-dim">
        Planned stages represent intended exploration steps, not completed features.
      </p>
    </div>
  );
};
