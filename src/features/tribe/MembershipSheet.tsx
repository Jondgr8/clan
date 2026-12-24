import { Button } from '@/components/Button';
import { Sheet } from '@/components/Sheet';
import styles from './MembershipSheet.module.css';
import { displayName, type Tribe } from './types';

interface MembershipSheetProps {
  tribe: Tribe;
  action: 'join' | 'leave';
  busy: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

const COPY = {
  /** Figma 22799:146267. */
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
  const copy = COPY[action];
  return (
    <Sheet labelledBy="membership-title" onDismiss={onCancel} locked={busy}>
      <div className={styles.message}>
        <img className={styles.illustration} src={tribe.illustration} width={640} height={640} alt="" />
        <h2 id="membership-title" className={styles.title}>
          {copy.title(displayName(tribe))}
        </h2>
        <p className={styles.text}>{copy.text}</p>
      </div>
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onCancel} disabled={busy}>
          {copy.cancel}
        </Button>
        <Button variant={copy.variant} onClick={onConfirm} busy={busy}>
          {copy.confirm}
        </Button>
      </div>
    </Sheet>
  );
}
