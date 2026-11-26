'use client';
import { useCallback, useEffect, useState } from 'react';

/** Public journals are refreshed independently of the frontend bundle. */
export function useJournalFile<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [error, setError] = useState('');
  const [request, setRequest] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function read() {
      try {
        const response = await fetch(path, { signal: controller.signal, cache: 'no-cache' });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const json = await response.json();
        if (!json || typeof json !== 'object' || !('records' in json) || !Array.isArray(json.records)) {
          throw new Error('记录格式无效');
        }
        if (!controller.signal.aborted) {
          setData(json as T);
          setState('ready');
        }
      } catch (reason) {
        if (!controller.signal.aborted) {
          setData(null);
          setError(reason instanceof Error ? reason.message : String(reason));
          setState('error');
        }
      }
    }
    void read();
    return () => controller.abort();
  }, [path, request]);

  const reload = useCallback(() => {
    setState('loading');
    setError('');
    setRequest(n => n + 1);
  }, []);

  return { data, state, error, reload };
}
