import calendar from '@/assets/events/calendar.svg';
import dotBlue from '@/assets/events/dot-blue.svg';
import dotOrange from '@/assets/events/dot-orange.svg';
import dotOrangeBig from '@/assets/events/dot-orange-big.svg';
import dotPurple from '@/assets/events/dot-purple.svg';
import starBlue from '@/assets/events/star-blue.svg';
import starCyan from '@/assets/events/star-cyan.svg';
import starSmall from '@/assets/events/star-small.svg';
import { Icon } from '@/components/Icon';
import { Sheet } from '@/components/Sheet';
import styles from './EventsSheet.module.css';

/** File, then left, top, width and height around the 116pt circle, in design points. */
const CONFETTI: [string, number, number, number, number][] = [
  [starBlue, 5, 76, 6, 6],
  [dotPurple, 5.3, 17, 3.46, 4],
  [dotPurple, 120.3, 10, 3.46, 4],
  [dotOrange, 108, 94, 4, 4],
  [dotBlue, 34, 113, 2, 2],
  [dotOrangeBig, 54, -4, 6, 6],
  [starCyan, 116, 54, 5, 5],
  [starSmall, 79.3, 108, 4.33, 5],
];

const points = (value: number) => `calc(${value} * var(--u))`;

/** Figma 21725:80562, for members: only the Clan Chief schedules events. */
export function EventsSheet({ onClose }: { onClose: () => void }) {
  return (
    <Sheet labelledBy="events-title" onDismiss={onClose}>
      <header className={styles.header}>
        <button type="button" aria-label="Close" onClick={onClose}>
          <Icon name="close" />
        </button>
        <h2 id="events-title">Event</h2>
      </header>
      <div className={styles.empty}>
        <div className={styles.art}>
          <span>
            <img src={calendar} alt="" />
          </span>
          {CONFETTI.map(([src, left, top, width, height], index) => (
            <img
              key={index}
              src={src}
              alt=""
              style={{ left: points(left), top: points(top), width: points(width), height: points(height) }}
            />
          ))}
        </div>
        <h3>There are no upcoming events</h3>
        <p>Events planned for your Clan will show up here</p>
      </div>
    </Sheet>
  );
}
