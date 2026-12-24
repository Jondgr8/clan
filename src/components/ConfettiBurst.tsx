import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

const COLOURS = ['#0060d6', '#7db8ff', '#ffb400', '#04912d'];
/** Every piece is off the bottom of the page by now. */
const LIFE = 4;
/** How quickly the air slows a piece down. */
const DRAG = 2.6;

interface Piece {
  x: number;
  y: number;
  delay: number;
  /** Distance it is thrown before the air stops it. */
  throwX: number;
  throwY: number;
  /** Steady falling speed once it has slowed down. */
  fall: number;
  size: number;
  ratio: number;
  angle: number;
  spin: number;
  tumble: number;
  sway: number;
  colour: string;
}

const between = (min: number, max: number) => min + Math.random() * (max - min);

function makePieces(canvas: HTMLCanvasElement, width: number, height: number): Piece[] {
  const unit = parseFloat(getComputedStyle(canvas).fontSize);
  const page = canvas.getBoundingClientRect();
  const popper = canvas.nextElementSibling!.firstElementChild!.getBoundingClientRect();
  // More for a larger page, up to what a phone-sized chip draws easily
  const count = Math.round(Math.min(320, Math.max(150, (width * height) / (1900 * unit * unit))));

  return Array.from({ length: count }, (_, index) => {
    // Two thirds shoot out of the popper, the rest come down from above
    const burst = index % 3 > 0;
    const x = burst ? popper.left - page.left + popper.width * 0.5 : between(0, width);
    const y = burst ? popper.top - page.top + popper.height * 0.5 : between(-160, -20) * unit;
    const delay = burst ? between(0.18, 0.3) : between(0.2, 0.9);
    const throwX = burst ? between(-0.62, 0.62) * width : between(-40, 40) * unit;
    const throwY = burst ? between(-0.45, 0.65) * height : 0;

    // Leaves the bottom at its own moment, always within LIFE
    const flight = between(2, LIFE) - delay;
    const slowed = 1 - Math.exp(-DRAG * flight);
    const fall = (height + 20 * unit - y - throwY * slowed) / (flight - slowed / DRAG);

    return {
      x,
      y,
      delay,
      throwX,
      throwY,
      fall,
      size: between(7, 12) * unit,
      ratio: between(0.4, 1),
      angle: between(0, Math.PI * 2),
      spin: between(-5, 5),
      tumble: between(4, 11),
      sway: between(6, 22) * unit,
      colour: COLOURS[index % COLOURS.length],
    };
  });
}

/**
 * One big burst that flutters down, leaves the page and removes itself. Not shown under reduced motion.
 * Goes right before the content, whose first child is the popper it comes out of.
 */
export function ConfettiBurst({ className }: { className: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(prefersReducedMotion);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const density = Math.min(window.devicePixelRatio, 2);
    canvas.width = width * density;
    canvas.height = height * density;
    const pieces = makePieces(canvas, width, height);
    const start = performance.now();

    let frame = requestAnimationFrame(function draw() {
      const elapsed = (performance.now() - start) / 1000;
      if (elapsed >= LIFE) {
        setDone(true);
        return;
      }
      context.setTransform(density, 0, 0, density, 0, 0);
      context.clearRect(0, 0, width, height);
      for (const piece of pieces) {
        const t = elapsed - piece.delay;
        if (t <= 0) continue;
        const slowed = 1 - Math.exp(-DRAG * t);
        const x = piece.x + piece.throwX * slowed + Math.sin(t * 3.2 + piece.angle) * piece.sway * slowed;
        const y = piece.y + piece.throwY * slowed + piece.fall * (t - slowed / DRAG);
        context.save();
        context.translate(x, y);
        context.rotate(piece.angle + piece.spin * t);
        // Turns over as it falls, showing its edge
        context.scale(1, Math.cos(piece.angle + piece.tumble * t));
        context.fillStyle = piece.colour;
        context.fillRect(-piece.size / 2, (-piece.size * piece.ratio) / 2, piece.size, piece.size * piece.ratio);
        context.restore();
      }
      frame = requestAnimationFrame(draw);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return done ? null : <canvas ref={ref} className={className} aria-hidden="true" />;
}
