'use client';

import * as React from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/mock-data';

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
    <section className="relative w-full h-[520px] sm:h-[600px] lg:h-[660px] bg-stone-900 overflow-hidden select-none">
      {/* Background Image Carousel with Smooth Transitions */}
      {HERO_SLIDES.map((s, idx) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlideIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <Image
            src={s.image}
            alt={s.title}
            fill
            priority={idx === 0}
            className="object-cover object-[center_28%]"
            sizes="100vw"
          />
          {/* Refined gradient overlays matching the luxury gold/terracotta aesthetic */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-950/45 to-transparent sm:via-stone-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-stone-950/30" />
        </div>
      ))}

      {/* Main Hero Content */}
      <div className="relative z-20 h-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col justify-between py-12 sm:py-16">
        
        {/* Left Side Copy */}
        <div className="max-w-xl my-auto pt-6 sm:pt-10">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-[#d8ad7b] uppercase mb-3">
            {slide.tagline}
          </p>

          <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl text-white font-normal tracking-wide leading-[1.08] whitespace-pre-line mb-5">
            {slide.title}
          </h1>

          <p className="text-stone-300 text-xs sm:text-sm lg:text-[15px] font-normal leading-relaxed max-w-md mb-8">
            {slide.description}
          </p>

          <a
            href={slide.buttonLink}
            className="inline-flex items-center gap-3 bg-[#b2834b] hover:bg-[#9c713e] text-white text-xs sm:text-sm font-semibold tracking-wider px-6 py-3.5 transition-all shadow-md hover:shadow-lg group"
          >
            <span>{slide.buttonText}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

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
                  {isActive && <span className="w-8 h-[1px] bg-white inline-block" />}
                </button>
              );
            })}
          </div>

          {/* Vertical Traits List (Bottom Right) */}
          <div className="hidden sm:flex flex-col items-end space-y-0.5 text-[10px] lg:text-[11px] font-medium tracking-[0.22em] text-stone-300 uppercase">
            {slide.traits.map((trait) => (
              <span key={trait} className="opacity-90 hover:opacity-100 transition-opacity">
                {trait}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Prev Navigation Arrow */}
      <button
        onClick={handlePrev}
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-white/30 bg-black/20 hover:bg-black/50 text-white flex items-center justify-center backdrop-blur-xs transition-all hover:scale-105 cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Next Navigation Arrow */}
      <button
        onClick={handleNext}
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-white/30 bg-black/20 hover:bg-black/50 text-white flex items-center justify-center backdrop-blur-xs transition-all hover:scale-105 cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </section>
  );
}
