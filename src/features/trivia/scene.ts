import { useLayoutEffect, type RefObject } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

/** Drawn in design points from the middle of the stage, like the CSS artwork around it. */
export interface Scene {
  context: CanvasRenderingContext2D;
  /** Half the stage, in design points. */
  halfWidth: number;
  halfHeight: number;
  /** CSS pixels in a design point. */
  unit: number;
}

/**
 * Calls `draw` every frame with the seconds since it started, on a cleared canvas filling its
 * parent, until it returns false. Under reduced motion it draws once, at `restingAt`.
 * `ruler` is an element `rulerWidth` design points wide, which gives the scale.
 */
export function useScene(
  canvas: RefObject<HTMLCanvasElement | null>,
  ruler: RefObject<HTMLElement | null>,
  rulerWidth: number,
  restingAt: number,
  draw: (scene: Scene, seconds: number) => boolean | void,
) {
  // Layout effect, so the last frame is cancelled before the elements it moves are gone
  useLayoutEffect(() => {
    const element = canvas.current!;
    const context = element.getContext('2d');
    if (!context) return;

    const paint = (seconds: number) => {
      const { clientWidth, clientHeight } = element;
      const density = Math.min(window.devicePixelRatio, 2);
      if (element.width !== Math.round(clientWidth * density)) element.width = Math.round(clientWidth * density);
      if (element.height !== Math.round(clientHeight * density)) element.height = Math.round(clientHeight * density);
      const unit = ruler.current!.offsetWidth / rulerWidth;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, element.width, element.height);
      const scale = density * unit;
      context.setTransform(scale, 0, 0, scale, element.width / 2, element.height / 2);
      return draw(
        { context, halfWidth: clientWidth / unit / 2, halfHeight: clientHeight / unit / 2, unit },
        seconds,
      );
    };

    if (prefersReducedMotion()) {
      paint(restingAt);
      return;
    }
    const start = performance.now();
    paint(0);
    let frame = requestAnimationFrame(function step() {
      if (paint((performance.now() - start) / 1000) !== false) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
    // Each scene plays once, from when it appears
  }, []);
}

export function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  return image;
}

export const clamp = (value: number) => Math.min(1, Math.max(0, value));
export const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
/** 0 to 1 between two moments, starting and stopping gently. */
export const between = (from: number, to: number, time: number) => {
  const x = clamp((time - from) / (to - from));
  return x * x * (3 - 2 * x);
};
