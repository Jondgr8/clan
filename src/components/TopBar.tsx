import type { ReactNode } from 'react';
import { BackButton } from './BackButton';
import styles from './TopBar.module.css';

interface TopBarProps {
  title: string;
  /** Where Back goes when this screen was opened directly, with no history. */
  fallback: string;
  /** Button at the right edge. */
  action?: ReactNode;
}

export function TopBar({ title, fallback, action }: TopBarProps) {
  return (
    <div className={styles.bar}>
      <BackButton fallback={fallback} />
      <h1 className={styles.title}>{title}</h1>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
