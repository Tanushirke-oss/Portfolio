import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';
import { scrollToSection, scrollToTop } from '../utils/scroll';

export const SectionIndex: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>('home');
  const [showTop, setShowTop] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observers: IntersectionObserver[] = [];
    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(item.id);
          });
        },
        { rootMargin: '-38% 0px -48% 0px', threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <>
      {/* Quiet desktop right-edge archive index rail */}
      <aside
        aria-label="Section index"
        className="hidden 2xl:flex fixed right-7 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="group flex items-center gap-2.5 text-right focus-visible:outline-offset-2"
              aria-label={`Jump to ${item.label}`}
              aria-current={isActive ? 'location' : undefined}
            >
              <span
                className={`font-mono text-[10px] tracking-[0.14em] tabular-nums transition-colors duration-200 ${
                  isActive
                    ? 'text-parchment'
                    : 'text-ivory-dim/65 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                }`}
              >
                {item.number} {item.label}
              </span>
              <span
                className={`h-px transition-all duration-200 ${
                  isActive
                    ? 'w-7 bg-sandstone'
                    : 'w-3.5 bg-bronze-line group-hover:w-5 group-hover:bg-bronze'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </aside>

      {/* Quiet floating back-to-top bookmark shown only after scrolling down */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            aria-label="Back to top"
            className="hidden sm:inline-flex fixed right-6 bottom-6 z-30 h-11 w-11 items-center justify-center border border-bronze/70 bg-charcoal-deep/92 text-parchment backdrop-blur-sm hover:border-parchment hover:bg-walnut transition-colors"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={1.6} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
