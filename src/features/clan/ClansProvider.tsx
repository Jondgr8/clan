import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { cancelRequest, fetchClans, joinClan } from './clanService';
import { createClan, type ClanDraft } from './createdClans';
import { isUnderReview, REVIEW_TIME, type Clan, type Membership, type Memberships } from './types';

interface ClansState {
  status: 'loading' | 'ready' | 'error';
  clans: Clan[];
  memberships: Memberships;
  retry: () => void;
  /** These reject when saving fails, leaving everything unchanged. */
  join: (clan: Clan) => Promise<Membership>;
  cancel: (clan: Clan) => Promise<void>;
  leave: (clan: Clan) => Promise<void>;
  create: (tribeId: string, draft: ClanDraft) => Promise<Clan>;
}

const ClansContext = createContext<ClansState | null>(null);

export function ClansProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<ClansState['status']>('loading');
  const [clans, setClans] = useState<Clan[]>([]);
  const [memberships, setMemberships] = useState<Memberships>({});
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    fetchClans().then(
      (loaded) => {
        if (!current) return;
        setClans(loaded.clans);
        setMemberships(loaded.memberships);
        setStatus('ready');
      },
      () => current && setStatus('error'),
    );
    return () => {
      current = false;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setStatus('loading');
    setAttempt((n) => n + 1);
  }, []);

  const join = useCallback(async (clan: Clan) => {
    const membership = await joinClan(clan);
    setMemberships((all) => ({ ...all, [clan.id]: membership }));
    return membership;
  }, []);

  const cancel = useCallback(async (clan: Clan) => {
    await cancelRequest(clan);
    setMemberships(({ [clan.id]: _cancelled, ...rest }) => rest);
  }, []);

  const create = useCallback(async (tribeId: string, draft: ClanDraft) => {
    const clan = await createClan(tribeId, draft);
    setClans((all) => [clan, ...all]);
    setMemberships((all) => ({ ...all, [clan.id]: { status: 'member' } }));
    return clan;
  }, []);

  // Redraws when the next review ends.
  useEffect(() => {
    const ends = clans.filter(isUnderReview).map(({ submittedAt }) => submittedAt! + REVIEW_TIME);
    if (ends.length === 0) return;
    const timer = setTimeout(() => setClans((all) => [...all]), Math.min(...ends) - Date.now() + 50);
    return () => clearTimeout(timer);
  }, [clans]);

  const value = useMemo(
    () => ({ status, clans, memberships, retry, join, cancel, leave: cancel, create }),
    [status, clans, memberships, retry, join, cancel, create],
  );
  return <ClansContext value={value}>{children}</ClansContext>;
}

export function useClans(): ClansState {
  const state = useContext(ClansContext);
  if (!state) throw new Error('useClans must be used inside <ClansProvider>');
  return state;
}
