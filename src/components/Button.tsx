import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: 'primary' | 'secondary' | 'danger';
  busy?: boolean;
}

export function Button({ variant, busy = false, className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      {...props}
      className={`${styles.button} ${styles[variant]} ${className}`}
      aria-busy={busy || undefined}
      disabled={busy || props.disabled}
    />
  );
}
