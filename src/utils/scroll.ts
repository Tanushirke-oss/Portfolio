const getScrollBehavior = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

export const scrollToSection = (id: string): void => {
  document.getElementById(id)?.scrollIntoView({
    behavior: getScrollBehavior(),
    block: 'start',
  });
};

export const scrollToTop = (): void => {
  window.scrollTo({ top: 0, behavior: getScrollBehavior() });
};
