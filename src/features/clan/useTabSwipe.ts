import { useRef, type TouchEvent } from 'react';

/** Whether something between the finger and the panel scrolls sideways itself. */
function scrollsSideways(from: Element, panel: Element) {
  for (let element: Element | null = from; element && element !== panel; element = element.parentElement) {
    if (element.scrollWidth > element.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(element).overflowX)) return true;
  }
  return false;
}

/**
 * Moves between tabs with a sideways swipe. The panel follows the finger, and springs back when the
 * swipe is too short or there is no tab on that side.
 */
export function useTabSwipe(canMove: (step: 1 | -1) => boolean, move: (step: 1 | -1) => void) {
  const panel = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number; sideways: boolean } | null>(null);

  function release() {
    touch.current = null;
    if (!panel.current?.style.transform) return;
    panel.current.style.transition = 'transform 0.25s var(--ease-out)';
    panel.current.style.transform = '';
  }

  return {
    panel,
    handlers: {
      onTouchStart(event: TouchEvent) {
        const target = event.target as Element;
        // Photos and sheets open over the tabs, with swipes of their own
        const ignored = event.touches.length !== 1 || target.closest('dialog') || scrollsSideways(target, event.currentTarget);
        if (ignored) return release();
        touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY, sideways: false };
      },
      onTouchMove(event: TouchEvent) {
        const start = touch.current;
        if (!start || !panel.current) return;
        const x = event.touches[0].clientX - start.x;
        const y = event.touches[0].clientY - start.y;
        if (!start.sideways) {
          if (Math.max(Math.abs(x), Math.abs(y)) < 10) return;
          if (Math.abs(x) < Math.abs(y) * 1.5) return release();
          start.sideways = true;
        }
        panel.current.style.transition = 'none';
        panel.current.style.transform = `translateX(${canMove(x < 0 ? 1 : -1) ? x : x / 5}px)`;
      },
      onTouchEnd(event: TouchEvent) {
        const start = touch.current;
        const distance = start?.sideways ? event.changedTouches[0].clientX - start.x : 0;
        const step = distance < 0 ? 1 : -1;
        release();
        if (Math.abs(distance) > 60 && canMove(step)) move(step);
      },
      onTouchCancel: release,
    },
  };
}
