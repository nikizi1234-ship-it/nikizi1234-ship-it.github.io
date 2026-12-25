import {useCallback, useEffect, useState} from 'react';

export interface RpiLiveStatus {
  online: boolean;
  node: string;
  cpu_percent: number;
  temp_c: number;
  mem_used_mb: number;
  mem_total_mb: number;
  disk_free_gb: number;
  disk_total_gb: number;
  uptime_sec: number;
  load_avg: string;
  minecraft_state: 'sleeping' | 'active' | string;
  vision_worker_online: boolean;
  go_core_online: boolean;
  updated_at: string;
}

const DEFAULT_ENDPOINT =
  (import.meta.env.VITE_RPI_STATUS_URL as string | undefined)?.trim() || '/api/v1/public/status';

export function useRpiStatus(pollMs = 5000) {
  const [data, setData] = useState<RpiLiveStatus | null>(null);
  const [state, setState] = useState<'loading' | 'live' | 'offline'>('loading');

  const fetchStatus = useCallback(async () => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 3500);
    try {
      const res = await fetch(DEFAULT_ENDPOINT, {
        cache: 'no-store',
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as RpiLiveStatus;
      if (typeof json.mem_total_mb === 'number') {
        setData(json);
        setState('live');
      } else {
        setState('offline');
      }
    } catch {
      setState('offline');
    } finally {
      window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    void fetchStatus();
    const id = window.setInterval(() => {
      void fetchStatus();
    }, pollMs);
    return () => {
      window.clearInterval(id);
    };
  }, [fetchStatus, pollMs]);

  return {data, state, refresh: fetchStatus};
}

export function formatUptime(sec: number): string {
  if (!sec || sec < 60) return '< 1 мин';
  const days = Math.floor(sec / 86400);
  const hours = Math.floor((sec % 86400) / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  if (days > 0) return `${days}д ${hours}ч`;
  if (hours > 0) return `${hours}ч ${mins}м`;
  return `${mins}м`;
}
