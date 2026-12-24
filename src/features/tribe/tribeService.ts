import { demoState, wait } from '@/lib/simulate';
import { readStored, writeStored } from '@/lib/storage';
import { catalogue, initiallyJoined } from './catalogue';
import type { Tribe } from './types';

/* The only module that knows where tribes come from. Swap these two
   functions for API calls when a backend exists; the UI will not change. */

const KEY = 'joined-tribes';

const isIdList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((id) => typeof id === 'string');

const readJoined = () => readStored(KEY, initiallyJoined, isIdList);

export async function fetchTribes(): Promise<{ tribes: Tribe[]; joinedIds: string[] }> {
  const state = demoState();
  if (state === 'loading') return new Promise(() => {});
  await wait(450);
  if (state === 'error') throw new Error('Simulated failure');
  return { tribes: catalogue, joinedIds: state === 'empty' ? [] : readJoined() };
}

/** Joins or leaves a tribe. */
export async function saveMembership(id: string, joined: boolean): Promise<void> {
  await wait(350);
  if (demoState() === 'save-error') throw new Error('Simulated failure');
  const others = readJoined().filter((other) => other !== id);
  writeStored(KEY, joined ? [...others, id] : others);
}
