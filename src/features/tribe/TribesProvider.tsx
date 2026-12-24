import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { fetchTribes, saveMembership } from './tribeService';
import type { Tribe } from './types';

interface TribesState {
  status: 'loading' | 'ready' | 'error';
  tribes: Tribe[];
  /** In the order they were joined. */
  joinedIds: string[];
  retry: () => void;
  /** Rejects when saving fails, leaving membership unchanged. */
  setMembership: (id: string, joined: boolean) => Promise<void>;
}

const TribesContext = createContext<TribesState | null>(null);

/** Shared by the Tribe and Join tribe screens, so both always agree. */
export function TribesProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<TribesState['status']>('loading');
  const [tribes, setTribes] = useState<Tribe[]>([]);
  const [joinedIds, setJoinedIds] = useState<string[]>([]);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    fetchTribes().then(
      (loaded) => {
        if (!current) return;
        setTribes(loaded.tribes);
        setJoinedIds(loaded.joinedIds);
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

  const setMembership = useCallback(async (id: string, joined: boolean) => {
    await saveMembership(id, joined);
    setJoinedIds((ids) => {
      const others = ids.filter((other) => other !== id);
      return joined ? [...others, id] : others;
    });
  }, []);

  const value = useMemo(
    () => ({ status, tribes, joinedIds, retry, setMembership }),
    [status, tribes, joinedIds, retry, setMembership],
  );
  return <TribesContext value={value}>{children}</TribesContext>;
}

export function useTribes(): TribesState {
  const state = useContext(TribesContext);
  if (!state) throw new Error('useTribes must be used inside <TribesProvider>');
  return state;
}
