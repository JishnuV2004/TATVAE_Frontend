'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Gem,
  ShieldCheck,
  Package,
  Truck,
} from 'lucide-react';
import { appleEase } from '@/components/ui/motion';

interface CollectionTile {
  slug: string;
  name: string;
  essence: string;
  tagline: string;
  image: string;
  textColor: 'light' | 'dark';
}

const COLLECTION_TILES: CollectionTile[] = [
  {
    slug: 'saara',
    name: 'SAARA',
    essence: 'Everyday Essence',
    tagline: 'For your\neveryday moments,\nbeautifully.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80',
    textColor: 'light',
  },
  {
    slug: 'sthira',
    name: 'STHIRA',
    essence: 'Men Essence',
    tagline: 'Strength\nin every detail.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80',
    textColor: 'light',
  },
  {
    slug: 'kala',
    name: 'KALĀ',
    essence: 'Kids Essence',
    tagline: 'Little expressions.\nBig stories.',
    image: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=1200&q=80',
    textColor: 'dark',
  },
  {
    slug: 'vyakthi',
    name: 'VYAKTHI',
    essence: 'Statement Essence',
    tagline: 'For the bold,\nthe expressive,\nthe unapologetic you.',
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80',
    textColor: 'light',
  },
  {
    slug: 'rupa',
    name: 'RŪPA',
    essence: '92.5 Silver Essence',
    tagline: 'Pure by nature.\nTimeless by you.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80',
    textColor: 'light',
  },
  {
    slug: 'utsava',
    name: 'UTSAVA',
    essence: 'Celebration Essence',
    tagline: "For life's\nspecial moments.",
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80',
    textColor: 'light',
  },
];

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-[#faf8f5]">
      
      {/* 1. TOP HERO BANNER matching mockup */}
      <section className="relative w-full h-[220px] sm:h-[260px] md:h-[280px] bg-stone-900 overflow-hidden border-b border-[#ece6dc]">
        {/* Sandstone & jasmine flowers background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1800&q=80"
            alt="Explore Tatvae Sandstone Background"
            fill
            priority
            className="object-cover object-[center_30%]"
            sizes="100vw"
          />
          {/* Subtle warm earthen vignette */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-900/60 to-stone-950/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-stone-950/30" />
        </div>

        {/* Banner Content */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Left Title */}
          <div>
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.35em] text-[#d8ad7b] uppercase block mb-1">
              EXPLORE
            </span>
            <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl text-white tracking-[0.14em] font-medium leading-none">
              TATVAE
            </h1>
            <p className="text-stone-300 text-xs sm:text-sm font-light mt-2.5 tracking-wide">
              Discover the essence that speaks to you.
            </p>
          </div>

          {/* Right Script Quote matching mockup */}
          <div className="hidden sm:block text-right pr-2">
            <p className="font-serif text-sm sm:text-base text-stone-200 leading-snug tracking-wide font-normal">
              Every<br />
              You<br />
              Has an<br />
              Essence.
            </p>
            <div className="w-12 h-[1px] bg-stone-400 mt-2 ml-auto" />
          </div>

        </div>
      </section>

      {/* 2. THE 6 COLLECTIONS GRID (2 rows x 3 columns) matching mockup */}
      <section className="w-full bg-[#1c1917]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x lg:divide-x divide-white/10 border-b border-white/10">
          
          {COLLECTION_TILES.map((col, idx) => (
            <Link
              key={col.slug}
              href={`/collections/${col.slug}`}
              className={`group relative h-[360px] sm:h-[400px] lg:h-[440px] overflow-hidden block ${
                idx >= 3 ? 'border-t border-white/10' : ''
              }`}
            >
              {/* Photographic Background with Fluid Apple-style Zoom */}
              <motion.div
                className="w-full h-full relative"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8, ease: appleEase }}
              >
                <Image
                  src={col.image}
                  alt={col.name}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </motion.div>

              {/* Scrim: Dark gradient on left and bottom to keep text razor sharp */}
              <div
                className={`absolute inset-0 ${
                  col.textColor === 'dark'
                    ? 'bg-gradient-to-r from-stone-950/70 via-stone-900/30 to-transparent'
                    : 'bg-gradient-to-r from-stone-950/85 via-stone-950/40 to-transparent'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent pointer-events-none" />

              {/* Text Overlay Content (Left Aligned matching mockup) */}
              <div className="absolute inset-0 p-7 sm:p-9 flex flex-col justify-between text-white z-10 pointer-events-none">
                <div>
                  {/* Collection Title */}
                  <h2 className="font-serif-luxury text-2xl sm:text-3xl lg:text-[32px] tracking-[0.2em] font-medium uppercase leading-tight text-white group-hover:text-[#d8ad7b] transition-colors">
                    {col.name}
                  </h2>

                  {/* Essence Subtitle */}
                  <p className="font-serif italic text-xs sm:text-sm text-stone-200 mt-0.5 tracking-wide">
                    {col.essence}
                  </p>

                  {/* Short Separator Line */}
                  <div className="w-8 h-[1px] bg-white/40 my-3.5" />

                  {/* Tagline */}
                  <p className="text-xs sm:text-[13px] text-stone-200 font-light leading-relaxed whitespace-pre-line max-w-[210px]">
                    {col.tagline}
                  </p>
                </div>

                {/* Explore Collection Link */}
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-white/90 group-hover:text-[#d8ad7b] transition-colors pt-4">
                  <span>Explore Collection</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                </div>
              </div>
            </Link>
          ))}

        </div>
      </section>

      {/* 3. BOTTOM ASSURANCE STRIP & CTA BAR matching mockup */}
      <section className="bg-[#faf8f5] border-t border-[#ece6dc] py-6 sm:py-7">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            
            {/* 4 Brand Value Propositions on the Left */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 flex-1 w-full lg:w-auto">
              
              {/* Item 1 */}
              <div className="flex items-center space-x-3">
                <Gem className="h-5 w-5 text-stone-700 stroke-[1.25] shrink-0" />
                <div className="leading-tight">
                  <span className="text-xs font-bold text-stone-900 block">Thoughtfully</span>
                  <span className="text-[11px] text-stone-500 font-light">Curated Designs</span>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-center space-x-3">
                <ShieldCheck className="h-5 w-5 text-stone-700 stroke-[1.25] shrink-0" />
                <div className="leading-tight">
                  <span className="text-xs font-bold text-stone-900 block">Premium Materials</span>
                  <span className="text-[11px] text-stone-500 font-light">& Lasting Finish</span>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-center space-x-3">
                <Package className="h-5 w-5 text-stone-700 stroke-[1.25] shrink-0" />
                <div className="leading-tight">
                  <span className="text-xs font-bold text-stone-900 block">Beautiful Packaging</span>
                  <span className="text-[11px] text-stone-500 font-light">For Every Order</span>
                </div>
              </div>

              {/* Item 4 */}
              <div className="flex items-center space-x-3">
                <Truck className="h-5 w-5 text-stone-700 stroke-[1.25] shrink-0" />
                <div className="leading-tight">
                  <span className="text-xs font-bold text-stone-900 block">Secure & Reliable</span>
                  <span className="text-[11px] text-stone-500 font-light">Delivery</span>
                </div>
              </div>

            </div>

            {/* Vertical Divider (Desktop) */}
            <div className="hidden lg:block w-[1px] h-10 bg-[#e2d8cb]" />

            {/* Right Action Button: "SHOP YOUR ESSENCE →" */}
            <div className="w-full lg:w-auto shrink-0">
              <Link href="/shop" className="block w-full sm:w-auto">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-[#5c3d20] hover:bg-[#4a3018] text-white px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase flex items-center justify-center gap-2.5 transition-colors shadow-xs cursor-pointer text-center"
                >
                  <span>SHOP YOUR ESSENCE</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </motion.div>
              </Link>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
