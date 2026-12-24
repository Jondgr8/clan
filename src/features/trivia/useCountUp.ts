import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

/** Runs from one number to another after a delay, easing out. Lands at once under reduced motion. */
export function useCountUp(from: number, to: number, delay: number, duration: number) {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? to : from));

  useEffect(() => {
    if (from === to || prefersReducedMotion()) return;
    const start = performance.now() + delay;
    let frame = requestAnimationFrame(function step() {
      const time = Math.min(1, Math.max(0, (performance.now() - start) / duration));
      setValue(from + (to - from) * (1 - (1 - time) ** 3));
      if (time < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [from, to, delay, duration]);

  return value;
}
