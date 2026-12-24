import defaultCover from '@/assets/clans/hero.webp';
import { catalogue } from '@/features/tribe/catalogue';
import { simulateSave } from '@/lib/simulate';
import { DATABASE } from '@/lib/storage';
import type { Clan } from './types';

/* Clans created on this device. They hold photos and a video, which is too much for localStorage. */

/** The answers of the create flow. */
export interface ClanDraft {
  access: Clan['access'];
  isPrivate: boolean;
  adult: boolean;
  /** Data URLs. */
  cover?: string;
  avatar?: string;
  name: string;
  description: string;
  feeName: string;
  /** Naira. */
  fee: number;
  video?: File;
  caption: string;
  rules: string[];
  strikes: number;
}

interface StoredClan extends ClanDraft {
  id: string;
  tribeId: string;
  submittedAt: number;
}

const STORE = 'clans';

function openDatabase() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'id' });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readAll(): Promise<StoredClan[]> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = database.transaction(STORE).objectStore(STORE).getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function save(clan: StoredClan): Promise<void> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE, 'readwrite');
    transaction.objectStore(STORE).put(clan);
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error);
  });
}

function toClan(stored: StoredClan): Clan {
  const { id, tribeId, submittedAt, access, isPrivate, name, description, rules, strikes, video, caption } = stored;
  const paid = access !== 'free';
  return {
    id,
    tribeId,
    submittedAt,
    access,
    isPrivate,
    name,
    description,
    rules,
    strikes,
    members: 1,
    createdOn: new Date(submittedAt).toISOString().slice(0, 10),
    // After the catalogue's six.
    rank: { trending: 7, growth: 7, activity: 7 },
    monthlyFee: paid ? stored.fee : 0,
    feeName: paid ? stored.feeName : undefined,
    ageRestriction: stored.adult ? '18+' : 'None',
    cover: stored.cover ?? defaultCover,
    avatar: stored.avatar ?? catalogue.find((tribe) => tribe.id === tribeId)!.illustration,
    video: video && { url: URL.createObjectURL(video), caption },
  };
}

export async function fetchCreatedClans(): Promise<Clan[]> {
  try {
    return (await readAll()).map(toClan);
  } catch {
    // Storage is blocked, e.g. in some private windows. Nothing can have been created there.
    return [];
  }
}

export async function createClan(tribeId: string, draft: ClanDraft): Promise<Clan> {
  await simulateSave();
  const submittedAt = Date.now();
  const stored = { ...draft, id: `own-${submittedAt}`, tribeId, submittedAt };
  await save(stored);
  return toClan(stored);
}
