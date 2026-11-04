import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/mock-data';

export function CategoryGrid() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-end justify-between border-b border-stone-200 pb-4 mb-6 sm:mb-8">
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
        </div>

        {/* 3 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="group relative h-[320px] sm:h-[380px] lg:h-[420px] overflow-hidden bg-stone-900 block"
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/30 to-transparent" />

              {/* Text Content Overlay */}
              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end text-white">
                <h3 className="font-serif-luxury text-2xl sm:text-3xl tracking-widest uppercase font-medium">
                  {cat.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 font-light mt-1 mb-4">
                  {cat.tagline}
                </p>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#d8ad7b] group-hover:text-white transition-colors">
                  <span>{cat.linkText}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
