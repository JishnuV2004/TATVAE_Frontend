'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Package, Heart, MapPin, ArrowRight, Truck } from 'lucide-react';
import { AccountLayout } from '@/components/account/account-layout';
import { useUser } from '@/context/user-context';
import { useWishlist } from '@/context/wishlist-context';
import { PRODUCTS_DATABASE } from '@/data/products';

export default function AccountDashboardPage() {
  const { user, orders, addresses } = useUser();
  const { totalWishlist } = useWishlist();

  const activeOrder = orders[0];

  return (
    <AccountLayout
      title={`Welcome Back, ${user.name}`}
      subtitle="Your TATVAE journey, all in one place."
    >
      <div className="space-y-8">
        
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Link
            href="/track-order"
            className="p-5 bg-white border border-[#ece6dc] hover:border-[#b2834b]/40 shadow-2xs hover:shadow-xs transition-all group"
          >
            <div className="flex items-center justify-between text-stone-400 group-hover:text-[#b2834b] mb-2">
              <Package className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Orders</span>
            </div>
            <p className="text-2xl font-bold text-stone-900">{orders.length}</p>
            <p className="text-[11px] text-stone-500 font-light mt-0.5">Total Orders</p>
          </Link>

          <Link
            href="/track-order"
            className="p-5 bg-white border border-[#ece6dc] hover:border-[#b2834b]/40 shadow-2xs hover:shadow-xs transition-all group"
          >
            <div className="flex items-center justify-between text-stone-400 group-hover:text-[#b2834b] mb-2">
              <Truck className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Active</span>
            </div>
            <p className="text-2xl font-bold text-stone-900">1</p>
            <p className="text-[11px] text-stone-500 font-light mt-0.5">Journey In Transit</p>
          </Link>

          <Link
            href="/account/wishlist"
            className="p-5 bg-white border border-[#ece6dc] hover:border-[#b2834b]/40 shadow-2xs hover:shadow-xs transition-all group"
          >
            <div className="flex items-center justify-between text-stone-400 group-hover:text-[#b2834b] mb-2">
              <Heart className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Wishlist</span>
            </div>
            <p className="text-2xl font-bold text-stone-900">{totalWishlist}</p>
            <p className="text-[11px] text-stone-500 font-light mt-0.5">Pieces You Love</p>
          </Link>

          <Link
            href="/account/places"
            className="p-5 bg-white border border-[#ece6dc] hover:border-[#b2834b]/40 shadow-2xs hover:shadow-xs transition-all group"
          >
            <div className="flex items-center justify-between text-stone-400 group-hover:text-[#b2834b] mb-2">
              <MapPin className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Places</span>
            </div>
            <p className="text-2xl font-bold text-stone-900">{addresses.length}</p>
            <p className="text-[11px] text-stone-500 font-light mt-0.5">Saved Addresses</p>
          </Link>
        </div>

        {/* Active Journey Tracker Preview Card */}
        {activeOrder && (
          <div className="bg-white border border-[#ece6dc] p-6 sm:p-7 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#ece6dc] gap-2 mb-4">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-[#b2834b] uppercase">
                  Active Journey
                </span>
                <h3 className="font-mono text-base font-bold text-stone-900">
                  Order #{activeOrder.orderNumber}
                </h3>
              </div>

              <Link
                href={`/track-order?orderId=${activeOrder.orderNumber}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-900 hover:text-[#b2834b] tracking-wider uppercase transition-colors"
              >
                <span>Track Full Journey</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-[#f4ede4] text-[#b2834b] flex items-center justify-center shrink-0">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-stone-900">Order Confirmed & In Transit</p>
                  <p className="text-xs text-stone-500 font-light">Estimated Delivery: {activeOrder.estimatedDelivery}</p>
                </div>
              </div>

              <div className="text-xs font-semibold text-stone-900">
                Total: ₹{activeOrder.total.toLocaleString('en-IN')} ({activeOrder.items.length} items)
              </div>
            </div>
          </div>
        )}

        {/* Recommended for You based on your essence */}
        <div className="bg-white border border-[#ece6dc] p-6 sm:p-7 shadow-2xs">
          <div className="flex items-center justify-between pb-4 border-b border-[#ece6dc] mb-6">
            <div>
              <h3 className="font-serif-luxury text-xl text-stone-900 font-semibold">
                Curated For Your Essence
              </h3>
              <p className="text-xs text-stone-500 font-light mt-0.5">
                Handcrafted pieces matching your personal style history.
              </p>
            </div>
            <Link href="/shop" className="text-xs font-semibold text-[#b2834b] hover:underline uppercase tracking-wider">
              Explore All
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {PRODUCTS_DATABASE.slice(0, 3).map((prod) => (
              <Link
                key={prod.id}
                href={`/products/${prod.id}`}
                className="group flex flex-col p-3 border border-stone-200 hover:border-[#b2834b]/40 transition-all bg-[#faf8f5]"
              >
                <div className="relative aspect-square w-full bg-white overflow-hidden mb-2.5">
                  <Image src={prod.images[0]} alt={prod.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="150px" />
                </div>
                <h4 className="text-xs font-medium text-stone-900 group-hover:text-[#b2834b] truncate">
                  {prod.name}
                </h4>
                <p className="text-xs font-semibold text-stone-800 mt-1">
                  ₹{prod.price.toLocaleString('en-IN')}
                </p>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </AccountLayout>
  );
}
