import { useState } from 'react';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { MembershipSheet } from './MembershipSheet';
import { TribeCard } from './TribeCard';
import { TribeGrid } from './TribeGrid';
import { useTribes } from './TribesProvider';
import type { Tribe } from './types';
import { useMembership } from './useMembership';

/** Figma 22806:147535. Every tribe; joined ones are outlined. */
export function JoinTribeScreen() {
  const { tribes, joinedIds } = useTribes();
  const { busyIds, save } = useMembership();
  // The action is fixed when the sheet opens, so it can't flip as the save lands.
  const [confirming, setConfirming] = useState<{ tribe: Tribe; action: 'join' | 'leave' } | null>(null);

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
          onConfirm={() => void save(confirming.tribe, confirming.action).then(() => setConfirming(null))}
        />
      )}
    </Screen>
  );
}
