import { Screen } from '@/components/Screen';
import { useToast } from '@/components/Toast';
import { AddTribeCard } from './AddTribeCard';
import { TribeCard, TribeCardSkeleton } from './TribeCard';
import styles from './TribeScreen.module.css';
import type { Tribe } from './types';
import { useTribes } from './useTribes';

const singleLine = (name: string) => name.replace('\n', ' ');

export function TribeScreen() {
  const { status, tribes, retry, add, remove } = useTribes();
  const showToast = useToast();

  // Replace with navigation once the tribe detail design is supplied.
  const openTribe = (tribe: Tribe) => showToast(`${singleLine(tribe.name)} is coming soon`);

  async function addTribe(name: string) {
    const tribe = await add(name);
    showToast(`${tribe.name} added`, { label: 'Undo', onSelect: () => remove(tribe.id) });
  }

  return (
    // "Find you people" is the supplied copy, kept verbatim.
    <Screen title="Tribe" subtitle="Find you people, find your tribe">
      {status === 'error' ? (
        <div className={styles.error} role="alert">
          <p>Couldn't load tribes</p>
          <button type="button" className={styles.retry} onClick={retry}>
            Try again
          </button>
        </div>
      ) : (
        <ul className={styles.grid} aria-label="Tribes" aria-busy={status === 'loading'}>
          {status === 'loading'
            ? Array.from({ length: 6 }, (_, i) => (
                <li key={i}>
                  <TribeCardSkeleton />
                </li>
              ))
            : tribes.map((tribe) => (
                <li key={tribe.id}>
                  <TribeCard tribe={tribe} onSelect={openTribe} />
                </li>
              ))}
          {status === 'ready' && (
            <li key="add">
              <AddTribeCard existingNames={tribes.map((tribe) => singleLine(tribe.name))} onAdd={addTribe} />
            </li>
          )}
        </ul>
      )}
    </Screen>
  );
}
