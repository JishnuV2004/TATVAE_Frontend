'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../data/mock-data';
import { FadeIn, StaggerContainer, StaggerItem, appleEase } from '@/components/ui/motion';

export function CollectionsGrid() {
  return (
    <section id="collections" className="py-14 sm:py-20 bg-[#faf8f5] scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn className="flex items-end justify-between border-b border-stone-200/80 pb-4 mb-8">
          <div>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl text-stone-900 tracking-wide">
              EXPLORE TATVAE
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 font-light tracking-wide">
              Six distinct collections. Each with a unique essence.
            </p>
          </div>

          <Link
            href="#collections"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-stone-900 hover:text-[#b2834b] tracking-wider uppercase transition-colors"
          >
            <span>View All Collections</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </FadeIn>

        {/* 6 Collections Grid with Apple-style Stagger */}
        <StaggerContainer
          staggerDelay={0.07}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5"
        >
          {COLLECTIONS.map((item) => (
            <StaggerItem key={item.id}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: appleEase }}
                className="h-full"
              >
                <Link
                  href={item.href}
                  className="group flex flex-col h-full bg-white border border-[#ece6dc] hover:border-[#b2834b]/50 transition-all duration-300 shadow-2xs hover:shadow-lg"
                >
                  {/* Collection Thumbnail */}
                  <div className="relative aspect-4/3 sm:aspect-square w-full overflow-hidden bg-stone-100">
                    <motion.div
                      className="w-full h-full relative"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6, ease: appleEase }}
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                      />
                    </motion.div>
                  </div>

                  {/* Card Meta Content */}
                  <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="font-serif-luxury text-base sm:text-lg font-semibold tracking-wider text-stone-900 group-hover:text-[#b2834b] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-[10px] font-semibold tracking-widest text-[#b2834b] uppercase mt-0.5">
                        {item.essence}
                      </p>
                      <p className="text-[11px] text-stone-600 font-light mt-1.5 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-3.5 pt-2 border-t border-stone-100 flex items-center gap-1 text-[11px] font-semibold text-stone-900 group-hover:text-[#b2834b] tracking-wider uppercase transition-colors">
                      <span>Explore</span>
                      <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
