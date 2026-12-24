import { useState } from 'react';
import { Screen } from '@/components/Screen';
import { useToast } from '@/components/Toast';
import { TopBar } from '@/components/TopBar';
import { MembershipSheet } from './MembershipSheet';
import { TribeCard } from './TribeCard';
import { TribeGrid } from './TribeGrid';
import { useTribes } from './TribesProvider';
import { displayName, type Tribe } from './types';

/** Figma 22806:147535. Every tribe; joined ones are outlined. */
export function JoinTribeScreen() {
  const { tribes, joinedIds, setMembership } = useTribes();
  const showToast = useToast();
  const [busyIds, setBusyIds] = useState<string[]>([]);
  // The action is fixed when the sheet opens, so it can't flip as the save lands.
  const [confirming, setConfirming] = useState<{ tribe: Tribe; action: 'join' | 'leave' } | null>(null);

  async function save(tribe: Tribe, join: boolean) {
    setBusyIds((ids) => [...ids, tribe.id]);
    try {
      await setMembership(tribe.id, join);
      showToast(`${join ? 'Joined' : 'Left'} ${displayName(tribe)}`);
    } catch {
      showToast(`Couldn't ${join ? 'join' : 'leave'} ${displayName(tribe)}`, {
        label: 'Try again',
        onSelect: () => void save(tribe, join),
      });
    } finally {
      setBusyIds((ids) => ids.filter((id) => id !== tribe.id));
    }
  }

  return (
    <Screen topBar={<TopBar title="Join tribe" fallback="/" />} title="Discover more communities">
      <TribeGrid label="All tribes" dense>
        {tribes.map((tribe) => {
          const joined = joinedIds.includes(tribe.id);
          return (
            <TribeCard
              key={tribe.id}
              tribe={tribe}
              joined={joined}
              busy={busyIds.includes(tribe.id)}
              onSelect={() => setConfirming({ tribe, action: joined ? 'leave' : 'join' })}
            />
          );
        })}
      </TribeGrid>
      {confirming && (
        <MembershipSheet
          {...confirming}
          busy={busyIds.includes(confirming.tribe.id)}
          onCancel={() => setConfirming(null)}
          onConfirm={() => void save(confirming.tribe, confirming.action === 'join').then(() => setConfirming(null))}
        />
      )}
    </Screen>
  );
}
