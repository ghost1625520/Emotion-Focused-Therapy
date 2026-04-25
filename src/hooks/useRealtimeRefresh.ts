import { useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';

/**
 * Subscribes to Supabase Realtime changes on a table and calls onRefresh
 * whenever any row is inserted, updated, or deleted.
 */
export function useRealtimeRefresh(table: string, onRefresh: () => void) {
  const callbackRef = useRef(onRefresh);
  callbackRef.current = onRefresh;

  useEffect(() => {
    const channelName = `realtime:${table}:${Math.random().toString(36).slice(2)}`;
    const channel = supabase
      .channel(channelName)
      .on(
        'postgres_changes' as any,
        { event: '*', schema: 'public', table },
        () => { callbackRef.current(); }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [table]);
}
