import type { ButtonHTMLAttributes } from 'react';
import styles from './GameButton.module.css';

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** The 54pt button with 20pt text. The default is 44pt with 16pt text. */
  large?: boolean;
}

export function GameButton({ large = false, children, ...props }: GameButtonProps) {
  return (
    <button type="button" className={`${styles.button} ${large ? styles.large : ''}`} {...props}>
      <span className={styles.face} aria-hidden="true" />
      <span className={styles.label}>{children}</span>
    </button>
  );
}
