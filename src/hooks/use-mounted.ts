'use client';

import { useSyncExternalStore } from 'react';

function emptySubscribe() {
  return () => {};
}

/**
 * Hook to avoid hydration mismatch using React's useSyncExternalStore
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}
