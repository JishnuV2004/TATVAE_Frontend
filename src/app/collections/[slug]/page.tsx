'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams, notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, ChevronRight, ShieldCheck, Sparkles, Feather } from 'lucide-react';
import { COLLECTIONS_DATA, PRODUCTS_DATABASE } from '@/data/products';
import { useWishlist } from '@/context/wishlist-context';
import { FadeIn, StaggerContainer, StaggerItem, appleEase } from '@/components/ui/motion';

export default function CollectionDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const collection = COLLECTIONS_DATA.find((c) => c.slug.toLowerCase() === slug?.toLowerCase());
  const { isInWishlist, toggleWishlist } = useWishlist();

  if (!collection) {
    return notFound();
  }

  // Filter products belonging to this collection
  const collectionProducts = PRODUCTS_DATABASE.filter(
    (p) => p.collection.toLowerCase() === collection.name.toLowerCase()
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <div className="bg-[#faf8f5] border-b border-[#ece6dc] py-3.5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-stone-500 font-light">
            <Link href="/" className="hover:text-stone-900 transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/collections" className="hover:text-stone-900 transition-colors">Collections</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-stone-900 font-medium">{collection.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Showcase Banner */}
      <section className="relative bg-[#faf7f2] border-b border-[#ece6dc] py-12 sm:py-16 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Copy */}
            <FadeIn direction="left" className="lg:col-span-7">
              <span className="text-[11px] font-bold tracking-[0.25em] text-[#b2834b] uppercase">
                {collection.essence}
              </span>
              <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl text-stone-900 font-normal tracking-wide mt-2 mb-4">
                {collection.name}
              </h1>
              <p className="text-stone-800 text-sm sm:text-base font-medium mb-3">
                {collection.subtitle}
              </p>
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed max-w-xl font-light mb-8">
                {collection.description}
              </p>

              {/* 3 Pillar Features Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {collection.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-white border border-[#ece6dc] shadow-2xs"
                  >
                    <div className="flex items-center gap-1.5 text-[#b2834b] mb-1">
                      {idx === 0 ? <ShieldCheck className="h-4 w-4" /> : idx === 1 ? <Feather className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                      <h4 className="text-[10px] font-bold tracking-wider uppercase text-stone-900 truncate">
                        {feat.title}
                      </h4>
                    </div>
                    <p className="text-[10px] text-stone-500 font-light leading-snug line-clamp-2">
                      {feat.description}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Right Hero Image */}
            <FadeIn direction="right" className="lg:col-span-5">
              <div className="relative aspect-4/3 sm:aspect-square w-full overflow-hidden border border-[#ece6dc] shadow-md bg-stone-100">
                <Image
                  src={collection.heroImage}
                  alt={collection.name}
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* Featured Products from this Collection */}
      <section className="py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-end justify-between border-b border-stone-200 pb-4 mb-8">
            <div>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl text-stone-900 tracking-wide">
                Featured from {collection.name}
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-1 font-light">
                Carefully curated designs that embody the {collection.essence.toLowerCase()}.
              </p>
            </div>
            <span className="text-xs text-stone-400 font-medium">
              {collectionProducts.length} pieces available
            </span>
          </div>

          {/* Product Grid */}
          <StaggerContainer
            staggerDelay={0.08}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6"
          >
            {collectionProducts.map((product) => {
              const favorited = isInWishlist(product.id);
              return (
                <StaggerItem key={product.id}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3, ease: appleEase }}
                    className="group flex flex-col bg-white border border-[#ece6dc] hover:border-[#b2834b]/40 shadow-2xs hover:shadow-md transition-all"
                  >
                    {/* Image with Wishlist */}
                    <div className="relative aspect-square w-full overflow-hidden bg-[#faf7f2]">
                      <Link href={`/products/${product.id}`} className="block w-full h-full">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        />
                      </Link>

                      {/* Wishlist Button */}
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product)}
                        className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/85 hover:bg-white text-stone-700 hover:text-red-500 backdrop-blur-xs transition-colors cursor-pointer"
                        aria-label="Save to wishlist"
                      >
                        <Heart
                          className={`h-3.5 w-3.5 transition-colors ${
                            favorited ? 'fill-red-500 text-red-500' : 'text-stone-600'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Meta */}
                    <div className="p-4 flex flex-col flex-1 justify-between">
                      <div>
                        <span className="text-[10px] font-semibold tracking-wider text-[#b2834b] uppercase">
                          {product.collection}
                        </span>
                        <Link href={`/products/${product.id}`}>
                          <h3 className="text-xs sm:text-sm font-medium text-stone-900 group-hover:text-[#b2834b] transition-colors mt-0.5 line-clamp-1">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="text-xs text-stone-500 font-light mt-1 line-clamp-1">
                          {product.material}
                        </p>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-sm font-semibold text-stone-900">
                            ₹{product.price.toLocaleString('en-IN')}
                          </span>
                          {product.originalPrice && (
                            <span className="text-[11px] text-stone-400 line-through">
                              ₹{product.originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>

                        <Link
                          href={`/products/${product.id}`}
                          className="text-[11px] font-semibold text-stone-900 hover:text-[#b2834b] tracking-wider uppercase inline-flex items-center gap-1"
                        >
                          <span>View</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

        </div>
      </section>
    </div>
  );
}

