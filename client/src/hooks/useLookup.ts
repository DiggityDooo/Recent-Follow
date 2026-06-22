import { useCallback, useState } from 'react';
import { sanitizeUsername } from 'recentr-shared';
import type { LookupResult } from '../lib/types';
import { lookupUser } from '../lib/api';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function useLookup() {
  const [status, setStatus] = useState<Status>('idle');
  const [data, setData] = useState<LookupResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(async (username: string) => {
    const clean = sanitizeUsername(username);
    if (!clean) return;
    setStatus('loading');
    setError(null);
    try {
      const result = await lookupUser(clean);
      setData(result);
      setStatus('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error');
      setStatus('error');
    }
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setData(null);
    setError(null);
  }, []);

  return { status, data, error, run, reset };
}
