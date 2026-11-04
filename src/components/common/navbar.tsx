'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { appleEase } from '@/components/ui/motion';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';

export function Navbar() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const { totalItems } = useCart();
  const { totalWishlist } = useWishlist();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#ece6dc] transition-all">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-stone-950 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>
          </div>

          {/* Left Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center space-x-7 text-[13px] font-medium tracking-wide text-stone-800">
            <div className="relative group">
              <Link href="/shop" className="flex items-center gap-1 hover:text-[#b2834b] transition-colors py-2 cursor-pointer">
                <span>Shop</span>
                <ChevronDown className="h-3.5 w-3.5 text-stone-400 group-hover:text-[#b2834b] transition-transform duration-200 group-hover:rotate-180" />
              </Link>
              {/* Dropdown Menu */}
              <div className="absolute left-0 top-full hidden group-hover:block w-48 bg-white border border-[#ece6dc] shadow-lg rounded-none py-2 z-50">
                <Link href="/shop" className="block px-4 py-2 text-xs text-stone-700 hover:bg-[#faf7f2] hover:text-[#b2834b]">
                  All Jewellery
                </Link>
                <Link href="/shop?category=Earrings" className="block px-4 py-2 text-xs text-stone-700 hover:bg-[#faf7f2] hover:text-[#b2834b]">
                  Earrings & Jhumkas
                </Link>
                <Link href="/shop?category=Necklaces" className="block px-4 py-2 text-xs text-stone-700 hover:bg-[#faf7f2] hover:text-[#b2834b]">
                  Necklaces & Pendants
                </Link>
                <Link href="/shop?category=Bracelets" className="block px-4 py-2 text-xs text-stone-700 hover:bg-[#faf7f2] hover:text-[#b2834b]">
                  Bracelets & Kadas
                </Link>
                <Link href="/shop?category=Rings" className="block px-4 py-2 text-xs text-stone-700 hover:bg-[#faf7f2] hover:text-[#b2834b]">
                  Rings & Cocktails
                </Link>
              </div>
            </div>

            <div className="relative group">
              <Link href="/collections" className="flex items-center gap-1 hover:text-[#b2834b] transition-colors py-2 cursor-pointer">
                <span>Collections</span>
                <ChevronDown className="h-3.5 w-3.5 text-stone-400 group-hover:text-[#b2834b] transition-transform duration-200 group-hover:rotate-180" />
              </Link>
              {/* Dropdown Menu */}
              <div className="absolute left-0 top-full hidden group-hover:block w-48 bg-white border border-[#ece6dc] shadow-lg rounded-none py-2 z-50">
                <Link href="/collections/saara" className="block px-4 py-2 text-xs text-stone-700 hover:bg-[#faf7f2] hover:text-[#b2834b]">
                  SAARA (Everyday)
                </Link>
                <Link href="/collections/sthira" className="block px-4 py-2 text-xs text-stone-700 hover:bg-[#faf7f2] hover:text-[#b2834b]">
                  STHIRA (Men)
                </Link>
                <Link href="/collections/kala" className="block px-4 py-2 text-xs text-stone-700 hover:bg-[#faf7f2] hover:text-[#b2834b]">
                  KALĀ (Kids)
                </Link>
                <Link href="/collections/vyakthi" className="block px-4 py-2 text-xs text-stone-700 hover:bg-[#faf7f2] hover:text-[#b2834b]">
                  VYAKTHI (Statement)
                </Link>
                <Link href="/collections/rupa" className="block px-4 py-2 text-xs text-stone-700 hover:bg-[#faf7f2] hover:text-[#b2834b]">
                  RŪPA (92.5 Silver)
                </Link>
                <Link href="/collections/utsava" className="block px-4 py-2 text-xs text-stone-700 hover:bg-[#faf7f2] hover:text-[#b2834b]">
                  UTSAVA (Celebration)
                </Link>
              </div>
            </div>

            <Link href="/shop?filter=new" className="hover:text-[#b2834b] transition-colors">
              New Arrivals
            </Link>
            <Link href="/collections" className="hover:text-[#b2834b] transition-colors">
              Essence
            </Link>
            <Link href="/help" className="hover:text-[#b2834b] transition-colors">
              About
            </Link>
          </nav>

          {/* Center Brand Logo with subtle hover micro-motion */}
          <div className="flex-1 lg:flex-none flex justify-center">
            <Link href="/" className="flex flex-col items-center group">
              <motion.span
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="font-serif-luxury text-2xl sm:text-3xl font-semibold tracking-[0.22em] text-stone-900 group-hover:text-[#b2834b] transition-colors"
              >
                TATVAE
              </motion.span>
              <span className="text-[8px] sm:text-[9px] font-medium tracking-[0.25em] text-stone-500 uppercase -mt-0.5">
                The Essence, For You.
              </span>
            </Link>
          </div>

          {/* Right Action Icons & Search */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Search Input Bar */}
            <form onSubmit={handleSearchSubmit} className="relative hidden md:block w-48 xl:w-56">
              <input
                type="text"
                placeholder="Search jewellery..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#f8f6f1] text-xs text-stone-800 placeholder-stone-400 pl-3.5 pr-8 py-2 rounded-full border border-transparent focus:border-[#b2834b] focus:bg-white focus:outline-none transition-all"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700" aria-label="Search">
                <Search className="h-3.5 w-3.5" />
              </button>
            </form>

            {/* Account */}
            <Link href="/account">
              <motion.div
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1.5 text-xs text-stone-700 hover:text-[#b2834b] transition-colors cursor-pointer"
              >
                <User className="h-4 w-4 stroke-[1.5]" />
                <span className="hidden xl:inline">Account</span>
              </motion.div>
            </Link>

            {/* Wishlist */}
            <Link href="/account/wishlist">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                className="flex items-center gap-1.5 text-xs text-stone-700 hover:text-[#b2834b] transition-colors relative cursor-pointer"
              >
                <div className="relative">
                  <Heart className="h-4 w-4 stroke-[1.5]" />
                  {totalWishlist > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1.5 -right-1.5 bg-[#b2834b] text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center"
                    >
                      {totalWishlist}
                    </motion.span>
                  )}
                </div>
                <span className="hidden xl:inline">Wishlist</span>
              </motion.div>
            </Link>

            {/* Bag */}
            <Link href="/cart">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                className="flex items-center gap-1.5 text-xs text-stone-700 hover:text-[#b2834b] transition-colors cursor-pointer"
              >
                <div className="relative">
                  <ShoppingBag className="h-4 w-4 stroke-[1.5]" />
                  {totalItems > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1.5 -right-1.5 bg-[#b2834b] text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </div>
                <span>Bag ({totalItems})</span>
              </motion.div>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: appleEase }}
            className="lg:hidden border-t border-[#ece6dc] bg-white px-4 pt-4 pb-6 space-y-4 overflow-hidden"
          >
            <form onSubmit={handleSearchSubmit} className="relative mb-3">
              <input
                type="text"
                placeholder="Search jewellery..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#f8f6f1] text-xs text-stone-800 placeholder-stone-400 pl-3.5 pr-8 py-2.5 rounded-full border border-stone-200 focus:outline-none"
              />
              <button type="submit" className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400" aria-label="Search">
                <Search className="h-4 w-4" />
              </button>
            </form>
            <div className="flex flex-col space-y-3 text-sm font-medium text-stone-800">
              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#b2834b]"
              >
                Shop All Jewellery
              </Link>
              <Link
                href="/collections"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#b2834b]"
              >
                Explore Collections
              </Link>
              <Link
                href="/shop?filter=new"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#b2834b]"
              >
                New Arrivals
              </Link>
              <Link
                href="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#b2834b]"
              >
                My Essence Account
              </Link>
              <Link
                href="/help"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#b2834b]"
              >
                Help & Support
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
