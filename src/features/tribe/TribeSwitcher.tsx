import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Icon } from '@/components/Icon';
import { Sheet } from '@/components/Sheet';
import { MembershipSheet } from './MembershipSheet';
import styles from './TribeSwitcher.module.css';
import { useTribes } from './TribesProvider';
import { displayName, type Tribe } from './types';
import { useMembership } from './useMembership';

/** Figma 22824:152596. Moves between joined tribes, or joins another. */
export function TribeSwitcher({ current, onClose }: { current: Tribe; onClose: () => void }) {
  const { tribes, joinedIds } = useTribes();
  const { busyIds, save } = useMembership();
  const navigate = useNavigate();
  const [joining, setJoining] = useState<Tribe | null>(null);

  // Replaces this tribe, so Back still leads out to the list.
  const open = (tribe: Tribe) => (tribe.id === current.id ? onClose() : navigate(`/tribes/${tribe.id}`, { replace: true }));

  if (joining) {
    return (
      <MembershipSheet
        tribe={joining}
        action="join"
        busy={busyIds.includes(joining.id)}
        onCancel={() => setJoining(null)}
        onConfirm={() => void save(joining, 'join').then((saved) => (saved ? open(joining) : setJoining(null)))}
      />
    );
  }

  const mine = joinedIds.flatMap((id) => tribes.find((tribe) => tribe.id === id) ?? []);
  const others = tribes.filter((tribe) => !joinedIds.includes(tribe.id));
  return (
    <Sheet labelledBy="switcher-title" onDismiss={onClose} tall>
      <header className={styles.header}>
        <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
          <Icon name="close" />
        </button>
        <h2 id="switcher-title" className={styles.title}>
          Tribes
        </h2>
      </header>
      <div className={styles.lists}>
        <h3 id="my-tribes">My Tribes</h3>
        <ul aria-labelledby="my-tribes">
          {mine.map((tribe) => (
            <li key={tribe.id}>
              <button type="button" aria-current={tribe.id === current.id || undefined} onClick={() => open(tribe)}>
                <Row tribe={tribe} />
                {tribe.id === current.id && <Icon name="tick" className={styles.tick} />}
              </button>
            </li>
          ))}
        </ul>
        {others.length > 0 && (
          <>
            <h3 id="explore-tribes">Explore Tribes</h3>
            <ul aria-labelledby="explore-tribes">
              {others.map((tribe) => (
                <li key={tribe.id}>
                  <button type="button" aria-label={`Join ${displayName(tribe)}`} onClick={() => setJoining(tribe)}>
                    <Row tribe={tribe} />
                    <span className={styles.plus}>
                      <Icon name="plus-small" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Sheet>
  );
}

function Row({ tribe }: { tribe: Tribe }) {
  return (
    <>
      <span className={styles.tile}>
        <img src={tribe.illustration} width={640} height={640} alt="" />
      </span>
      <span className={styles.name}>{displayName(tribe)}</span>
    </>
  );
}
