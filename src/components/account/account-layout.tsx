'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@/context/user-context';
import {
  Sparkles,
  User,
  Heart,
  MapPin,
  Package,
  HelpCircle,
  LogOut,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { appleEase } from '@/components/ui/motion';

interface AccountLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export function AccountLayout({ children, title, subtitle }: AccountLayoutProps) {
  const pathname = usePathname();
  const { user } = useUser();

  const navItems = [
    { name: 'My Essence', href: '/account', icon: Sparkles },
    { name: 'My Details', href: '/account/details', icon: User },
    { name: 'Pieces That Speak To You', href: '/account/wishlist', icon: Heart },
    { name: 'Your Places', href: '/account/places', icon: MapPin },
    { name: 'Track Journey', href: '/track-order', icon: Package },
    { name: 'Help & Support', href: '/help', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-[#faf8f5] py-10 sm:py-14">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Top Header Banner */}
        <div className="mb-8 border-b border-[#ece6dc] pb-6">
          <p className="text-[11px] font-bold tracking-[0.25em] text-[#b2834b] uppercase">
            MY ESSENCE
          </p>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl text-stone-900 tracking-wide mt-1">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 font-light mt-1">
            {subtitle}
          </p>
        </div>

        {/* Main Grid: Left Account Sidebar + Right Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar */}
          <div className="lg:col-span-3 bg-white border border-[#ece6dc] p-5 sm:p-6 shadow-2xs">
            {/* User profile card */}
            <div className="flex items-center space-x-3.5 pb-6 border-b border-[#ece6dc]">
              <div className="h-12 w-12 rounded-full bg-[#f4ede4] border border-[#d8ad7b] flex items-center justify-center text-stone-800 font-serif-luxury text-lg font-bold">
                {user.name.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <h3 className="text-sm font-semibold text-stone-900 truncate">
                  {user.name}
                </h3>
                <p className="text-xs text-stone-500 truncate">{user.email}</p>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="mt-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-3 px-3 py-2.5 text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-[#faf7f2] text-[#b2834b] font-semibold border-l-2 border-[#b2834b]'
                        : 'text-stone-700 hover:bg-stone-50 hover:text-stone-900'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? 'text-[#b2834b]' : 'text-stone-400'}`} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 pt-4 border-t border-[#ece6dc]">
              <Link
                href="/create-essence"
                className="flex items-center space-x-3 px-3 py-2 text-xs text-stone-500 hover:text-stone-900 transition-colors"
              >
                <LogOut className="h-4 w-4 text-stone-400" />
                <span>Switch / Create Account</span>
              </Link>
            </div>
          </div>

          {/* Right Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: appleEase }}
            className="lg:col-span-9"
          >
            {children}
          </motion.div>

        </div>

      </div>
    </div>
  );
}
