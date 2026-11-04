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

export default function SearchPage() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');

  const { isInWishlist, toggleWishlist } = useWishlist();

  const searchResults = React.useMemo(() => {
    const term = q.toLowerCase().trim();
    return PRODUCTS_DATABASE.filter((product) => {
      const matchText =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.collection.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);

      const matchCategory =
        selectedCategory === 'All' || product.category === selectedCategory;

      return matchText && matchCategory;
    });
  }, [q, selectedCategory]);

  return (
    <div className="min-h-screen bg-white">
      {/* Search Header Banner matching mockup */}
      <section className="bg-[#faf7f2] border-b border-[#ece6dc] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-xl mx-auto">
            <span className="text-[11px] font-bold tracking-[0.25em] text-[#b2834b] uppercase">
              SEARCH RESULTS
            </span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl text-stone-900 tracking-wide mt-1.5 mb-2">
              Pieces That Speak to You.
            </h1>
            <p className="text-xs sm:text-sm text-stone-500 font-light">
              Showing curated results for <span className="font-semibold text-stone-900">&ldquo;{q || 'All Collections'}&rdquo;</span>
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Main Grid: Filters + Results */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Filter Sidebar */}
          <div className="lg:col-span-3 bg-[#faf8f5] border border-[#ece6dc] p-5 shadow-2xs">
            <h3 className="text-xs font-bold tracking-widest text-stone-900 uppercase pb-3 border-b border-[#ece6dc] mb-4">
              Filter By Category
            </h3>

            <div className="space-y-1.5 text-xs">
              {['All', 'Earrings', 'Necklaces', 'Chains', 'Bangles', 'Bracelets', 'Rings'].map((cat) => {
                const count =
                  cat === 'All'
                    ? PRODUCTS_DATABASE.length
                    : PRODUCTS_DATABASE.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full flex items-center justify-between py-2 px-2.5 transition-colors cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-stone-900 text-white font-medium'
                        : 'text-stone-700 hover:bg-white hover:text-stone-900'
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="text-[10px] opacity-70">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Product Results */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between pb-4 border-b border-stone-200 mb-6">
              <span className="text-xs text-stone-500 font-light">
                <span className="font-semibold text-stone-900">{searchResults.length}</span> products found
              </span>
            </div>

            {searchResults.length === 0 ? (
              <div className="py-16 text-center border border-dashed border-stone-300">
                <Sparkles className="h-8 w-8 text-stone-400 mx-auto mb-3" />
                <h3 className="text-base font-semibold text-stone-800">No matching pieces found</h3>
                <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
                  Try searching for a different keyword like &quot;pendant&quot;, &quot;earrings&quot;, or &quot;bracelet&quot;.
                </p>
                <Link
                  href="/shop"
                  className="mt-4 inline-block px-5 py-2.5 bg-stone-900 text-white text-xs font-semibold uppercase tracking-wider"
                >
                  Browse Full Catalog
                </Link>
              </div>
            ) : (
              <StaggerContainer
                staggerDelay={0.06}
                className="grid grid-cols-2 sm:grid-cols-3 gap-5"
              >
                {searchResults.map((product) => {
                  const favorited = isInWishlist(product.id);
                  return (
                    <StaggerItem key={product.id}>
                      <motion.div
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.3, ease: appleEase }}
                        className="group flex flex-col bg-white border border-[#ece6dc] hover:border-[#b2834b]/40 shadow-2xs hover:shadow-md transition-all"
                      >
                        <div className="relative aspect-square w-full bg-[#faf7f2] overflow-hidden">
                          <Link href={`/products/${product.id}`} className="block w-full h-full">
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                              sizes="200px"
                            />
                          </Link>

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

                        <div className="p-3.5 flex flex-col flex-1 justify-between">
                          <div>
                            <span className="text-[10px] font-bold tracking-wider text-[#b2834b] uppercase">
                              {product.collection}
                            </span>
                            <Link href={`/products/${product.id}`}>
                              <h3 className="text-xs font-medium text-stone-900 group-hover:text-[#b2834b] transition-colors mt-0.5 line-clamp-1">
                                {product.name}
                              </h3>
                            </Link>
                          </div>

                          <div className="mt-3 pt-2 border-t border-stone-100 flex items-center justify-between">
                            <span className="text-xs font-semibold text-stone-900">
                              ₹{product.price.toLocaleString('en-IN')}
                            </span>
                            <Link
                              href={`/products/${product.id}`}
                              className="text-[11px] font-semibold text-stone-900 hover:text-[#b2834b] uppercase inline-flex items-center gap-1"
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

        </div>
      </div>
    </div>
  );
}
