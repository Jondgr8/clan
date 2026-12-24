import { ConfirmSheet } from '@/components/ConfirmSheet';
import { displayName, type Tribe } from './types';

interface MembershipSheetProps {
  tribe: Tribe;
  action: 'join' | 'leave';
  busy: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

const COPY = {
  /** Figma 22806:149935. */
  join: {
    title: (name: string) => `Join ${name}`,
    text: 'Connect with people who share your interests, discover relevant Clans, and be part of the conversation.',
    cancel: 'Cancel',
    confirm: 'Join tribe',
    variant: 'primary',
  },
  /** Figma 22806:151520. */
  leave: {
    title: (name: string) => `Leave ${name}?`,
    text: 'You’re about to leave this Tribe. You’ll no longer have access to its Clans, conversations, and content.',
    cancel: 'Stay in tribe',
    confirm: 'Leave tribe',
    variant: 'danger',
  },
} as const;

/** Confirms joining or leaving a tribe. */
export function MembershipSheet({ tribe, action, busy, onCancel, onConfirm }: MembershipSheetProps) {
  const { title, ...copy } = COPY[action];
  return (
    <ConfirmSheet
      {...copy}
      title={title(displayName(tribe))}
      picture={<img src={tribe.illustration} width={640} height={640} alt="" />}
      busy={busy}
      onCancel={onCancel}
      onConfirm={onConfirm}
    />
  );
}
