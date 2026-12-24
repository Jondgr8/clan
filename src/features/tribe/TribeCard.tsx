import type { CSSProperties } from 'react';
import { useClans } from '@/features/clan/ClansProvider';
import { isUnderReview } from '@/features/clan/types';
import { compactCount, plural } from '@/lib/format';
import styles from './TribeCard.module.css';
import type { Tribe } from './types';

interface TribeCardProps {
  tribe: Tribe;
  onSelect: (tribe: Tribe) => void;
  /** Set where membership can be toggled: joined tribes are outlined. */
  joined?: boolean;
  busy?: boolean;
}

export function TribeCard({ tribe, onSelect, joined, busy = false }: TribeCardProps) {
  // The Tribe's own total doesn't include the Clans created here, which count once approved.
  const created = useClans().clans.filter((clan) => clan.tribeId === tribe.id && clan.submittedAt && !isUnderReview(clan));
  const clans = tribe.clans + created.length;
  return (
    <button
      type="button"
      className={styles.card}
      aria-pressed={joined}
      aria-busy={busy || undefined}
      onClick={() => !busy && onSelect(tribe)}
    >
      <span className={styles.panel} style={{ background: tribe.tint }}>
        <img
          className={styles.illustration}
          style={{ '--scale': tribe.illustrationScale } as CSSProperties}
          src={tribe.illustration}
          width={640}
          height={640}
          alt=""
          draggable={false}
        />
      </span>
      <span className={styles.body}>
        <span className={styles.name}>{tribe.name}</span>
        <span className={styles.meta}>
          {compactCount(clans)} {plural(clans, 'Clan')}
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
