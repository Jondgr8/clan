import { useRef, useState } from 'react';
import cardImage from '@/assets/trivia/card.webp';
import chestOpen from '@/assets/trivia/chest-open.svg';
import { between, clamp, loadImage, mix, useScene } from './scene';
import styles from './Trivia.module.css';

const { PI, sin, cos, exp, abs, max } = Math;

const WIDTH = 343;
const HEIGHT = 540;
const STRIPS = 135;
/** The front rim of the open chest. Below it, the sheet is still inside. */
const RIM = 2;
/** Small enough to come through the opening. */
const FOLDED_SCALE = 0.44;

/* Seconds after the lid opens */
const RISE = 0.3;
const CLEAR = 1.0;
/** Flat and in place, where the question card takes over. */
export const PAPER_LANDS = 1.65;

const CREASE_SHADE = 'rgb(0 20 50 / 0.16)';
const CREASE_LIGHT = 'rgb(255 255 255 / 0.16)';

/** How far the sheet leans away from us at a point down its length (0 to 1), in radians. */
function lean(v: number, t: number) {
  // Folded in three, opening out with a little spring
  const opening = max(0, t - 0.85);
  const fold = exp(-4.2 * opening) * cos(8 * opening);
  const panel = v * 3;
  const creased = [0.8, -0.85, 0.75][Math.min(2, Math.floor(panel))];
  // The top edge has been rolled the longest, so it uncurls last
  const curl = v < 0.2 ? 0.9 * (1 - v / 0.2) ** 2 * (1 - between(1.1, 1.55, t)) : 0;
  const ripple = 0.62 * sin(2 * PI * 1.2 * v - 9 * t) * (1 - between(1.0, PAPER_LANDS, t));
  return (1 - between(1.35, PAPER_LANDS, t)) * (creased * fold * 0.75 + curl + ripple);
}

/** The lid opens and the card comes up out of the chest as a sheet of paper, then forward. */
export function OpenChest({ label }: { label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const chest = useRef<HTMLDivElement>(null);
  const [card] = useState(() => loadImage(cardImage));

  useScene(canvas, chest, 221, 0, ({ context, halfWidth }, t) => {
    // Stays under the card for a moment, so there is never a gap between the two
    if (t > PAPER_LANDS + 0.35) return false;
    if (t < RISE || !card.complete || !card.naturalHeight) return true;

    const forward = clamp((t - CLEAR) / (PAPER_LANDS - CLEAR));
    // Gathers speed out of the chest, then settles just past its size and back
    const eased = 1 - (1 - forward) ** 2 * (1 + 2 * forward);
    const landing = eased + 0.05 * sin(PI * forward) * forward;
    const scale = mix(FOLDED_SCALE, 1, landing);
    const strip = HEIGHT / STRIPS;

    const strips = Array.from({ length: STRIPS }, (_, i) => lean((i + 0.5) / STRIPS, t));
    const tall = strips.reduce((sum, angle) => sum + cos(angle) * strip * scale, 0);

    // Pulled up until the bottom edge is over the rim, then brought forward to the middle
    const pulled = between(RISE, CLEAR, t);
    const topInChest = mix(RIM + 6, RIM - tall - 8, pulled);
    const bottom = mix(topInChest + tall, HEIGHT / 2, landing);

    context.save();
    if (t < CLEAR) {
      context.beginPath();
      context.rect(-halfWidth, -2000, halfWidth * 2, 2000 + RIM);
      context.clip();
    }
    const calm = 1 - between(CLEAR, PAPER_LANDS - 0.1, t);
    const tilt = calm * between(RISE, CLEAR - 0.1, t) * 0.07 * sin(5.5 * (t - RISE));
    context.translate(0, bottom);
    context.rotate(tilt);

    const grain = card.naturalHeight / STRIPS;
    let y = -tall;
    let depth = 0;
    strips.forEach((angle, i) => {
      const height = cos(angle) * strip * scale;
      depth += sin(angle) * strip;
      const width = WIDTH * scale * (1 - depth / 1500);
      const drift = calm * 5 * sin((i / STRIPS) * 5 - 7 * t) * (1 - i / STRIPS);
      const x = drift - width / 2;
      // Overlaps the next strip a touch, so no seams show
      const spill = i < STRIPS - 1 ? 0.75 : 0;
      context.globalCompositeOperation = 'source-over';
      context.drawImage(
        card,
        0,
        i * grain,
        card.naturalWidth,
        grain * (1 + spill / strip),
        x,
        y,
        width,
        height + spill * scale,
      );
      y += height;
    });

    // Light from above: whatever leans back catches it, whatever leans forward falls into shade
    context.globalCompositeOperation = 'source-atop';
    y = -tall;
    for (const angle of strips) {
      const height = cos(angle) * strip * scale;
      const light = sin(angle);
      if (abs(light) > 0.004) {
        context.fillStyle = light > 0 ? `rgb(255 255 255 / ${light * 0.34})` : `rgb(0 14 40 / ${-light * 0.55})`;
        context.fillRect(-WIDTH, y, WIDTH * 2, height);
      }
      y += height;
    }
    // The folds leave a mark. Trivia.module.css draws the same two on the card itself
    for (const third of [1, 2]) {
      const fold = -tall + strips.slice(0, (STRIPS / 3) * third).reduce((sum, a) => sum + cos(a) * strip * scale, 0);
      context.fillStyle = CREASE_SHADE;
      context.fillRect(-WIDTH, fold - scale, WIDTH * 2, scale);
      context.fillStyle = CREASE_LIGHT;
      context.fillRect(-WIDTH, fold, WIDTH * 2, scale);
    }
    context.restore();
    return true;
  });

  return (
    <>
      <div className={styles.chestLeaving}>
        <div ref={chest} className={styles.chestOpen}>
          <img src={chestOpen} alt={label} />
        </div>
      </div>
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
    </>
  );
}
