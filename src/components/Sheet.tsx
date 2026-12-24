import { useLayoutEffect, useRef, type ReactNode } from 'react';
import styles from './Sheet.module.css';

interface SheetProps {
  labelledBy: string;
  onDismiss: () => void;
  /** Ignore Escape and backdrop taps, e.g. while saving. */
  locked?: boolean;
  children: ReactNode;
}

/** Modal: a bottom sheet on phones, a centred dialog from tablet up. Mount to open. */
export function Sheet({ labelledBy, onDismiss, locked = false, children }: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null);

  // Layout effect, so close() runs while still attached and focus returns to the opener.
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={styles.sheet}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        if (!locked) onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && !locked) onDismiss();
      }}
    >
      <div className={styles.content}>{children}</div>
    </dialog>
  );
}
