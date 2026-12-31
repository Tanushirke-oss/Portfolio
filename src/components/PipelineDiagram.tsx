import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown, Image, SlidersHorizontal, ScanLine, GitCompareArrows, LayoutGrid } from 'lucide-react';
import { PipelineStage } from '../data/portfolio';

const STAGE_ICONS = [Image, SlidersHorizontal, ScanLine, GitCompareArrows, LayoutGrid];

interface PipelineDiagramProps {
  stages: PipelineStage[];
}

export const PipelineDiagram: React.FC<PipelineDiagramProps> = ({ stages }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const prefersReducedMotion = useReducedMotion();

  const activeStage = stages[activeIndex];

  return (
    <div className="mt-8 border border-gold-line/70 bg-stone-950/75 p-5 sm:p-7 blueprint-grid">
      {/* Header label */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-gold-line/50">
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-gold-soft/90">
          EXPLORATION FLOW — CONCEPTUAL
        </span>
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-ivory-dim">
          Select a stage
        </span>
      </div>

      {/* Horizontal flow on desktop, vertical stack on mobile */}
      <div className="flex flex-col lg:flex-row lg:items-stretch gap-3 lg:gap-2">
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
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`group relative flex-1 text-left p-4 border transition-colors duration-300 ${
                  isActive
                    ? 'border-gold/75 bg-stone-850'
                    : isPlanned
                      ? 'border-dashed border-gold-line/80 bg-obsidian/70 hover:border-gold/50'
                      : 'border-gold-line/70 bg-obsidian/80 hover:border-gold/50'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-mono text-[10px] tracking-[0.18em] ${
                      isActive ? 'text-gold-soft' : 'text-ivory-dim'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <Icon
                    className={`w-4 h-4 transition-colors duration-300 ${
                      isActive ? 'text-gold' : 'text-ivory-dim group-hover:text-gold-soft'
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <p
                  className={`font-mono text-[11px] tracking-[0.14em] leading-snug uppercase transition-colors ${
                    isActive ? 'text-ivory' : 'text-ivory-muted'
                  }`}
                >
                  {stage.label}
                </p>

                <span
                  className={`inline-block mt-2.5 font-mono text-[9px] tracking-[0.16em] uppercase px-2 py-0.5 border ${
                    stage.status === 'Planned'
                      ? 'border-copper/60 text-gold-soft/85'
                      : stage.status === 'Exploring'
                        ? 'border-gold/40 text-gold/90'
                        : 'border-stone-700 text-ivory-dim'
                  }`}
                >
                  {stage.status}
                </span>

                {/* Bottom active hairline accent */}
                {isActive && (
                  <motion.span
                    layoutId="pipelineActiveBar"
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-gold"
                    transition={{ duration: 0.25 }}
                  />
                )}
              </motion.button>

              {index < stages.length - 1 && (
                <div
                  className="flex items-center justify-center shrink-0 text-gold/45 py-0.5 lg:py-0 lg:px-0.5"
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

      {/* Selected stage concise detail line */}
      <div className="mt-6 pt-4 border-t border-gold-line/45 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold shrink-0">
          Stage {activeStage.step} · {activeStage.label}
        </span>
        <p className="text-sm text-ivory-muted leading-relaxed">{activeStage.note}</p>
      </div>

      <p className="mt-4 font-mono text-[10px] tracking-[0.12em] text-ivory-dim/85">
        Planned stages are ideas under consideration, not completed features.
      </p>
    </div>
  );
};
