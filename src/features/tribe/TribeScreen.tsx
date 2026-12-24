import { Screen } from '@/components/Screen';
import { useToast } from '@/components/Toast';
import { AddTribeCard } from './AddTribeCard';
import { TribeCard } from './TribeCard';
import { TribeGrid } from './TribeGrid';
import { useTribes } from './TribesProvider';
import { displayName, type Tribe } from './types';

/** Figma 22096:109004. The tribes you have joined. */
export function TribeScreen() {
  const { tribes, joinedIds } = useTribes();
  const showToast = useToast();
  const joined = joinedIds.flatMap((id) => tribes.find((tribe) => tribe.id === id) ?? []);

  // Replace with navigation once the tribe detail design is supplied.
  const openTribe = (tribe: Tribe) => showToast(`${displayName(tribe)} is coming soon`);

  return (
    // "Find you people" is the supplied copy, kept verbatim.
    <Screen title="Tribe" subtitle="Find you people, find your tribe">
      <TribeGrid label="Your tribes">
        {joined.map((tribe) => (
          <TribeCard key={tribe.id} tribe={tribe} onSelect={openTribe} />
        ))}
        <AddTribeCard />
      </TribeGrid>
    </Screen>
  );
}
