import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { scrollToTop } from '../utils/scroll';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.footer
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45 }}
      className="border-t border-gold-line/45 bg-obsidian"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="font-serif text-xl text-ivory">
              Tanushree Shirke
            </span>
            <span className="hidden sm:inline text-gold-line" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-ivory-dim">
              Computer Engineering Student · Developer
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-ivory-dim">
            © {year}
          </span>
          <a
            href="mailto:tanu.shirke06@gmail.com"
            className="font-mono text-[10px] tracking-[0.16em] uppercase text-ivory-dim transition-colors hover:text-gold-soft"
          >
            Email
          </a>
          <a
            href="https://github.com/Tanushirke-oss"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-[0.16em] uppercase text-ivory-dim transition-colors hover:text-gold-soft"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 border border-gold-line/70 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-muted hover:border-gold hover:text-gold-soft transition-colors"
            aria-label="Return to top of page"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3 h-3" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </motion.footer>
  );
};
