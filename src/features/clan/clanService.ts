import { demoState, wait } from '@/lib/simulate';
import { readStored, writeStored } from '@/lib/storage';
import { clans, initialMemberships } from './catalogue';
import { needsApproval, type Clan, type Membership, type Memberships } from './types';

/* The only module that knows where clans come from, as in tribeService. */

const KEY = 'clan-memberships';

const isMemberships = (value: unknown): value is Memberships =>
  typeof value === 'object' &&
  value !== null &&
  Object.values(value).every((entry) => ['member', 'pending', 'rejected'].includes(entry?.status));

const read = () => readStored(KEY, initialMemberships, isMemberships);

async function simulateSave() {
  await wait(350);
  if (demoState() === 'save-error') throw new Error('Simulated failure');
}

export async function fetchClans(): Promise<{ clans: Clan[]; memberships: Memberships }> {
  const state = demoState();
  if (state === 'loading') return new Promise(() => {});
  await wait(450);
  if (state === 'error') throw new Error('Simulated failure');
  return { clans, memberships: read() };
}

/** Joins an open clan at once; asks for approval otherwise. No payment is taken. */
export async function joinClan(clan: Clan): Promise<Membership> {
  await simulateSave();
  const membership: Membership = needsApproval(clan)
    ? { status: 'pending', requestedOn: new Date().toISOString().slice(0, 10) }
    : { status: 'member' };
  writeStored(KEY, { ...read(), [clan.id]: membership });
  return membership;
}

export async function cancelRequest(clan: Clan): Promise<void> {
  await simulateSave();
  const { [clan.id]: _cancelled, ...rest } = read();
  writeStored(KEY, rest);
}
