import type { CSSProperties } from 'react';
import add from '@/assets/icons/add.svg';
import add16 from '@/assets/icons/add-16.svg';
import alert from '@/assets/icons/alert.svg';
import calendar from '@/assets/icons/calendar.svg';
import chat from '@/assets/icons/chat.svg';
import file from '@/assets/icons/file.svg';
import link from '@/assets/icons/link.svg';
import leave from '@/assets/icons/leave.svg';
import messages from '@/assets/icons/messages.svg';
import more from '@/assets/icons/more.svg';
import approved from '@/assets/icons/approved.svg';
import bookmark from '@/assets/icons/bookmark.svg';
import calendar10 from '@/assets/icons/calendar-10.svg';
import camera from '@/assets/icons/camera.svg';
import chevron from '@/assets/icons/chevron.svg';
import chevron20 from '@/assets/icons/chevron-20.svg';
import clock from '@/assets/icons/clock.svg';
import close from '@/assets/icons/close.svg';
import comment from '@/assets/icons/comment.svg';
import exportIcon from '@/assets/icons/export.svg';
import globalIcon from '@/assets/icons/global.svg';
import heart from '@/assets/icons/heart.svg';
import hourglass from '@/assets/icons/hourglass.svg';
import id from '@/assets/icons/id.svg';
import image from '@/assets/icons/image.svg';
import inbox from '@/assets/icons/inbox.svg';
import info from '@/assets/icons/info.svg';
import infoCircle from '@/assets/icons/info-circle.svg';
import lock10 from '@/assets/icons/lock-10.svg';
import lock14 from '@/assets/icons/lock-14.svg';
import lock20 from '@/assets/icons/lock-20.svg';
import locked from '@/assets/icons/locked.svg';
import members10 from '@/assets/icons/members-10.svg';
import members16 from '@/assets/icons/members-16.svg';
import mic from '@/assets/icons/mic.svg';
import minus from '@/assets/icons/minus.svg';
import plusSmall from '@/assets/icons/plus-small.svg';
import rejected from '@/assets/icons/rejected.svg';
import repeat from '@/assets/icons/repeat.svg';
import rocket10 from '@/assets/icons/rocket-10.svg';
import rocket14 from '@/assets/icons/rocket-14.svg';
import stars10 from '@/assets/icons/stars-10.svg';
import stars14 from '@/assets/icons/stars-14.svg';
import swap from '@/assets/icons/swap.svg';
import tick from '@/assets/icons/tick.svg';
import upload from '@/assets/icons/upload.svg';
import play from '@/assets/icons/play.svg';
import reply from '@/assets/icons/reply.svg';
import thumbsDown from '@/assets/icons/thumbs-down.svg';
import thumbsUp from '@/assets/icons/thumbs-up.svg';
import view from '@/assets/icons/view.svg';
import view20 from '@/assets/icons/view-20.svg';
import styles from './Icon.module.css';

/** File, then the size of the exported glyph and of its icon box, in design points. */
const ICONS = {
  add: [add, 12.67, 12.67, 16],
  'add-16': [add16, 12.17, 12.17, 16],
  alert: [alert, 18.17, 17.33, 20],
  calendar: [calendar, 17.83, 18.67, 20],
  chat: [chat, 18.17, 18.17, 20],
  file: [file, 10.92, 12.67, 14],
  link: [link, 35.33, 35.33, 40],
  leave: [leave, 16.5, 16.5, 20],
  messages: [messages, 55.83, 55.83, 64],
  more: [more, 16.5, 4, 20],
  approved: [approved, 8.96, 8.96, 10],
  bookmark: [bookmark, 12.17, 14.83, 16],
  'calendar-10': [calendar10, 8.92, 9.33, 10],
  camera: [camera, 18.17, 18.17, 20],
  chevron: [chevron, 5.29, 9.5, 16],
  'chevron-20': [chevron20, 6.79, 12, 20],
  clock: [clock, 14.83, 14.83, 16],
  close: [close, 24, 24, 24],
  comment: [comment, 14.83, 14.17, 16],
  export: [exportIcon, 14, 14, 14],
  global: [globalIcon, 18.17, 18.17, 20],
  heart: [heart, 14.83, 13.5, 16],
  hourglass: [hourglass, 7.5, 9.17, 10],
  id: [id, 15.67, 18.17, 20],
  image: [image, 15.75, 15.75, 18],
  inbox: [inbox, 43, 43, 48],
  info: [info, 17.92, 17.92, 20],
  'info-circle': [infoCircle, 18.17, 18.17, 20],
  'lock-10': [lock10, 7.67, 9.33, 10],
  'lock-14': [lock14, 10.83, 13.17, 14],
  'lock-20': [lock20, 14.83, 18.17, 20],
  locked: [locked, 17.33, 17.33, 20],
  'members-10': [members10, 10.17, 7.67, 10],
  'members-16': [members16, 16.17, 12.17, 16],
  mic: [mic, 14.83, 18.17, 20],
  minus: [minus, 12.17, 1.5, 16],
  'plus-small': [plusSmall, 9.5, 9.5, 12],
  rejected: [rejected, 8.96, 8.96, 10],
  repeat: [repeat, 14.83, 13.5, 16],
  'rocket-10': [rocket10, 9.33, 9.33, 10],
  'rocket-14': [rocket14, 13.17, 13.17, 14],
  'stars-10': [stars10, 9.33, 9.33, 10],
  'stars-14': [stars14, 13.17, 13.17, 14],
  swap: [swap, 14, 13.17, 20],
  tick: [tick, 13.17, 10.67, 20],
  upload: [upload, 16.5, 14.83, 20],
  play: [play, 10.33, 11, 16],
  reply: [reply, 11.96, 9.5, 16],
  'thumbs-down': [thumbsDown, 14.83, 12.83, 16],
  'thumbs-up': [thumbsUp, 14.83, 12.83, 16],
  view: [view, 14.83, 10.83, 16],
  'view-20': [view20, 18.17, 13.17, 20],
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
