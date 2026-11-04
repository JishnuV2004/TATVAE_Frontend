'use client';

import * as React from 'react';

export interface RootProviderProps {
  children: React.ReactNode;
}

/**
 * Composite provider wrapping application with global contexts
 */
export function RootProvider({ children }: RootProviderProps) {
  return <>{children}</>;
}

