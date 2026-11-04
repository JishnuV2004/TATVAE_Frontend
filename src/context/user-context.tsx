'use client';

import * as React from 'react';
import { UserProfile, Address, Order } from '@/types/tatvae';
import { INITIAL_ADDRESSES, INITIAL_ORDERS } from '@/data/products';

interface UserContextType {
  user: UserProfile;
  updateUser: (data: Partial<UserProfile>) => void;
  addresses: Address[];
  addAddress: (address: Omit<Address, 'id'>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  orders: Order[];
  addOrder: (order: Order) => void;
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
}

const UserContext = React.createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<UserProfile>({
    name: 'Anandu Chitharanjan',
    email: 'anandu@example.com',
    phone: '9778523606',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    gender: 'Male',
    dateOfBirth: '1998-05-14',
    anniversary: '',
  });

  const [addresses, setAddresses] = React.useState<Address[]>(INITIAL_ADDRESSES);
  const [orders, setOrders] = React.useState<Order[]>(INITIAL_ORDERS);
  const [isLoggedIn, setIsLoggedIn] = React.useState<boolean>(true);

  const updateUser = React.useCallback((data: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...data }));
  }, []);

  const addAddress = React.useCallback((addressData: Omit<Address, 'id'>) => {
    const newAddress: Address = {
      ...addressData,
      id: `addr-${Date.now()}`,
    };
    setAddresses((prev) => {
      if (newAddress.isDefault) {
        return [newAddress, ...prev.map((a) => ({ ...a, isDefault: false }))];
      }
      return [...prev, newAddress];
    });
  }, []);

  const deleteAddress = React.useCallback((id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const setDefaultAddress = React.useCallback((id: string) => {
    setAddresses((prev) =>
      prev.map((a) => ({
        ...a,
        isDefault: a.id === id,
      }))
    );
  }, []);

  const addOrder = React.useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const login = React.useCallback(() => setIsLoggedIn(true), []);
  const logout = React.useCallback(() => setIsLoggedIn(false), []);

  return (
    <UserContext.Provider
      value={{
        user,
        updateUser,
        addresses,
        addAddress,
        deleteAddress,
        setDefaultAddress,
        orders,
        addOrder,
        isLoggedIn,
        login,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = React.useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}

