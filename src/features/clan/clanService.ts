import { clans, initialMemberships } from '@/demo';
import { demoState, simulateSave, wait } from '@/lib/simulate';
import { readStored, writeStored } from '@/lib/storage';
import { fetchCreatedClans } from './createdClans';
import { needsApproval, type Clan, type Membership, type Memberships } from './types';

/* The only module that knows where clans come from, as in tribeService. */

const KEY = 'clan-memberships';

const isMemberships = (value: unknown): value is Memberships =>
  typeof value === 'object' &&
  value !== null &&
  Object.values(value).every((entry) => ['member', 'pending', 'rejected'].includes(entry?.status));

const read = () => readStored(KEY, initialMemberships, isMemberships);

export async function fetchClans(): Promise<{ clans: Clan[]; memberships: Memberships }> {
  const state = demoState();
  if (state === 'loading') return new Promise(() => {});
  await wait(450);
  if (state === 'error') throw new Error('Simulated failure');
  const created = await fetchCreatedClans();
  const owned: Memberships = Object.fromEntries(created.map(({ id }) => [id, { status: 'member' }]));
  return { clans: [...created.reverse(), ...clans], memberships: { ...read(), ...owned } };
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

/** Also how a member leaves. */
export async function cancelRequest(clan: Clan): Promise<void> {
  await simulateSave();
  const { [clan.id]: _cancelled, ...rest } = read();
  writeStored(KEY, rest);
}
