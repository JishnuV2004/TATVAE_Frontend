'use client';

import * as React from 'react';
import { UserProvider } from '@/context/user-context';
import { WishlistProvider } from '@/context/wishlist-context';
import { CartProvider } from '@/context/cart-context';

export interface RootProviderProps {
  children: React.ReactNode;
}

/**
 * Composite provider wrapping application with global contexts
 */
export function RootProvider({ children }: RootProviderProps) {
  return (
    <UserProvider>
      <WishlistProvider>
        <CartProvider>{children}</CartProvider>
      </WishlistProvider>
    </UserProvider>
  );
}
