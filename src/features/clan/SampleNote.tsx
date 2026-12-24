import type { ReactNode } from 'react';
import styles from './SampleNote.module.css';

/** Says that people or their words are made up. Kept wherever they appear next to a real person. */
export function SampleNote({ children }: { children: ReactNode }) {
  return <p className={styles.note}>{children}</p>;
}
