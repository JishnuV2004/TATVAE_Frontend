'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/mock-data';
import { FadeIn, StaggerContainer, StaggerItem, appleEase } from '@/components/ui/motion';

export function CategoryGrid() {
  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Apple-style FadeIn */}
        <FadeIn className="flex items-end justify-between border-b border-stone-200 pb-4 mb-8">
          <div>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl text-stone-900 tracking-wide">
              SHOP YOUR ESSENCE
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 font-light tracking-wide">
              Jewellery for every expression.
            </p>
          </div>

          <Link
            href="#collections"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-stone-900 hover:text-[#b2834b] tracking-wider uppercase transition-colors"
          >
            <span>Explore All</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </FadeIn>

        {/* 3 Categories Grid with Staggered Entrance */}
        <StaggerContainer
          staggerDelay={0.12}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7"
        >
          {CATEGORIES.map((cat) => (
            <StaggerItem key={cat.id}>
              <Link
                href={cat.href}
                className="group relative h-[340px] sm:h-[400px] lg:h-[450px] overflow-hidden bg-stone-900 block rounded-none"
              >
                {/* Image with fluid Apple-like hover zoom */}
                <motion.div
                  className="w-full h-full relative"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8, ease: appleEase }}
                >
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </motion.div>

                {/* Subtle gradient scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/30 to-transparent pointer-events-none" />

                {/* Text Content Overlay with Micro-motion on Hover */}
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end text-white">
                  <motion.h3
                    className="font-serif-luxury text-2xl sm:text-3xl tracking-widest uppercase font-medium"
                    initial={{ y: 0 }}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.3 }}
                  >
                    {cat.title}
                  </motion.h3>
                  
                  <p className="text-xs sm:text-sm text-stone-300 font-light mt-1 mb-4">
                    {cat.tagline}
                  </p>

                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#d8ad7b] group-hover:text-white transition-colors">
                    <span>{cat.linkText}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
