import { Button } from './Button';
import styles from './LoadError.module.css';

export function LoadError({ what, onRetry }: { what: string; onRetry: () => void }) {
  return (
    <div className={styles.error} role="alert">
      <p>Couldn't load {what}</p>
      <Button variant="primary" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}
