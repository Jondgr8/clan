import { useEffect, useRef, useState } from 'react';
import chestClosed from '@/assets/trivia/chest-closed.svg';
import hook from '@/assets/trivia/hook.svg';
import ropeImage from '@/assets/trivia/rope.webp';
import { loadImage, useScene } from './scene';
import styles from './Trivia.module.css';

const { PI, sin, cos, exp, sqrt, min, max } = Math;

/** Where the rope is tied, from the middle of the stage. */
const KNOT = -87;
const ROPE_WIDTH = 10;
/** Design points for each pixel of the rope artwork, along its length. */
const ROPE_GRAIN = 567 / 666;
const SEGMENT = 4;
/** Seconds the chest falls before the rope catches it. */
const FALL = 0.42;

/** The chest drops in on a rope that goes slack, catches, bends as it swings, and is let go. */
export function HangingChest({ released }: { released: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const chest = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLImageElement>(null);
  const [rope] = useState(() => loadImage(ropeImage));
  const latestReleased = useRef(released);
  const releasedAt = useRef<number | null>(null);
  useEffect(() => {
    latestReleased.current = released;
  });

  useScene(canvas, chest, 225, 10, ({ context, halfHeight, unit }, t) => {
    if (latestReleased.current && releasedAt.current === null) releasedAt.current = t;
    const free = releasedAt.current === null ? 0 : t - releasedAt.current;

    // Tied off above the screen
    const top = -halfHeight - 40;
    const length = KNOT - top;
    const caught = max(0, t - FALL);

    // How far above rest the chest is: falling, then stretching the rope and bouncing back
    const above =
      t < FALL
        ? (halfHeight + 110) * (1 - (t / FALL) ** 2)
        : -24 * exp(-4.2 * caught) * sin(2 * PI * 2 * caught);
    const swing = 0.085 * exp(-1.35 * t) * sin(2 * PI * 0.85 * t + 0.5);
    // Let go, the loose end is snatched up and out
    const snatched = (length + 80) * (free / 0.5) ** 2;
    const reach = max(1, length - above - snatched);
    const end = { x: sin(swing) * reach, y: top + cos(swing) * reach };

    // The rope keeps its length, so whatever the drop doesn't use becomes waves in it
    const slack = max(0, above);
    const loose = min(30, sqrt(reach * slack) / PI);
    const lag = 26 * exp(-0.8 * t) * cos(2 * PI * 0.85 * t + 0.5);
    const shudder = 7 * exp(-3 * caught);
    const whip = 34 * (1 - exp(-14 * free));
    const offset = (s: number) =>
      loose * sin(2 * PI * s + 0.6 * sin(PI * s)) +
      (lag + 6 * sin(1.8 * t + 0.4)) * sin(PI * s) +
      // Never quite straight: a lazy S that drifts along it
      14 * sin(2 * PI * s) * cos(1.1 * t - 2) +
      5 * sin(3 * PI * s) * sin(2.3 * t) +
      shudder * sin(4 * PI * s) * cos(34 * caught) +
      whip * s * s * sin(7 * s - 17 * free);

    const count = Math.ceil(max(60, reach) / SEGMENT);
    const at = (s: number) => {
      const o = offset(s);
      return { x: end.x * s + o * cos(swing), y: top + (end.y - top) * s - o * sin(swing) };
    };
    // Drawn upwards from the knot, so the strands stay put where they meet the chest
    if (rope.complete && rope.naturalHeight && free < 0.5) {
      let along = 0;
      let below = at(1);
      for (let i = count - 1; i >= 0; i--) {
        const point = at(i / count);
        const dx = below.x - point.x;
        const dy = below.y - point.y;
        const size = Math.hypot(dx, dy);
        const taken = size / ROPE_GRAIN;
        const from = rope.naturalHeight - ((along + taken) % (rope.naturalHeight - taken)) - 0.001;
        context.save();
        context.translate((point.x + below.x) / 2, (point.y + below.y) / 2);
        context.rotate(Math.atan2(dy, dx) - PI / 2);
        context.drawImage(
          rope,
          0,
          max(0, from),
          rope.naturalWidth,
          taken,
          -ROPE_WIDTH / 2,
          -size / 2 - 0.5,
          ROPE_WIDTH,
          size + 1,
        );
        context.restore();
        along += taken;
        below = point;
      }
    }

    // The chest hangs from the knot: it follows the swing and rocks a little on the catch
    const rock = 0.055 * exp(-2.4 * caught) * sin(2 * PI * 1.5 * caught);
    const loosened = at(1);
    const shift = (x: number, y: number) => `translate(${x * unit}px, ${(y - KNOT) * unit}px)`;
    chest.current!.style.transform = `${shift(end.x, end.y)} rotate(${-swing - rock}rad)`;
    ring.current!.style.transform = shift(loosened.x, loosened.y);
    return free < 0.6;
  });

  return (
    <>
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
      <img ref={ring} className={styles.hook} src={hook} alt="" />
      <div ref={chest} className={styles.chestClosed}>
        {!released && <img src={chestClosed} alt="Treasure chest" />}
      </div>
    </>
  );
}
