import { useEffect, useEffectEvent, useRef } from 'react';

/** How often to look again while something else has the screen. */
const RETRY_MS = 400;

/**
 * Calls `onDue` once `interval` ms of visible time has passed since `active` last became true.
 * Time in a background tab doesn't count, and `isBlocked` holds the call back until it clears.
 */
export function useRecurringTrigger(
  interval: number,
  active: boolean,
  onDue: () => void,
  isBlocked: () => boolean,
) {
  const remaining = useRef(interval);
  const due = useEffectEvent(onDue);
  const blocked = useEffectEvent(isBlocked);

  useEffect(() => {
    if (!active) return;
    remaining.current = interval;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let startedAt = 0;

    const check = () => {
      timer = undefined;
      remaining.current = 0;
      if (blocked()) start(RETRY_MS);
      else due();
    };
    const start = (ms: number) => {
      startedAt = Date.now();
      timer = setTimeout(check, ms);
    };
    const onVisibility = () => {
      if (document.hidden) {
        if (timer === undefined) return;
        clearTimeout(timer);
        timer = undefined;
        remaining.current = Math.max(0, remaining.current - (Date.now() - startedAt));
      } else if (timer === undefined) {
        start(remaining.current);
      }
    };

    if (!document.hidden) start(interval);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [active, interval]);
}
