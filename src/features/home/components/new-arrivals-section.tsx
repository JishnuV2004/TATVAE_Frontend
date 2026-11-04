'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Heart, ArrowRight } from 'lucide-react';
import { NEW_ARRIVALS } from '../data/mock-data';

export function NewArrivalsSection() {
  const [wishlist, setWishlist] = React.useState<Record<string, boolean>>({
    'prod-1': true,
    'prod-3': true,
  });

  const scrollRef = React.useRef<HTMLDivElement>(null);

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlist((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -280 : 280;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="new-arrivals" className="py-12 sm:py-16 bg-white scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-end justify-between border-b border-stone-200 pb-4 mb-8">
          <div>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl text-stone-900 tracking-wide">
              NEW ARRIVALS
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 font-light tracking-wide">
              Fresh designs, ready for your story.
            </p>
          </div>

          <Link
            href="#new-arrivals"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-stone-900 hover:text-[#b2834b] tracking-wider uppercase transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Main Grid: Products Carousel on Left (8 cols) + Brand Essence Showcase on Right (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* Left Column: Product Carousel */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div className="relative">
              {/* Prev Button */}
              <button
                type="button"
                onClick={() => handleScroll('left')}
                className="absolute -left-3 sm:-left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full border border-stone-300 bg-white/95 text-stone-700 shadow-sm hover:bg-stone-50 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {/* Scrollable Products List */}
              <div
                ref={scrollRef}
                className="flex gap-4 overflow-x-auto pb-4 pt-1 px-1 scrollbar-none scroll-smooth snap-x"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {NEW_ARRIVALS.map((product) => {
                  const isFavorited = !!wishlist[product.id];
                  return (
                    <div
                      key={product.id}
                      className="group flex-shrink-0 w-[160px] sm:w-[190px] flex flex-col bg-white border border-[#ece6dc] hover:border-[#b2834b]/40 transition-all shadow-2xs hover:shadow-sm snap-start"
                    >
                      {/* Product Image */}
                      <div className="relative aspect-square w-full overflow-hidden bg-[#fbf9f5]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          sizes="200px"
                        />
                        {/* Wishlist Heart Icon */}
                        <button
                          type="button"
                          onClick={(e) => toggleWishlist(product.id, e)}
                          className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 hover:bg-white text-stone-700 hover:text-red-500 backdrop-blur-xs transition-colors cursor-pointer"
                          aria-label="Toggle wishlist"
                        >
                          <Heart
                            className={`h-3.5 w-3.5 transition-colors ${
                              isFavorited ? 'fill-red-500 text-red-500' : 'text-stone-600'
                            }`}
                          />
                        </button>
                      </div>

                      {/* Product Info */}
                      <div className="p-3 flex flex-col flex-1 justify-between">
                        <div>
                          <h3 className="text-xs sm:text-[13px] font-medium text-stone-900 group-hover:text-[#b2834b] transition-colors line-clamp-1">
                            {product.name}
                          </h3>
                          <p className="text-xs font-semibold text-stone-800 mt-1">
                            ₹{product.price.toLocaleString('en-IN')}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Next Button */}
              <button
                type="button"
                onClick={() => handleScroll('right')}
                className="absolute -right-3 sm:-right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full border border-stone-300 bg-white/95 text-stone-700 shadow-sm hover:bg-stone-50 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Column: "MORE THAN JEWELLERY" Manifesto Banner */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col bg-[#faf7f2] border border-[#ece6dc] overflow-hidden">
            {/* Stacked Bangles Image */}
            <div className="relative h-48 sm:h-auto sm:w-1/2 lg:w-full lg:h-52 overflow-hidden bg-stone-100">
              <Image
                src="https://images.unsplash.com/photo-1611591475870-ff6ff514ffc1?auto=format&fit=crop&w=800&q=80"
                alt="Stacked gold bangles on stone"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 50vw, 33vw"
              />
            </div>

            {/* Manifesto Copy */}
            <div className="p-6 sm:p-7 flex flex-col justify-center sm:w-1/2 lg:w-full">
              <p className="text-[10px] font-bold tracking-[0.22em] text-[#b2834b] uppercase">
                OUR ESSENCE
              </p>
              <h3 className="font-serif-luxury text-xl sm:text-2xl text-stone-900 font-semibold tracking-wide mt-1.5 mb-2 leading-snug">
                MORE THAN JEWELLERY.
              </h3>
              <p className="text-xs text-stone-600 font-light leading-relaxed mb-5">
                TATVAE is a celebration of every you — crafted for every moment, and every chapter.
              </p>
              <div>
                <Link
                  href="#about"
                  className="inline-flex items-center gap-2 border border-stone-900 px-4 py-2 text-xs font-semibold tracking-widest text-stone-900 uppercase hover:bg-stone-900 hover:text-white transition-all group"
                >
                  <span>Our Story</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
