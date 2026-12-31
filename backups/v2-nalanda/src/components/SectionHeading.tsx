import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  number?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  number,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  tone = 'light',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === 'center';
  const isDark = tone === 'dark';

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'text-center flex flex-col items-center' : ''}
    >
      <div className="inline-flex items-center gap-3 mb-3.5">
        <span
          className={`inline-block w-7 h-px ${isDark ? 'bg-haldi-bright' : 'bg-sindoor'}`}
          aria-hidden="true"
        />
        <p
          className={`font-mono text-[11px] tracking-[0.16em] tabular-nums ${
            isDark ? 'text-haldi-soft' : 'text-sindoor'
          }`}
        >
          {number ? `${number}. ${eyebrow}` : eyebrow}
        </p>
        {isCentered && (
          <span
            className={`inline-block w-7 h-px ${isDark ? 'bg-haldi-bright' : 'bg-sindoor'}`}
            aria-hidden="true"
          />
        )}
      </div>

      <h2
        className={`font-serif text-[clamp(2.15rem,4vw,3.3rem)] leading-[1.08] tracking-[-0.01em] font-semibold ${
          isDark ? 'text-ivory' : 'text-kajal'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-[15px] sm:text-base leading-[1.72] ${
            isDark ? 'text-ivory-muted font-light' : 'text-clay font-normal'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
