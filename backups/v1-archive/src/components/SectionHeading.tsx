import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  number?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  number,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'text-center flex flex-col items-center' : ''}
    >
      <div className="inline-flex items-center gap-3 mb-4">
        <span className="inline-block w-7 h-px bg-bronze/75" aria-hidden="true" />
        <p className="font-mono text-[11px] tracking-[0.16em] text-sandstone tabular-nums">
          {number ? `${number}. ${eyebrow}` : eyebrow}
        </p>
        {isCentered && (
          <span className="inline-block w-7 h-px bg-bronze/75" aria-hidden="true" />
        )}
      </div>

      <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] tracking-[-0.01em] text-ivory font-medium">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-[15px] sm:text-base text-ivory-muted leading-[1.7] font-light">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
