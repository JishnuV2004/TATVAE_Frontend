'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams, notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Heart,
  ChevronRight,
  ShieldCheck,
  Feather,
  Sparkles,
  Gift,
  ChevronLeft,
  ArrowRight,
  Shield,
} from 'lucide-react';
import { COLLECTIONS_DATA, PRODUCTS_DATABASE } from '@/data/products';
import { useWishlist } from '@/context/wishlist-context';
import { FadeIn, StaggerContainer, StaggerItem, appleEase } from '@/components/ui/motion';

// Category Carousel Items for KALĀ (Matching Mockup)
const KALA_CATEGORIES = [
  {
    id: 'earrings',
    name: 'Earrings',
    categoryKey: 'Earrings',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=300&q=80',
    fallbackIcon: '🦋',
  },
  {
    id: 'chains',
    name: 'Chains',
    categoryKey: 'Chains',
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=300&q=80',
    fallbackIcon: '✨',
  },
  {
    id: 'pendants',
    name: 'Pendants',
    categoryKey: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=300&q=80',
    fallbackIcon: '🌸',
  },
  {
    id: 'chain-pendant-sets',
    name: 'Chain Pendant Sets',
    categoryKey: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=80',
    fallbackIcon: '📿',
  },
  {
    id: 'bracelets',
    name: 'Bracelets',
    categoryKey: 'Bracelets',
    image: 'https://images.unsplash.com/photo-1611591475870-ff6ff514ffc1?auto=format&fit=crop&w=300&q=80',
    fallbackIcon: '💫',
  },
  {
    id: 'bangles',
    name: 'Bangles',
    categoryKey: 'Bangles',
    image: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=300&q=80',
    fallbackIcon: '⭕',
  },
  {
    id: 'kids-sets',
    name: 'Kids Sets',
    categoryKey: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=300&q=80',
    fallbackIcon: '👑',
  },
  {
    id: 'boys-collection',
    name: 'Boys Collection',
    categoryKey: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    fallbackIcon: '🧸',
  },
  {
    id: 'hair-accessories',
    name: 'Hair Accessories',
    categoryKey: 'All',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=300&q=80',
    fallbackIcon: '🌼',
  },
  {
    id: 'gift-sets',
    name: 'Gift Sets',
    categoryKey: 'All',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=300&q=80',
    fallbackIcon: '🎁',
  },
];

export default function CollectionDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const collection = COLLECTIONS_DATA.find((c) => c.slug.toLowerCase() === slug?.toLowerCase());
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [activeCategory, setActiveCategory] = React.useState<string>('All');
  const carouselRef = React.useRef<HTMLDivElement>(null);

  if (!collection) {
    return notFound();
  }

  const isKala = collection.slug.toLowerCase() === 'kala';

  // Filter products belonging to this collection
  const allCollectionProducts = PRODUCTS_DATABASE.filter(
    (p) => p.collection.toLowerCase() === collection.name.toLowerCase()
  );

  const displayedProducts = activeCategory === 'All'
    ? allCollectionProducts
    : allCollectionProducts.filter((p) => p.category === activeCategory);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -280 : 280;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Breadcrumb */}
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
      {isKala ? (
        /* Exact KALĀ Hero Banner matching Mockup */
        <section className="relative w-full bg-[#f6ede4] border-b border-[#e9ded2] overflow-hidden min-h-[380px] sm:min-h-[460px] flex items-center">
          {/* Background image & gradient overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=1600&q=85"
              alt="KALĀ Kids Collection"
              fill
              priority
              className="object-cover object-center opacity-90 brightness-95"
            />
            {/* Subtle warm luxury gradients for readability */}
            <div className="absolute inset-0 bg-linear-to-r from-[#2c1d18]/75 via-[#3b2721]/50 to-transparent sm:w-2/3" />
            <div className="absolute inset-0 bg-linear-to-l from-stone-900/60 via-transparent to-transparent sm:w-1/3 ml-auto hidden lg:block" />
          </div>

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Copy */}
              <FadeIn direction="left" className="lg:col-span-7 text-white">
                <span className="text-[12px] font-bold tracking-[0.35em] text-[#e8cbb1] uppercase">
                  K A L Ā
                </span>
                <h1 className="font-serif-luxury text-4xl sm:text-6xl text-white font-normal tracking-wide mt-2 mb-3">
                  Kids Essence
                </h1>
                <p className="text-[#f5dfce] text-base sm:text-lg font-medium mb-2">
                  Little expressions. Big stories.
                </p>
                <p className="text-stone-200 text-xs sm:text-sm font-light leading-relaxed max-w-lg mb-8">
                  Thoughtfully designed jewellery for their playful days and precious moments.
                </p>

                <div className="flex items-center gap-4">
                  <a
                    href="#featured-products"
                    className="inline-flex items-center gap-2 bg-[#a37542] hover:bg-[#8e6335] text-white text-xs sm:text-sm font-semibold tracking-wider uppercase px-6 py-3.5 shadow-md transition-all rounded-xs"
                  >
                    <span>EXPLORE KALĀ</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </FadeIn>

              {/* Right Stacked Feature Badges */}
              <FadeIn direction="right" className="lg:col-span-5 flex justify-end">
                <div className="w-full sm:max-w-xs space-y-3">
                  <div className="flex items-center gap-3.5 p-3 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-stone-200/50">
                    <div className="w-9 h-9 rounded-full bg-[#f9eee3] flex items-center justify-center text-[#93693e] shrink-0">
                      <Shield className="h-4 w-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-stone-800">
                      Safe & Skin Friendly
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5 p-3 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-stone-200/50">
                    <div className="w-9 h-9 rounded-full bg-[#f9eee3] flex items-center justify-center text-[#93693e] shrink-0">
                      <Feather className="h-4 w-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-stone-800">
                      Lightweight & Comfortable
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5 p-3 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-stone-200/50">
                    <div className="w-9 h-9 rounded-full bg-[#f9eee3] flex items-center justify-center text-[#93693e] shrink-0">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-stone-800">
                      Playful & Trendy Designs
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5 p-3 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-stone-200/50">
                    <div className="w-9 h-9 rounded-full bg-[#f9eee3] flex items-center justify-center text-[#93693e] shrink-0">
                      <Gift className="h-4 w-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-stone-800">
                      Perfect for Little Moments
                    </span>
                  </div>
                </div>
              </FadeIn>

            </div>
          </div>
        </section>
      ) : (
        /* Generic Luxury Hero Banner for Other Collections */
        <section className="relative bg-[#faf7f2] border-b border-[#ece6dc] py-12 sm:py-16 overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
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

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {collection.features.map((feat, idx) => (
                    <div key={idx} className="p-3.5 bg-white border border-[#ece6dc] shadow-2xs">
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
      )}

      {/* Horizontal Category Carousel (Matching Mockup with Arrow Controls) */}
      {isKala && (
        <section className="py-8 bg-[#faf8f5] border-b border-[#ece6dc] overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative flex items-center">
              
              {/* Prev Button */}
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                className="hidden md:flex absolute -left-3 z-10 w-9 h-9 rounded-full bg-white border border-stone-200 shadow-sm items-center justify-center text-stone-700 hover:text-stone-900 hover:bg-stone-50 transition-colors cursor-pointer"
                aria-label="Previous categories"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {/* Scrollable Track */}
              <div
                ref={carouselRef}
                className="flex items-center gap-6 overflow-x-auto scrollbar-none py-2 px-1 w-full scroll-smooth"
              >
                {KALA_CATEGORIES.map((cat) => {
                  const isSelected = activeCategory === cat.categoryKey;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.categoryKey)}
                      className="group flex flex-col items-center shrink-0 cursor-pointer focus:outline-none"
                    >
                      <div
                        className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden relative border transition-all duration-300 flex items-center justify-center ${
                          isSelected
                            ? 'border-[#93693e] ring-2 ring-[#93693e]/40 shadow-sm bg-white'
                            : 'border-stone-200 bg-white group-hover:border-stone-400 group-hover:scale-105'
                        }`}
                      >
                        <Image
                          src={cat.image}
                          alt={cat.name}
                          fill
                          className="object-cover object-center p-1.5 rounded-full"
                          sizes="80px"
                        />
                      </div>
                      <span
                        className={`text-[11px] sm:text-xs mt-2 text-center font-medium transition-colors whitespace-nowrap ${
                          isSelected ? 'text-[#93693e] font-semibold' : 'text-stone-700 group-hover:text-stone-900'
                        }`}
                      >
                        {cat.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Next Button */}
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                className="hidden md:flex absolute -right-3 z-10 w-9 h-9 rounded-full bg-white border border-stone-200 shadow-sm items-center justify-center text-stone-700 hover:text-stone-900 hover:bg-stone-50 transition-colors cursor-pointer"
                aria-label="Next categories"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

            </div>
          </div>
        </section>
      )}

      {/* Featured Products Grid */}
      <section id="featured-products" className="py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Row matching Mockup */}
          <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-8">
            <div>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl text-stone-900 tracking-wide font-normal">
                Featured from {collection.name}
              </h2>
              {isKala && (
                <p className="text-xs sm:text-sm text-stone-500 mt-0.5 font-light">
                  Handcrafted child-safe jewellery designed for every joyful memory.
                </p>
              )}
            </div>
            <Link
              href={`/shop?collection=${collection.slug}`}
              className="text-xs sm:text-sm font-semibold text-[#93693e] hover:text-[#765330] inline-flex items-center gap-1 transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Product Grid */}
          <StaggerContainer
            staggerDelay={0.06}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5"
          >
            {displayedProducts.map((product) => {
              const favorited = isInWishlist(product.id);
              return (
                <StaggerItem key={product.id}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: appleEase }}
                    className="group flex flex-col bg-white border border-[#ece6dc] hover:border-[#b2834b]/50 shadow-2xs hover:shadow-md transition-all rounded-xs overflow-hidden"
                  >
                    {/* Image Stage with Heart Icon */}
                    <div className="relative aspect-square w-full overflow-hidden bg-[#faf8f5]">
                      <Link href={`/products/${product.id}`} className="block w-full h-full">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                        />
                      </Link>

                      {/* Wishlist Button */}
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 hover:bg-white text-stone-600 hover:text-red-500 backdrop-blur-xs transition-colors cursor-pointer shadow-xs"
                        aria-label="Save to wishlist"
                      >
                        <Heart
                          className={`h-3.5 w-3.5 transition-colors ${
                            favorited ? 'fill-red-500 text-red-500' : 'text-stone-600'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Metadata */}
                    <div className="p-3 flex flex-col flex-1 justify-between">
                      <div>
                        <Link href={`/products/${product.id}`}>
                          <h3 className="text-xs font-medium text-stone-900 group-hover:text-[#93693e] transition-colors line-clamp-1">
                            {product.name}
                          </h3>
                        </Link>
                      </div>

                      <div className="mt-2 pt-1.5 flex items-baseline justify-between">
                        <span className="text-xs sm:text-sm font-bold text-stone-900">
                          ₹ {product.price.toLocaleString('en-IN')}
                        </span>
                        {product.originalPrice && (
                          <span className="text-[10px] text-stone-400 line-through">
                            ₹ {product.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

        </div>
      </section>

      {/* Bottom Lifestyle Banner (Matching 3-Photo Mockup Layout) */}
      <section className="bg-[#faf7f2] border-t border-[#ece6dc] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            
            {/* Tile 1 */}
            <div className="relative aspect-4/3 rounded-xs overflow-hidden border border-[#ece6dc] group shadow-xs">
              <Image
                src="https://images.unsplash.com/photo-1611591475870-ff6ff514ffc1?auto=format&fit=crop&w=800&q=80"
                alt="Designed for their little big moments"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-stone-900/80 via-stone-900/20 to-transparent flex items-end p-6">
                <div>
                  <div className="w-8 h-0.5 bg-[#d4af37] mb-2" />
                  <p className="font-serif-luxury text-lg sm:text-xl text-white font-normal leading-snug">
                    Designed for their little big moments.
                  </p>
                </div>
              </div>
            </div>

            {/* Tile 2 */}
            <div className="relative aspect-4/3 rounded-xs overflow-hidden border border-[#ece6dc] group shadow-xs">
              <Image
                src="https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80"
                alt="Safe. Stylish. Made for them."
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-stone-900/80 via-stone-900/20 to-transparent flex items-end p-6">
                <div>
                  <div className="w-8 h-0.5 bg-[#d4af37] mb-2" />
                  <p className="font-serif-luxury text-lg sm:text-xl text-white font-normal leading-snug">
                    Safe. Stylish. Made for them.
                  </p>
                </div>
              </div>
            </div>

            {/* Tile 3 */}
            <div className="relative aspect-4/3 rounded-xs overflow-hidden border border-[#ece6dc] group shadow-xs">
              <Image
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80"
                alt="Because their story deserves beauty too."
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-stone-900/80 via-stone-900/20 to-transparent flex items-end p-6">
                <div>
                  <div className="w-8 h-0.5 bg-[#d4af37] mb-2" />
                  <p className="font-serif-luxury text-lg sm:text-xl text-white font-normal leading-snug">
                    Because their story deserves beauty too.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
