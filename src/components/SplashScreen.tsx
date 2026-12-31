import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import copperImg from '../assets/images/tamrapatra_copper_surface_1798744701684.jpg';

interface SplashScreenProps {
  visible: boolean;
  onComplete: () => void;
}

/* Pre-computed floating golden ember coordinates (purely deterministic) */
const EMBERS = [
  { x: -180, y: -95, delay: 0.45, size: 3.5 },
  { x: 165, y: -110, delay: 0.52, size: 3 },
  { x: -135, y: 115, delay: 0.6, size: 2.8 },
  { x: 150, y: 95, delay: 0.48, size: 3.2 },
  { x: -75, y: -145, delay: 0.68, size: 2.5 },
  { x: 85, y: 145, delay: 0.58, size: 2.6 },
  { x: -225, y: 18, delay: 0.72, size: 3 },
  { x: 220, y: -15, delay: 0.64, size: 2.8 },
  { x: -25, y: 168, delay: 0.76, size: 2.4 },
  { x: 38, y: -165, delay: 0.5, size: 3 },
];

export const SplashScreen: React.FC<SplashScreenProps> = ({ visible, onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [doorsOpen, setDoorsOpen] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setDoorsOpen(false);

    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(onComplete, 250);
      return () => window.clearTimeout(quickTimer);
    }

    // Prevent background scroll while sanctuary doors are closed
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const openTimer = window.setTimeout(() => setDoorsOpen(true), 2250);
    const doneTimer = window.setTimeout(() => onComplete(), 3400);

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter') {
        setDoorsOpen(true);
        window.setTimeout(onComplete, 700);
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [visible, prefersReducedMotion, onComplete]);

  const handleSkip = () => {
    if (prefersReducedMotion) {
      onComplete();
      return;
    }
    setDoorsOpen(true);
    window.setTimeout(onComplete, 650);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Opening Tanushree Shirke Portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
        >
          {/* LEFT CARVED TEMPLE DOOR */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: doorsOpen ? '-100%' : '0%' }}
            transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-indigo-deep border-r border-haldi-bright/80 overflow-hidden"
            aria-hidden="true"
          >
            <img
              src={copperImg}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-[0.18] mix-blend-luminosity"
            />
            <div className="absolute inset-0 yantra-grid opacity-55" />
            {/* Recessed carved Chola panel frame on left door */}
            <div className="hidden sm:block absolute inset-y-10 left-8 right-6 border border-haldi/35" />
            <div className="hidden sm:block absolute inset-y-14 left-12 right-10 border border-haldi/20" />
            <div className="absolute inset-0 bg-gradient-to-l from-indigo-deep/10 via-indigo-deep/45 to-indigo-deep/85" />
          </motion.div>

          {/* RIGHT CARVED TEMPLE DOOR */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: doorsOpen ? '100%' : '0%' }}
            transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-indigo-deep border-l border-haldi-bright/80 overflow-hidden"
            aria-hidden="true"
          >
            <img
              src={copperImg}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-[0.18] mix-blend-luminosity"
            />
            <div className="absolute inset-0 yantra-grid opacity-55" />
            {/* Recessed carved Chola panel frame on right door */}
            <div className="hidden sm:block absolute inset-y-10 right-8 left-6 border border-haldi/35" />
            <div className="hidden sm:block absolute inset-y-14 right-12 left-10 border border-haldi/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-deep/10 via-indigo-deep/45 to-indigo-deep/85" />
          </motion.div>

          {/* Warm vertical golden dawn beam glowing between the parting doors */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={
              doorsOpen
                ? { opacity: [0.9, 0.55, 0], scaleX: [1, 8, 14] }
                : { opacity: [0, 0.75, 0.55], scaleX: 1 }
            }
            transition={{ duration: doorsOpen ? 0.95 : 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-1.5 bg-gradient-to-b from-transparent via-haldi-soft to-transparent"
            aria-hidden="true"
          />

          {/* CENTER SEAL, LOTUS MANDALA & INSCRIPTION */}
          <motion.div
            animate={
              doorsOpen
                ? { opacity: 0, scale: 1.08 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center justify-center px-6 text-center"
          >
            {/* Golden ember sparks radiating as the deepa lamp ignites */}
            <div className="pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
              {EMBERS.map((ember, idx) => (
                <motion.span
                  key={idx}
                  initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                  animate={{
                    x: ember.x,
                    y: ember.y,
                    opacity: [0, 0.95, 0],
                    scale: [0.4, 1.2, 0.2],
                  }}
                  transition={{
                    duration: 1.7,
                    delay: ember.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ width: ember.size, height: ember.size }}
                  className="absolute rounded-full bg-haldi-soft"
                />
              ))}
            </div>

            {/* Sacred Yantra & Padma Lotus blooming SVG */}
            <div className="relative w-48 h-48 sm:w-60 sm:h-60 flex items-center justify-center">
              <svg
                viewBox="0 0 240 240"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                {/* Outer drawn ring */}
                <motion.circle
                  cx="120"
                  cy="120"
                  r="112"
                  pathLength={1}
                  stroke="#DCA948"
                  strokeOpacity="0.8"
                  strokeWidth="1.2"
                  strokeDasharray={1}
                  initial={{ strokeDashoffset: 1 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                />
                {/* Inner dotted celestial orbit */}
                <motion.circle
                  cx="120"
                  cy="120"
                  r="98"
                  stroke="#E4BD6F"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                  strokeDasharray="2 7"
                  initial={{ opacity: 0, rotate: -25 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  transition={{ duration: 1.3, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: '120px 120px' }}
                />
                {/* Rotating 12-petal Padma lotus ring */}
                <motion.g
                  initial={{ opacity: 0, scale: 0.72, rotate: -30 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 1.25, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: '120px 120px' }}
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <path
                      key={i}
                      d="M120 18C112 36 112 52 120 66C128 52 128 36 120 18Z"
                      stroke="#DCA948"
                      strokeWidth="0.95"
                      fill="#DCA948"
                      fillOpacity={i % 2 === 0 ? '0.16' : '0.07'}
                      transform={`rotate(${i * 30} 120 120)`}
                    />
                  ))}
                </motion.g>
                {/* Interlocking Yantra squares */}
                <motion.rect
                  x="62"
                  y="62"
                  width="116"
                  height="116"
                  pathLength={1}
                  stroke="#E4BD6F"
                  strokeOpacity="0.65"
                  strokeWidth="1"
                  strokeDasharray={1}
                  initial={{ strokeDashoffset: 1 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.0, delay: 0.35 }}
                />
                <motion.rect
                  x="62"
                  y="62"
                  width="116"
                  height="116"
                  pathLength={1}
                  stroke="#DCA948"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                  strokeDasharray={1}
                  transform="rotate(45 120 120)"
                  initial={{ strokeDashoffset: 1 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.0, delay: 0.45 }}
                />
              </svg>

              {/* Center vermilion sindoor wax seal with TS monogram */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.25, type: 'spring', stiffness: 180, damping: 18 }}
                className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-sindoor border-2 border-haldi-bright flex items-center justify-center shadow-2xl"
              >
                <span className="font-serif text-[34px] sm:text-[40px] font-semibold tracking-[0.06em] text-ivory">
                  TS
                </span>
                {/* Subtle lamp glow halo */}
                <motion.span
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: [0, 0.55, 0.2], scale: [0.85, 1.35, 1.15] }}
                  transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute -inset-2 rounded-full border border-haldi-soft/60"
                  aria-hidden="true"
                />
              </motion.div>
            </div>

            {/* Name & epic poetic inscription */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.65 }}
              className="mt-7 font-mono text-[11px] tracking-[0.24em] text-haldi-soft uppercase"
            >
              Developer Portfolio
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 font-serif text-[clamp(2rem,5vw,3.4rem)] leading-none tracking-[0.08em] text-ivory font-semibold"
            >
              TANUSHREE SHIRKE
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.08 }}
              className="mt-3 font-serif italic text-[17px] sm:text-[19px] text-ivory-muted max-w-md"
            >
              “Every discovery begins as a spark in the dark.”
            </motion.p>

            {/* Thin golden opening progress bar */}
            <div className="mt-7 w-44 h-[1.5px] bg-indigo-line overflow-hidden" aria-hidden="true">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.15, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full w-full bg-gradient-to-r from-sindoor-bright via-haldi-bright to-ivory"
              />
            </div>
          </motion.div>

          {/* Accessible Skip button */}
          <motion.button
            type="button"
            onClick={handleSkip}
            initial={{ opacity: 0 }}
            animate={{ opacity: doorsOpen ? 0 : 1 }}
            transition={{ duration: 0.35, delay: 0.25 }}
            className="absolute bottom-7 right-6 sm:right-10 z-20 min-h-[42px] px-5 py-2 border border-haldi/65 bg-indigo-deep/80 text-ivory font-mono text-[11px] uppercase tracking-[0.16em] hover:bg-haldi hover:text-indigo-deep transition-colors"
          >
            Enter Archive
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
