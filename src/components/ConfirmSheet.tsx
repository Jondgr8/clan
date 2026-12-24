import type { ReactNode } from 'react';
import { Button } from './Button';
import styles from './ConfirmSheet.module.css';
import { Sheet } from './Sheet';

interface ConfirmSheetProps {
  /** 100pt picture above the title. */
  picture: ReactNode;
  title: string;
  text: string;
  cancel: string;
  confirm: string;
  variant: 'primary' | 'danger';
  busy: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

/** Figma 22806:149935: picture, question and two buttons. */
export function ConfirmSheet({ picture, title, text, cancel, confirm, variant, busy, onCancel, onConfirm }: ConfirmSheetProps) {
  return (
    <Sheet labelledBy="confirm-title" onDismiss={onCancel} locked={busy}>
      <div className={styles.message}>
        <div className={styles.picture}>{picture}</div>
        <h2 id="confirm-title" className={styles.title}>
          {title}
        </h2>
        <p className={styles.text}>{text}</p>
      </div>
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onCancel} disabled={busy}>
          {cancel}
        </Button>
        <Button variant={variant} onClick={onConfirm} busy={busy}>
          {confirm}
        </Button>
      </div>
    </Sheet>
  );
}
