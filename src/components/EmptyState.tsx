import styles from './EmptyState.module.css';
import { Icon } from './Icon';

/** Figma 23048:57047. */
export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className={styles.empty}>
      <Icon name="inbox" className={styles.icon} />
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
    </div>
  );
}
