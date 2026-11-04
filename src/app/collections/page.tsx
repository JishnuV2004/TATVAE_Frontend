'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { COLLECTIONS_DATA } from '@/data/products';
import { FadeIn, StaggerContainer, StaggerItem, appleEase } from '@/components/ui/motion';

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-[#faf8f5] py-14 sm:py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <FadeIn className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#f4ede4] text-[#b2834b] text-[11px] font-bold tracking-[0.25em] uppercase mb-4">
            <Sparkles className="h-3 w-3" />
            <span>EXPLORE TATVAE</span>
          </div>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl text-stone-900 tracking-wide">
            Every You Has an Essence.
          </h1>
          <p className="text-stone-600 text-sm sm:text-base font-light mt-3 leading-relaxed">
            Discover the six distinct worlds of TATVAE. Crafted to honor every chapter, mood, and expression of your life.
          </p>
        </FadeIn>

        {/* 6 Collections Grid */}
        <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COLLECTIONS_DATA.map((col) => (
            <StaggerItem key={col.id}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease: appleEase }}
                className="h-full"
              >
                <Link
                  href={`/collections/${col.slug}`}
                  className="group flex flex-col h-full bg-white border border-[#ece6dc] hover:border-[#b2834b]/60 transition-all duration-300 shadow-2xs hover:shadow-xl overflow-hidden"
                >
                  {/* Hero Thumbnail with Zoom */}
                  <div className="relative aspect-4/3 w-full overflow-hidden bg-stone-100">
                    <motion.div
                      className="w-full h-full relative"
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.7, ease: appleEase }}
                    >
                      <Image
                        src={col.heroImage}
                        alt={col.name}
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </motion.div>
                    
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 text-[10px] font-bold tracking-widest text-stone-900 uppercase">
                      {col.essence}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold tracking-wider text-stone-900 group-hover:text-[#b2834b] transition-colors">
                        {col.name}
                      </h2>
                      <p className="text-xs font-semibold text-[#b2834b] tracking-wider uppercase mt-1">
                        {col.subtitle}
                      </p>
                      <p className="text-xs text-stone-600 font-light mt-3 leading-relaxed">
                        {col.description}
                      </p>

                      {/* Traits Chips */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {col.traits.map((trait) => (
                          <span
                            key={trait}
                            className="text-[9px] font-medium tracking-wider uppercase px-2 py-0.5 bg-[#f8f5f0] text-stone-600 border border-stone-200"
                          >
                            {trait}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-stone-900 group-hover:text-[#b2834b] tracking-widest uppercase transition-colors">
                      <span>Explore Collection</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </div>
  );
}

