import { Button } from '@/components/Button';
import { Sheet } from '@/components/Sheet';
import styles from './LeaveTribeSheet.module.css';
import { displayName, type Tribe } from './types';

interface LeaveTribeSheetProps {
  tribe: Tribe;
  busy: boolean;
  onStay: () => void;
  onLeave: () => void;
}

/** Figma 22806:151520. */
export function LeaveTribeSheet({ tribe, busy, onStay, onLeave }: LeaveTribeSheetProps) {
  return (
    <Sheet labelledBy="leave-tribe-title" onDismiss={onStay} locked={busy}>
      <div className={styles.message}>
        <img className={styles.illustration} src={tribe.illustration} width={640} height={640} alt="" />
        <h2 id="leave-tribe-title" className={styles.title}>
          Leave {displayName(tribe)}?
        </h2>
        <p className={styles.text}>
          You’re about to leave this Tribe. You’ll no longer have access to its Clans, conversations, and content.
        </p>
      </div>
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onStay} disabled={busy}>
          Stay in tribe
        </Button>
        <Button variant="danger" onClick={onLeave} busy={busy}>
          Leave tribe
        </Button>
      </div>
    </Sheet>
  );
}
