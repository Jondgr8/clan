import { useState } from 'react';
import { useToast } from '@/components/Toast';
import { useTribes } from './TribesProvider';
import { displayName, type Tribe } from './types';

/** Joins and leaves tribes, reporting the outcome in a toast. */
export function useMembership() {
  const { setMembership } = useTribes();
  const showToast = useToast();
  const [busyIds, setBusyIds] = useState<string[]>([]);

  /** Resolves to whether it was saved. */
  async function save(tribe: Tribe, action: 'join' | 'leave'): Promise<boolean> {
    setBusyIds((ids) => [...ids, tribe.id]);
    try {
      await setMembership(tribe.id, action === 'join');
      showToast(`${action === 'join' ? 'Joined' : 'Left'} ${displayName(tribe)}`);
      return true;
    } catch {
      showToast(`Couldn't ${action} ${displayName(tribe)}`, {
        label: 'Try again',
        onSelect: () => void save(tribe, action),
      });
      return false;
    } finally {
      setBusyIds((ids) => ids.filter((id) => id !== tribe.id));
    }
  }

  return { busyIds, save };
}
