import { demoState, wait } from '@/lib/simulate';
import { readStored, writeStored } from '@/lib/storage';
import { seedTribes } from './seed';
import { TINTS, type Tribe } from './types';

/* The only module that knows where tribes come from. Swap these three
   functions for API calls when a backend exists; the UI will not change. */

const KEY = 'added-tribes';

const isTribe = (value: unknown): value is Tribe => {
  const t = value as Partial<Tribe> | null;
  return (
    typeof t === 'object' && t !== null &&
    typeof t.id === 'string' && typeof t.name === 'string' &&
    typeof t.clans === 'number' && typeof t.members === 'number' &&
    TINTS.includes(t.tint as Tribe['tint'])
  );
};
const isTribeList = (value: unknown): value is Tribe[] => Array.isArray(value) && value.every(isTribe);

const readAdded = () => readStored<Tribe[]>(KEY, [], isTribeList);

export async function fetchTribes(): Promise<Tribe[]> {
  const state = demoState();
  if (state === 'loading') return new Promise(() => {});
  await wait(450);
  if (state === 'error') throw new Error('Simulated failure');
  if (state === 'empty') return [];
  return [...seedTribes, ...readAdded()];
}

export async function createTribe(name: string): Promise<Tribe> {
  await wait(600);
  if (demoState() === 'save-error') throw new Error('Simulated failure');
  const added = readAdded();
  const tribe: Tribe = {
    id: `added-${Date.now().toString(36)}`,
    name,
    clans: 0,
    members: 1,
    tint: TINTS[added.length % TINTS.length],
  };
  writeStored(KEY, [...added, tribe]);
  return tribe;
}

export function deleteTribe(id: string): void {
  writeStored(KEY, readAdded().filter((tribe) => tribe.id !== id));
}
