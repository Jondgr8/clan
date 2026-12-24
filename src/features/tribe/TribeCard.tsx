import { compactCount, plural } from '@/lib/format';
import styles from './TribeCard.module.css';
import type { Tribe } from './types';

interface TribeCardProps {
  tribe: Tribe;
  onSelect: (tribe: Tribe) => void;
}

export function TribeCard({ tribe, onSelect }: TribeCardProps) {
  return (
    <button type="button" className={styles.card} onClick={() => onSelect(tribe)}>
      <span className={styles.panel} data-tint={tribe.tint}>
        {tribe.illustration ? (
          <img className={styles.illustration} src={tribe.illustration} alt="" draggable={false} />
        ) : (
          <span className={styles.initial} aria-hidden="true">
            {[...tribe.name][0]?.toUpperCase()}
          </span>
        )}
      </span>
      <span className={styles.body}>
        <span className={styles.name}>{tribe.name}</span>
        <span className={styles.meta}>
          {compactCount(tribe.clans)} {plural(tribe.clans, 'Clan')}
          <span className={styles.dot} aria-hidden="true" />
          {compactCount(tribe.members)} {plural(tribe.members, 'Member')}
        </span>
      </span>
    </button>
  );
}

export function TribeCardSkeleton() {
  return (
    <div className={`${styles.card} ${styles.skeleton}`} aria-hidden="true">
      <span className={styles.panel} />
      <span className={styles.body}>
        <span className={styles.barName} />
        <span className={styles.barMeta} />
      </span>
    </div>
  );
}
