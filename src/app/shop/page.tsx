'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Heart, ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCTS_DATABASE } from '@/data/products';
import { useWishlist } from '@/context/wishlist-context';
import { FadeIn, StaggerContainer, StaggerItem, appleEase } from '@/components/ui/motion';

const CATEGORIES = ['All', 'Earrings', 'Necklaces', 'Chains', 'Bangles', 'Bracelets', 'Rings'] as const;
const GENDERS = ['All', 'Women', 'Men', 'Kids'] as const;
const ESSENCES = ['All', 'SAARA', 'STHIRA', 'KALĀ', 'VYAKTHI', 'RŪPA', 'UTSAVA'] as const;

export default function ShopPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialFilter = searchParams.get('filter');

  const [selectedCategory, setSelectedCategory] = React.useState<string>(initialCategory);
  const [selectedGender, setSelectedGender] = React.useState<string>('All');
  const [selectedEssence, setSelectedEssence] = React.useState<string>('All');
  const [sortBy, setSortBy] = React.useState<'featured' | 'price-low' | 'price-high'>('featured');

  const { isInWishlist, toggleWishlist } = useWishlist();

  // Filter products
  const filteredProducts = React.useMemo(() => {
    return PRODUCTS_DATABASE.filter((product) => {
      if (initialFilter === 'new' && !product.isNew) return false;
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (selectedGender !== 'All' && product.gender !== selectedGender) return false;
      if (selectedEssence !== 'All' && product.collection !== selectedEssence) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });
  }, [selectedCategory, selectedGender, selectedEssence, sortBy, initialFilter]);

  return (
    <div className="min-h-screen bg-white">
      {/* Catalog Top Header Banner */}
      <section className="bg-[#faf7f2] border-b border-[#ece6dc] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto">
            <span className="text-[11px] font-bold tracking-[0.25em] text-[#b2834b] uppercase">
              SHOP ALL JEWELLERY
            </span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl text-stone-900 tracking-wide mt-1.5 mb-3">
              All Essences. Timeless Pieces.
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
              Explore meticulously crafted designs for every expression, celebration, and everyday moment.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filter and Control Bar */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-[#ece6dc] py-4">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            
            {/* Category Filter Tabs */}
            <div className="flex items-center space-x-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs rounded-full transition-all shrink-0 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-stone-900 text-white font-medium'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Right Controls: Essence, Gender, Sort */}
            <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end text-xs">
              <select
                value={selectedGender}
                onChange={(e) => setSelectedGender(e.target.value)}
                className="bg-[#f8f6f1] border border-stone-200 rounded-lg px-2.5 py-1.5 text-stone-700 focus:outline-none"
              >
                <option value="All">All Genders</option>
                {GENDERS.filter((g) => g !== 'All').map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>

              <select
                value={selectedEssence}
                onChange={(e) => setSelectedEssence(e.target.value)}
                className="bg-[#f8f6f1] border border-stone-200 rounded-lg px-2.5 py-1.5 text-stone-700 focus:outline-none"
              >
                <option value="All">All Essences</option>
                {ESSENCES.filter((es) => es !== 'All').map((es) => (
                  <option key={es} value={es}>{es}</option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-low' | 'price-high')}
                className="bg-[#f8f6f1] border border-stone-200 rounded-lg px-2.5 py-1.5 text-stone-700 focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

          </div>
        </div>
      </div>

      {/* Main Product Catalog Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center justify-between mb-8">
            <span className="text-xs text-stone-500 font-light">
              Showing <span className="font-semibold text-stone-800">{filteredProducts.length}</span> pieces
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center border border-dashed border-stone-300 rounded-lg">
              <Sparkles className="h-8 w-8 text-stone-400 mx-auto mb-3" />
              <h3 className="text-base font-semibold text-stone-800">No pieces found</h3>
              <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
                Try selecting different category or essence filters to explore more of our collection.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedGender('All');
                  setSelectedEssence('All');
                }}
                className="mt-4 px-4 py-2 bg-stone-900 text-white text-xs font-semibold rounded-none uppercase tracking-wider"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <StaggerContainer
              staggerDelay={0.06}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6"
            >
              {filteredProducts.map((product) => {
                const favorited = isInWishlist(product.id);
                return (
                  <StaggerItem key={product.id}>
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.3, ease: appleEase }}
                      className="group flex flex-col bg-white border border-[#ece6dc] hover:border-[#b2834b]/40 shadow-2xs hover:shadow-md transition-all"
                    >
                      {/* Product Image */}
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

                      {/* Info */}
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

                        <div className="mt-3.5 pt-2.5 border-t border-stone-100 flex items-center justify-between">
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
          )}

        </div>
      </section>
    </div>
  );
}
