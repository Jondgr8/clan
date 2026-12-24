import { useNavigate } from 'react-router';
import { Screen } from '@/components/Screen';
import { AddTribeCard } from './AddTribeCard';
import { TribeCard } from './TribeCard';
import { TribeGrid } from './TribeGrid';
import { useTribes } from './TribesProvider';

/** Figma 22096:109004. The tribes you have joined. */
export function TribeScreen() {
  const { tribes, joinedIds } = useTribes();
  const navigate = useNavigate();
  const joined = joinedIds.flatMap((id) => tribes.find((tribe) => tribe.id === id) ?? []);

  return (
    // "Find you people" is the supplied copy, kept verbatim.
    <Screen title="Tribe" subtitle="Find you people, find your tribe">
      <TribeGrid label="Your tribes">
        {joined.map((tribe) => (
          <TribeCard key={tribe.id} tribe={tribe} onSelect={() => navigate(`/tribes/${tribe.id}`)} />
        ))}
        <AddTribeCard />
      </TribeGrid>
    </Screen>
  );
}
