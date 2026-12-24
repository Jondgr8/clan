import { Children, isValidElement, type ReactNode } from 'react';
import { Button } from '@/components/Button';
import { TribeCardSkeleton } from './TribeCard';
import styles from './TribeGrid.module.css';
import { useTribes } from './TribesProvider';

interface TribeGridProps {
  label: string;
  /** One more column on desktop, for the long catalogue. */
  dense?: boolean;
  children: ReactNode;
}

/** Card grid that also covers the loading and error states. */
export function TribeGrid({ label, dense = false, children }: TribeGridProps) {
  const { status, retry } = useTribes();

  if (status === 'error') {
    return (
      <div className={styles.error} role="alert">
        <p>Couldn't load tribes</p>
        <Button variant="primary" onClick={retry}>
          Try again
        </Button>
      </div>
    );
  }

  const loading = status === 'loading';
  const items: ReactNode = loading ? Array.from({ length: 6 }, (_, i) => <TribeCardSkeleton key={i} />) : children;
  return (
    <ul className={styles.grid} data-dense={dense || undefined} aria-label={label} aria-busy={loading}>
      {Children.toArray(items).map((item, index) => (
        <li key={isValidElement(item) ? item.key : index}>{item}</li>
      ))}
    </ul>
  );
}
