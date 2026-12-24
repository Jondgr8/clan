import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: 'primary' | 'secondary' | 'danger' | 'danger-outline' | 'pending';
  /** 56pt high instead of 48. */
  large?: boolean;
  busy?: boolean;
}

export function Button({ variant, large = false, busy = false, className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      {...props}
      className={`${styles.button} ${styles[variant]} ${large ? styles.large : ''} ${className}`}
      aria-busy={busy || undefined}
      disabled={busy || props.disabled}
    />
  );
}
