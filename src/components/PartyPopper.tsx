import type { CSSProperties } from 'react';
import styles from './PartyPopper.module.css';

const BLUE = 'var(--color-brand)';
const SKY = '#7db8ff';
const GOLD = '#ffb400';
const GREEN = 'var(--color-green)';

/** Middle of each piece, width, height, turn in degrees, colour. */
const PIECES: [number, number, number, number, number, string][] = [
  [46, 22, 13, 6, -14, GOLD],
  [68, 13, 7, 7, 20, BLUE],
  [91, 18, 6, 12, 28, GREEN],
  [76, 36, 8, 8, 45, SKY],
  [114, 44, 8, 8, 12, GOLD],
  [100, 77, 13, 6, 24, BLUE],
  [88, 97, 7, 7, 40, GREEN],
  [24, 31, 6, 6, 30, SKY],
];
/** Where they fly out from. */
const MOUTH = [58, 62];

/** Goes off once when it appears. */
export function PartyPopper({ className = '' }: { className?: string }) {
  return (
    <svg className={`${styles.popper} ${className}`} viewBox="0 0 120 120" aria-hidden="true">
      <clipPath id="popper-cone">
        <path d="M36 44 76 84 20.5 106.5Q11 110 14 100Z" />
      </clipPath>
      <g className={styles.streamers} fill="none" strokeWidth="3" strokeLinecap="round">
        <path pathLength={1} stroke={BLUE} d="M62 56C72 58 78 53 80 47S88 38 96 38 108 27 107 17" transform="translate(0 6)" />
        <path pathLength={1} stroke={GOLD} d="M64 66C74 62 80 68 86 67S96 58 108 61" />
        <path pathLength={1} stroke={GREEN} d="M54 56C50 48 57 43 55 36S46 30 48 33" />
      </g>
      <g className={styles.cone}>
        <g clipPath="url(#popper-cone)">
          <path fill={BLUE} d="M0 20H100V120H0z" />
          <g stroke={SKY} strokeWidth="7">
            <path d="M22 50 72 100M8 64 58 114M-4 80 46 130" />
          </g>
        </g>
        <ellipse cx="56" cy="64" rx="28.3" ry="8" transform="rotate(45 56 64)" fill="#003a80" />
      </g>
      {PIECES.map(([x, y, width, height, turn, colour], index) => (
        <g
          key={index}
          className={styles.piece}
          style={{ '--x': `${MOUTH[0] - x}px`, '--y': `${MOUTH[1] - y}px`, '--delay': `${index * 0.02}s` } as CSSProperties}
        >
          <rect
            x={x - width / 2}
            y={y - height / 2}
            width={width}
            height={height}
            rx="1"
            fill={colour}
            transform={`rotate(${turn} ${x} ${y})`}
          />
        </g>
      ))}
    </svg>
  );
}
