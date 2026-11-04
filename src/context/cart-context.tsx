'use client';

import * as React from 'react';
import { Product, CartItem, Order, Address } from '@/types/tatvae';
import { PRODUCTS_DATABASE } from '@/data/products';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  shipping: number;
  total: number;
  placeOrder: (shippingAddress: Address, paymentMethod: string) => Order;
}

const CartContext = React.createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  // Initialized with items matching the mockup "YOUR BAG (3)" -> ₹4,797
  const [items, setItems] = React.useState<CartItem[]>([
    { product: PRODUCTS_DATABASE[0], quantity: 1 },
    { product: PRODUCTS_DATABASE[1], quantity: 1 },
    { product: PRODUCTS_DATABASE[2], quantity: 1 },
  ]);

  const addToCart = React.useCallback((product: Product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  }, []);

  const updateQuantity = React.useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.product.id !== productId));
    } else {
      setItems((prev) =>
        prev.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    }
  }, []);

  const removeFromCart = React.useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const clearCart = React.useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = React.useMemo(() => {
    return items.reduce((acc, item) => acc + item.quantity, 0);
  }, [items]);

  const subtotal = React.useMemo(() => {
    return items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [items]);

  const shipping = subtotal > 999 || items.length === 0 ? 0 : 99;
  const total = subtotal + shipping;

  const placeOrder = React.useCallback(
    (shippingAddress: Address, paymentMethod: string): Order => {
      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber: `TV${Math.floor(100000 + Math.random() * 900000)}`,
        date: 'Today',
        status: 'Order Placed',
        estimatedDelivery: '3-4 Business Days',
        items: [...items],
        subtotal,
        shipping,
        total,
        shippingAddress,
        paymentMethod,
      };
      clearCart();
      return newOrder;
    },
    [items, subtotal, shipping, total, clearCart]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
        shipping,
        total,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
