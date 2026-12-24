import { useCallback, useEffect, useState } from 'react';
import { createTribe, deleteTribe, fetchTribes } from './tribeService';
import type { Tribe } from './types';

type Status = 'loading' | 'ready' | 'error';

export function useTribes() {
  const [status, setStatus] = useState<Status>('loading');
  const [tribes, setTribes] = useState<Tribe[]>([]);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    fetchTribes().then(
      (loaded) => {
        if (!current) return;
        setTribes(loaded);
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

  const add = useCallback(async (name: string) => {
    const tribe = await createTribe(name);
    setTribes((list) => [...list, tribe]);
    return tribe;
  }, []);

  const remove = useCallback((id: string) => {
    deleteTribe(id);
    setTribes((list) => list.filter((tribe) => tribe.id !== id));
  }, []);

  return { status, tribes, retry, add, remove };
}
