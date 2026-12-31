import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, RotateCcw, Terminal } from 'lucide-react';
import { CONTACT_CONTENT } from '../data/portfolio';
import { scrollToTop } from '../utils/scroll';

interface FooterProps {
  onOpenTerminal: () => void;
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerminal, onReplayIntro }) => {
  const year = new Date().getFullYear();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.footer
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className="border-t-2 border-haldi/70 bg-indigo-deep text-ivory"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-center sm:text-left">
          <span className="font-serif text-[22px] font-semibold text-ivory">
            {CONTACT_CONTENT.name}
          </span>
          <span className="hidden sm:inline text-haldi/60" aria-hidden="true">
            ·
          </span>
          <span className="text-[13px] text-ivory-muted">
            Computer Engineering Student · Developer
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <span className="font-mono text-[11px] text-ivory-dim tabular-nums">
            © {year}
          </span>
          <a
            href={`mailto:${CONTACT_CONTENT.email}`}
            className="archive-link archive-link-gold text-[13px] text-ivory-muted hover:text-haldi-soft transition-colors"
          >
            Email
          </a>
          <a
            href={CONTACT_CONTENT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="archive-link archive-link-gold text-[13px] text-ivory-muted hover:text-haldi-soft transition-colors"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 text-[12px] font-mono text-ivory-dim hover:text-haldi-soft transition-colors"
            aria-label="Replay opening splash screen"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>Intro</span>
          </button>
          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex items-center gap-1.5 text-[12px] font-mono text-ivory-dim hover:text-haldi-soft transition-colors"
            aria-label="Open archive terminal (Ctrl+K)"
          >
            <Terminal className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>Terminal</span>
          </button>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[40px] items-center gap-2 px-4 py-2 border border-haldi/70 text-[12px] text-ivory hover:bg-haldi hover:text-indigo-deep transition-colors"
            aria-label="Return to top of page"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.footer>
  );
};
