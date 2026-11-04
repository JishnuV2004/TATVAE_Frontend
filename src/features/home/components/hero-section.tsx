'use client';

import * as React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/mock-data';
import { appleEase } from '@/components/ui/motion';

export function HeroSection() {
  const [currentSlideIndex, setCurrentSlideIndex] = React.useState(0);
  const slide = HERO_SLIDES[currentSlideIndex];

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative w-full h-[520px] sm:h-[600px] lg:h-[680px] bg-stone-950 overflow-hidden select-none">
      {/* Background Image Carousel with Cinematic Apple-style Crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: appleEase }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority
            className="object-cover object-[center_28%]"
            sizes="100vw"
          />
          {/* Refined gradient scrim matching the luxury gold/terracotta aesthetic */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-950/45 to-transparent sm:via-stone-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-stone-950/30" />
        </motion.div>
      </AnimatePresence>

      {/* Main Hero Content */}
      <div className="relative z-20 h-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col justify-between py-12 sm:py-16">
        
        {/* Left Side Copy with Apple-style Staggered Text Reveal */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.8, ease: appleEase }}
            className="max-w-xl my-auto pt-6 sm:pt-10"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6, ease: appleEase }}
              className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-[#d8ad7b] uppercase mb-3"
            >
              {slide.tagline}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: appleEase }}
              className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl text-white font-normal tracking-wide leading-[1.08] whitespace-pre-line mb-5"
            >
              {slide.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: appleEase }}
              className="text-stone-300 text-xs sm:text-sm lg:text-[15px] font-normal leading-relaxed max-w-md mb-8"
            >
              {slide.description}
            </motion.p>

            <motion.a
              href={slide.buttonLink}
              whileHover={{ scale: 1.025, backgroundColor: '#9c713e' }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="inline-flex items-center gap-3 bg-[#b2834b] text-white text-xs sm:text-sm font-semibold tracking-wider px-6 py-3.5 shadow-md hover:shadow-lg cursor-pointer group"
            >
              <span>{slide.buttonText}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Section: Slide Indicator (Left) & Brand Traits (Right) */}
        <div className="flex items-end justify-between pt-6 border-t border-white/15">
          {/* Slide Indicator (e.g. 01 ── 02 03) */}
          <div className="flex items-center space-x-3 text-xs tracking-widest text-stone-300 font-mono">
            {HERO_SLIDES.map((_, idx) => {
              const numStr = `0${idx + 1}`;
              const isActive = idx === currentSlideIndex;
              return (
                <button
                  key={idx}
                  onClick={() => setCurrentSlideIndex(idx)}
                  className={`flex items-center gap-2 transition-all cursor-pointer ${
                    isActive ? 'text-white font-bold' : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <span>{numStr}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeSlideIndicator"
                      className="w-8 h-[1.5px] bg-white inline-block"
                      transition={{ duration: 0.4, ease: appleEase }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Vertical Traits List (Bottom Right) */}
          <div className="hidden sm:flex flex-col items-end space-y-0.5 text-[10px] lg:text-[11px] font-medium tracking-[0.22em] text-stone-300 uppercase">
            {slide.traits.map((trait, tIdx) => (
              <motion.span
                key={trait}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 0.9, x: 0 }}
                transition={{ delay: 0.1 * tIdx, duration: 0.5, ease: appleEase }}
                className="hover:opacity-100 transition-opacity"
              >
                {trait}
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      {/* Prev Navigation Arrow */}
      <motion.button
        type="button"
        onClick={handlePrev}
        whileHover={{ scale: 1.1, backgroundColor: 'rgba(0,0,0,0.6)' }}
        whileTap={{ scale: 0.9 }}
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-white/30 bg-black/25 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </motion.button>

      {/* Next Navigation Arrow */}
      <motion.button
        type="button"
        onClick={handleNext}
        whileHover={{ scale: 1.1, backgroundColor: 'rgba(0,0,0,0.6)' }}
        whileTap={{ scale: 0.9 }}
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-white/30 bg-black/25 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </motion.button>
    </section>
  );
}
