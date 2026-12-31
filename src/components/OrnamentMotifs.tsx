import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface LotusDividerProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export const LotusDivider: React.FC<LotusDividerProps> = ({
  tone = 'light',
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const stroke = tone === 'dark' ? '#DCA948' : '#9D6F22';
  const accent = tone === 'dark' ? '#E4BD6F' : '#8F2D22';

  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <motion.span
        initial={prefersReducedMotion ? undefined : { scaleX: 0, opacity: 0 }}
        whileInView={prefersReducedMotion ? undefined : { scaleX: 1, opacity: tone === 'dark' ? 0.55 : 0.65 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transformOrigin: '100% 50%',
          background: `linear-gradient(90deg, transparent, ${stroke})`,
        }}
        className="h-px flex-1 max-w-[320px]"
      />
      <motion.svg
        width="54"
        height="24"
        viewBox="0 0 54 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        initial={prefersReducedMotion ? undefined : { scale: 0.6, opacity: 0, y: 4 }}
        whileInView={prefersReducedMotion ? undefined : { scale: 1, opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <path
          d="M27 3C24 9 23.5 14 27 19C30.5 14 30 9 27 3Z"
          stroke={accent}
          strokeWidth="1.2"
          fill={accent}
          fillOpacity="0.18"
        />
        <path
          d="M27 19C21 17 17 12 18 7C21.5 9.5 24 13.5 27 19Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <path
          d="M27 19C33 17 37 12 36 7C32.5 9.5 30 13.5 27 19Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <path
          d="M27 19C18 19.5 12 16 10 12.5C15 12.5 20.5 15 27 19Z"
          stroke={stroke}
          strokeOpacity="0.7"
          strokeWidth="0.95"
        />
        <path
          d="M27 19C36 19.5 42 16 44 12.5C39 12.5 33.5 15 27 19Z"
          stroke={stroke}
          strokeOpacity="0.7"
          strokeWidth="0.95"
        />
        <circle cx="27" cy="21" r="1.4" fill={accent} />
        <circle cx="4" cy="12" r="1.4" fill={stroke} fillOpacity="0.7" />
        <circle cx="50" cy="12" r="1.4" fill={stroke} fillOpacity="0.7" />
      </motion.svg>
      <motion.span
        initial={prefersReducedMotion ? undefined : { scaleX: 0, opacity: 0 }}
        whileInView={prefersReducedMotion ? undefined : { scaleX: 1, opacity: tone === 'dark' ? 0.55 : 0.65 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transformOrigin: '0% 50%',
          background: `linear-gradient(90deg, ${stroke}, transparent)`,
        }}
        className="h-px flex-1 max-w-[320px]"
      />
    </div>
  );
};
