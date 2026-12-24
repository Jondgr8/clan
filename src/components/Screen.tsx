import type { ReactNode } from 'react';
import styles from './Screen.module.css';

interface ScreenProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/** Page shell shared by every screen: safe areas, content width and heading. */
export function Screen({ title, subtitle, children }: ScreenProps) {
  return (
    <main className={styles.screen}>
      <header className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </header>
      {children}
    </main>
  );
}
