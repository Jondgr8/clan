import type { ReactNode } from 'react';
import styles from './Screen.module.css';

interface ScreenProps {
  /** Navigation bar, for screens reached from another screen. It then holds the h1. */
  topBar?: ReactNode;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/** Page shell shared by every screen: safe areas, content width and heading. */
export function Screen({ topBar, title, subtitle, children }: ScreenProps) {
  const Heading = topBar ? 'h2' : 'h1';
  return (
    <main className={styles.screen}>
      <div className={topBar ? styles.pinned : undefined}>
        {topBar}
        <header className={styles.header}>
          <Heading className={styles.title}>{title}</Heading>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </header>
      </div>
      {children}
    </main>
  );
}
