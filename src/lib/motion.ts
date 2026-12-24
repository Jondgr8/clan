/** For motion driven from JavaScript. CSS animations are handled in global.css. */
export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
