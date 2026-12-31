import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const CommunicationSeal: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { scale: 0.9, opacity: 0 }}
      whileInView={prefersReducedMotion ? undefined : { scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, type: 'spring', stiffness: 180, damping: 20 }}
      className="relative flex h-40 w-40 items-center justify-center"
    >
      {/* Authentic vermilion sindoor scalloped wax seal motif */}
      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full drop-shadow-lg"
        aria-hidden="true"
      >
        <circle cx="80" cy="80" r="74" fill="#8F2D22" />
        <circle cx="80" cy="80" r="66" stroke="#DCA948" strokeOpacity="0.85" strokeWidth="1.4" />
        <circle cx="80" cy="80" r="56" stroke="#F5EBD6" strokeOpacity="0.55" strokeDasharray="2 5" strokeWidth="1" />
        {Array.from({ length: 12 }).map((_, i) => (
          <circle
            key={i}
            cx={80 + Math.cos((i * 30 * Math.PI) / 180) * 61}
            cy={80 + Math.sin((i * 30 * Math.PI) / 180) * 61}
            r="1.8"
            fill="#E4BD6F"
          />
        ))}
        <rect
          x="42"
          y="42"
          width="76"
          height="76"
          stroke="#DCA948"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          transform="rotate(45 80 80)"
        />
      </svg>
      <span
        className="relative font-serif text-[48px] tracking-[0.06em] font-semibold text-ivory"
        aria-label="Tanushree Shirke royal wax seal monogram"
      >
        TS
      </span>
    </motion.div>
  );
};
