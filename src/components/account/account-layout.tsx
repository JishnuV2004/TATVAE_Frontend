'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useUser } from '@/context/user-context';
import { useWishlist } from '@/context/wishlist-context';
import {
  Home,
  Package,
  Truck,
  Heart,
  MapPin,
  User,
  Settings,
  Headphones,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';

interface AccountLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export function AccountLayout({ children, title, subtitle }: AccountLayoutProps) {
  const pathname = usePathname();
  const { user, orders } = useUser();
  const { totalWishlist } = useWishlist();

  const navItems = [
    { name: 'My Essence', href: '/account', icon: Home },
    { name: 'Your Journeys', href: '/track-order', icon: Package },
    { name: 'Track Journey', href: '/track-order', icon: Truck },
    { name: 'Pieces That Speak To You', href: '/account/wishlist', icon: Heart },
    { name: 'Your Places', href: '/account/places', icon: MapPin },
    { name: 'My Details', href: '/account/details', icon: User },
    { name: 'Preferences', href: '/account/details', icon: Settings },
    { name: 'Help & Support', href: '/help', icon: Headphones },
  ];

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      
      {/* 1. Top Luxury Photographic Banner matching mockup */}
      <div className="relative w-full bg-stone-900 overflow-hidden border-b border-[#ece6dc]">
        {/* Background photo of woman with flowers and gold jewellery */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=80"
            alt="My Essence Luxury Banner"
            fill
            priority
            className="object-cover object-[center_35%]"
            sizes="100vw"
          />
          {/* Warm chocolate & golden gradient scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-900/75 to-stone-950/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-stone-950/40" />
        </div>

        {/* Content over Banner */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Left Header */}
            <div>
              <h1 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl text-white tracking-[0.08em] font-medium">
                {title || 'MY ESSENCE'}
              </h1>
              <p className="text-stone-300 text-xs sm:text-sm font-light mt-1 tracking-wide">
                {subtitle || 'Your TATVAE journey, all in one place.'}
              </p>
              <div className="mt-4">
                <span className="font-serif italic text-[#d8ad7b] text-base sm:text-lg tracking-wide relative inline-block">
                  Every You Has an Essence.
                  <span className="absolute left-0 right-0 -bottom-1 h-[1px] bg-[#d8ad7b]/60" />
                </span>
              </div>
            </div>

            {/* Right Greeting */}
            <div className="md:text-right">
              <span className="text-xs font-serif italic text-stone-300 block mb-0.5">
                Welcome Back,
              </span>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl text-white font-medium tracking-wide">
                {user.name}
              </h2>
              <p className="text-xs text-stone-300 font-light italic mt-1">
                Your essence, always with you.
              </p>
            </div>

          </div>
        </div>

        {/* Floating 3 Metric Cards Strip docked to bottom of banner */}
        <div className="relative z-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 -mb-10 sm:-mb-12">
          <div className="bg-[#f6efe6] border border-[#ece6dc] shadow-md grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#e2d8cb]">
            
            {/* Card 1: Orders */}
            <div className="p-4 sm:p-5 flex items-center justify-between">
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-full bg-white border border-[#e2d8cb] flex items-center justify-center text-stone-700 shrink-0">
                  <Package className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xl font-bold text-stone-900 block leading-tight">
                    {orders.length}
                  </span>
                  <span className="text-xs text-stone-600 font-light">
                    Orders Placed
                  </span>
                </div>
              </div>
              <Link
                href="/track-order"
                className="text-[11px] font-semibold text-stone-800 hover:text-[#b2834b] tracking-wider uppercase inline-flex items-center gap-1 transition-colors"
              >
                <span>View Orders</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            {/* Card 2: Wishlist */}
            <div className="p-4 sm:p-5 flex items-center justify-between">
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-full bg-white border border-[#e2d8cb] flex items-center justify-center text-stone-700 shrink-0">
                  <Heart className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xl font-bold text-stone-900 block leading-tight">
                    {totalWishlist}
                  </span>
                  <span className="text-xs text-stone-600 font-light">
                    Pieces Saved
                  </span>
                </div>
              </div>
              <Link
                href="/account/wishlist"
                className="text-[11px] font-semibold text-stone-800 hover:text-[#b2834b] tracking-wider uppercase inline-flex items-center gap-1 transition-colors"
              >
                <span>View Wishlist</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            {/* Card 3: Journey in Progress */}
            <div className="p-4 sm:p-5 flex items-center justify-between">
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-full bg-white border border-[#e2d8cb] flex items-center justify-center text-stone-700 shrink-0">
                  <Truck className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xl font-bold text-stone-900 block leading-tight">
                    1
                  </span>
                  <span className="text-xs text-stone-600 font-light">
                    Journey in Progress
                  </span>
                </div>
              </div>
              <Link
                href="/track-order"
                className="text-[11px] font-semibold text-stone-800 hover:text-[#b2834b] tracking-wider uppercase inline-flex items-center gap-1 transition-colors"
              >
                <span>Track Now</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* 2. Main Body: Left Sidebar + Right Content Area */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Vertical Sidebar matching mockup */}
          <div className="lg:col-span-3 bg-white border border-[#ece6dc] p-4 sm:p-5 shadow-2xs flex flex-col justify-between">
            <div>
              {/* User Avatar Mini Card */}
              <Link
                href="/account/details"
                className="flex items-center justify-between p-2.5 hover:bg-[#faf7f2] transition-colors mb-4 border-b border-[#ece6dc] pb-4"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[#4a3018] text-white flex items-center justify-center text-sm font-semibold shrink-0">
                    {user.name.charAt(0)}
                  </div>
                  <div className="overflow-hidden">
                    <h3 className="text-xs font-semibold text-stone-900 truncate">
                      {user.name}
                    </h3>
                    <p className="text-[11px] text-stone-500 truncate font-light">
                      {user.email}
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-stone-400 shrink-0" />
              </Link>

              {/* Sidebar Navigation Links */}
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`flex items-center space-x-3 px-3 py-2.5 text-xs font-medium transition-all ${
                        isActive
                          ? 'bg-[#5c3d20] text-white font-semibold'
                          : 'text-stone-700 hover:bg-[#faf7f2] hover:text-stone-900'
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-stone-500'}`} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Artistic Botanical Sketch with Script Quote */}
            <div className="mt-14 pt-6 border-t border-[#ece6dc]/70 text-center px-2">
              <svg className="w-16 h-16 mx-auto text-stone-300 stroke-current mb-2 opacity-80" viewBox="0 0 100 100" fill="none">
                <path d="M50 85 C 50 50, 20 40, 20 20 C 40 20, 50 40, 50 85" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M50 85 C 50 45, 80 35, 80 15 C 60 15, 50 35, 50 85" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M50 65 C 40 50, 30 50, 32 40" strokeWidth="1" strokeLinecap="round" />
                <path d="M50 50 C 60 40, 70 40, 68 30" strokeWidth="1" strokeLinecap="round" />
              </svg>
              <p className="font-serif italic text-xs text-stone-500 leading-tight">
                Designed to express your essence.
              </p>
            </div>
          </div>

          {/* Right Main Content */}
          <div className="lg:col-span-9">
            {children}
          </div>

        </div>
      </div>

    </div>
  );
}
