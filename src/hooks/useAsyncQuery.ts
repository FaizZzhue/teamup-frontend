import { useEffect, useRef, useState } from 'react';
import { getErrorMessage } from '@/lib/api-client';
import type { AsyncQueryResult } from '@/types/api';

export function useAsyncQuery<T>(fetcher: () => Promise<T>, initialData: T, key: string, enabled = true): AsyncQueryResult<T> {
  const [data, setData] = useState<T>(initialData);
  const [error, setError] = useState<string | null>(null);
  const [rev, setRev] = useState(0);
  const [loadedKey, setLoadedKey] = useState('');

  const fetcherRef = useRef(fetcher);
  useEffect(() => {
    fetcherRef.current = fetcher;
  });

  const requestKey = enabled ? `${key}:${rev}` : '';
  const loading = enabled && loadedKey !== requestKey;

  useEffect(() => {
    if (!enabled) return;
    let aktif = true;
    async function jalankan() {
      try {
        const result = await fetcherRef.current();
        if (!aktif) return;
        setData(result);
        setError(null);
      } catch (err) {
        if (aktif) setError(getErrorMessage(err));
      } finally {
        if (aktif) setLoadedKey(requestKey);
      }
    }
    void jalankan();
    return () => {
      aktif = false;
    };
  }, [enabled, requestKey]);

  return { data, loading, error, setData, setError, reload: () => setRev((r) => r + 1) };
}
