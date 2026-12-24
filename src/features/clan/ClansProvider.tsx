import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { cancelRequest, fetchClans, joinClan } from './clanService';
import type { Clan, Membership, Memberships } from './types';

interface ClansState {
  status: 'loading' | 'ready' | 'error';
  clans: Clan[];
  memberships: Memberships;
  retry: () => void;
  /** Both reject when saving fails, leaving membership unchanged. */
  join: (clan: Clan) => Promise<Membership>;
  cancel: (clan: Clan) => Promise<void>;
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

  const value = useMemo(
    () => ({ status, clans, memberships, retry, join, cancel }),
    [status, clans, memberships, retry, join, cancel],
  );
  return <ClansContext value={value}>{children}</ClansContext>;
}

export function useClans(): ClansState {
  const state = useContext(ClansContext);
  if (!state) throw new Error('useClans must be used inside <ClansProvider>');
  return state;
}
