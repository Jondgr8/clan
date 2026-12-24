import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/motion';
import styles from './Trivia.module.css';

/* Taken from the card, the buttons and the emblems */
const COLOURS = ['#ffb400', '#f0be00', '#ffe08a', '#ffffff', '#3c83bb'];
const PIECES = 72;
const LIFE = 2100;
const GRAVITY = 1150;
const DRAG = 1.9;

interface Piece {
  /** How far it drifts from the middle, -1 to 1 of the room there is. */
  reach: number;
  lift: number;
  size: number;
  ratio: number;
  spin: number;
  tumble: number;
  sway: number;
  colour: string;
}

const between = (min: number, max: number) => min + Math.random() * (max - min);

function makePiece(_: unknown, index: number): Piece {
  return {
    reach: (index % 2 ? 1 : -1) * between(0.08, 1),
    lift: between(380, 900),
    size: between(6, 10),
    ratio: between(0.4, 0.75),
    spin: between(-6, 6),
    tumble: between(5, 11),
    sway: between(0, Math.PI * 2),
    colour: COLOURS[index % COLOURS.length],
  };
}

/** One burst from the emblems above the headline, then it removes itself. Not shown under reduced motion. */
export function Confetti() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(prefersReducedMotion);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;

    const { width, height } = element.getBoundingClientRect();
    const density = Math.min(window.devicePixelRatio, 2);
    element.width = width * density;
    element.height = height * density;

    // Same scale as the artwork, so the burst suits a phone and a large screen alike
    const unit = element.parentElement!.querySelector('[data-card]')!.clientWidth / 343;
    // Always lands on screen: across a phone, or a little past the card on anything wider
    const room = Math.min(width / unit / 2, 340);
    const pieces = Array.from({ length: PIECES }, makePiece);
    const start = performance.now();

    let frame = requestAnimationFrame(function draw() {
      const elapsed = performance.now() - start;
      if (elapsed >= LIFE) {
        setDone(true);
        return;
      }
      const t = elapsed / 1000;
      const travelled = (1 - Math.exp(-DRAG * t)) / DRAG;
      context.setTransform(density * unit, 0, 0, density * unit, (width / 2) * density, (height / 2) * density);
      context.clearRect(-width / unit, -height / unit, (2 * width) / unit, (2 * height) / unit);
      context.globalAlpha = Math.min(1, (LIFE - elapsed) / 500);
      for (const piece of pieces) {
        const x = piece.reach * (50 + (room - 50) * travelled * DRAG);
        // Falls towards a steady speed, as paper does
        const fall = (GRAVITY / DRAG) * (t - travelled) * 0.62;
        const y = -130 - piece.lift * travelled + fall;
        context.save();
        context.translate(x + Math.sin(t * 4 + piece.sway) * 7 * t, y);
        context.rotate(piece.sway + piece.spin * t);
        context.scale(1, Math.cos(piece.sway + piece.tumble * t));
        context.fillStyle = piece.colour;
        context.fillRect(-piece.size / 2, (-piece.size * piece.ratio) / 2, piece.size, piece.size * piece.ratio);
        context.restore();
      }
      frame = requestAnimationFrame(draw);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return done ? null : <canvas ref={canvas} className={styles.confetti} aria-hidden="true" />;
}
