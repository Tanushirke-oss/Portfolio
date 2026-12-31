import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'text-center flex flex-col items-center' : ''}
    >
      <div className="inline-flex items-center gap-3 mb-4">
        <span className="inline-block w-6 h-px bg-gold/60" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold-soft/90">
          {eyebrow}
        </span>
        {isCentered && (
          <span className="inline-block w-6 h-px bg-gold/60" aria-hidden="true" />
        )}
      </div>

      <h2 className="font-display text-2xl sm:text-3xl md:text-4xl tracking-[0.02em] text-ivory font-medium">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-ivory-muted leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
