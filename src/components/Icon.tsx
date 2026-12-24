import type { CSSProperties } from 'react';
import add from '@/assets/icons/add.svg';
import approved from '@/assets/icons/approved.svg';
import bookmark from '@/assets/icons/bookmark.svg';
import calendar10 from '@/assets/icons/calendar-10.svg';
import chevron from '@/assets/icons/chevron.svg';
import clock from '@/assets/icons/clock.svg';
import close from '@/assets/icons/close.svg';
import comment from '@/assets/icons/comment.svg';
import heart from '@/assets/icons/heart.svg';
import hourglass from '@/assets/icons/hourglass.svg';
import image from '@/assets/icons/image.svg';
import inbox from '@/assets/icons/inbox.svg';
import info from '@/assets/icons/info.svg';
import lock10 from '@/assets/icons/lock-10.svg';
import lock14 from '@/assets/icons/lock-14.svg';
import members10 from '@/assets/icons/members-10.svg';
import members16 from '@/assets/icons/members-16.svg';
import plusSmall from '@/assets/icons/plus-small.svg';
import rejected from '@/assets/icons/rejected.svg';
import repeat from '@/assets/icons/repeat.svg';
import rocket10 from '@/assets/icons/rocket-10.svg';
import rocket14 from '@/assets/icons/rocket-14.svg';
import stars10 from '@/assets/icons/stars-10.svg';
import stars14 from '@/assets/icons/stars-14.svg';
import tick from '@/assets/icons/tick.svg';
import view from '@/assets/icons/view.svg';
import styles from './Icon.module.css';

/** File, then the size of the exported glyph and of its icon box, in design points. */
const ICONS = {
  add: [add, 12.67, 12.67, 16],
  approved: [approved, 8.96, 8.96, 10],
  bookmark: [bookmark, 12.17, 14.83, 16],
  'calendar-10': [calendar10, 8.92, 9.33, 10],
  chevron: [chevron, 5.29, 9.5, 16],
  clock: [clock, 14.83, 14.83, 16],
  close: [close, 24, 24, 24],
  comment: [comment, 14.83, 14.17, 16],
  heart: [heart, 14.83, 13.5, 16],
  hourglass: [hourglass, 7.5, 9.17, 10],
  image: [image, 15.75, 15.75, 18],
  inbox: [inbox, 43, 43, 48],
  info: [info, 17.92, 17.92, 20],
  'lock-10': [lock10, 7.67, 9.33, 10],
  'lock-14': [lock14, 10.83, 13.17, 14],
  'members-10': [members10, 10.17, 7.67, 10],
  'members-16': [members16, 16.17, 12.17, 16],
  'plus-small': [plusSmall, 9.5, 9.5, 12],
  rejected: [rejected, 8.96, 8.96, 10],
  repeat: [repeat, 14.83, 13.5, 16],
  'rocket-10': [rocket10, 9.33, 9.33, 10],
  'rocket-14': [rocket14, 13.17, 13.17, 14],
  'stars-10': [stars10, 9.33, 9.33, 10],
  'stars-14': [stars14, 13.17, 13.17, 14],
  tick: [tick, 13.17, 10.67, 20],
  view: [view, 14.83, 10.83, 16],
} as const;

export type IconName = keyof typeof ICONS;

/** One-colour Figma icon, used as a mask so it takes the current text colour. */
export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const [src, width, height, box] = ICONS[name];
  return (
    <span
      aria-hidden="true"
      className={`${styles.icon} ${className}`}
      style={{ '--src': `url("${src}")`, '--w': width, '--h': height, '--box': box } as CSSProperties}
    />
  );
}
