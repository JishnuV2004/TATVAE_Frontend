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
  ShoppingBag,
  Check,
  Diamond,
} from 'lucide-react';
import { COLLECTIONS_DATA, PRODUCTS_DATABASE } from '@/data/products';
import { Product } from '@/types/tatvae';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { FadeIn, StaggerContainer, StaggerItem, appleEase } from '@/components/ui/motion';

// Category Carousel Items for KALĀ
const KALA_CATEGORIES = [
  {
    id: 'earrings',
    name: 'Earrings',
    categoryKey: 'Earrings',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'chains',
    name: 'Chains',
    categoryKey: 'Chains',
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'pendants',
    name: 'Pendants',
    categoryKey: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'chain-pendant-sets',
    name: 'Chain Pendant Sets',
    categoryKey: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'bracelets',
    name: 'Bracelets',
    categoryKey: 'Bracelets',
    image: 'https://images.unsplash.com/photo-1611591475870-ff6ff514ffc1?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'bangles',
    name: 'Bangles',
    categoryKey: 'Bangles',
    image: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'kids-sets',
    name: 'Kids Sets',
    categoryKey: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'boys-collection',
    name: 'Boys Collection',
    categoryKey: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'hair-accessories',
    name: 'Hair Accessories',
    categoryKey: 'All',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'gift-sets',
    name: 'Gift Sets',
    categoryKey: 'All',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=300&q=80',
  },
];

export default function CollectionDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const collection = COLLECTIONS_DATA.find((c) => c.slug.toLowerCase() === slug?.toLowerCase());
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  // State for KALĀ
  const [activeCategory, setActiveCategory] = React.useState<string>('All');
  const carouselRef = React.useRef<HTMLDivElement>(null);

  // Filter states for SAARA and general collections
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = React.useState<string[]>([]);
  const [selectedStones, setSelectedStones] = React.useState<string[]>([]);
  const [maxPrice, setMaxPrice] = React.useState<number>(5000);
  const [inStockOnly, setInStockOnly] = React.useState<boolean>(false);
  const [sortBy, setSortBy] = React.useState<string>('featured');
  const [currentPage, setCurrentPage] = React.useState<number>(1);
  const [addedProductId, setAddedProductId] = React.useState<string | null>(null);

  if (!collection) {
    return notFound();
  }

  const isKala = collection.slug.toLowerCase() === 'kala';
  const isSaara = collection.slug.toLowerCase() === 'saara';

  // Products belonging to this collection
  const allCollectionProducts = PRODUCTS_DATABASE.filter(
    (p) => p.collection.toLowerCase() === collection.name.toLowerCase()
  );

  // Quick Add To Bag Handler
  const handleQuickAdd = (product: Product) => {
    addToCart(product, 1);
    setAddedProductId(product.id);
    setTimeout(() => setAddedProductId(null), 2000);
  };

  // Filter Logic for SAARA & Catalog Collections
  const filteredProducts = allCollectionProducts.filter((product) => {
    if (selectedCategories.length > 0) {
      const matchCat = selectedCategories.some((cat) => {
        if (cat === 'Earrings') return product.category === 'Earrings';
        if (cat === 'Chains') return product.category === 'Chains';
        if (cat === 'Chain Pendants') return product.category === 'Necklaces';
        if (cat === 'Chain Pendant Earrings') return product.category === 'Necklaces' || product.category === 'Earrings';
        if (cat === 'Bracelets') return product.category === 'Bracelets';
        if (cat === 'Bangles') return product.category === 'Bangles';
        return true;
      });
      if (!matchCat) return false;
    }

    if (selectedMaterials.length > 0) {
      const matchMat = selectedMaterials.some((mat) =>
        product.material.toLowerCase().includes(mat.toLowerCase())
      );
      if (!matchMat) return false;
    }

    if (selectedStones.length > 0) {
      const matchStone = selectedStones.some((st) =>
        product.stone.toLowerCase().includes(st.toLowerCase())
      );
      if (!matchStone) return false;
    }

    if (product.price > maxPrice) return false;
    if (inStockOnly && !product.inStock) return false;

    return true;
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
  });

  // Category toggle helper
  const toggleCategoryFilter = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleMaterialFilter = (mat: string) => {
    setSelectedMaterials((prev) =>
      prev.includes(mat) ? prev.filter((m) => m !== mat) : [...prev, mat]
    );
  };

  const toggleStoneFilter = (stone: string) => {
    setSelectedStones((prev) =>
      prev.includes(stone) ? prev.filter((s) => s !== stone) : [...prev, stone]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedMaterials([]);
    setSelectedStones([]);
    setMaxPrice(5000);
    setInStockOnly(false);
  };

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -280 : 280;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* =========================================================================
          HERO BANNER SECTION
      ========================================================================= */}
      {isSaara ? (
        /* SAARA Hero Banner matching Mockup */
        <section className="relative w-full bg-[#f8f5ee] border-b border-[#ece6dc] overflow-hidden">
          <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
            
            {/* Background Lifestyle Visual & Watermark */}
            <div className="absolute right-0 top-0 bottom-0 w-full lg:w-3/5 z-0 pointer-events-none opacity-40 lg:opacity-90">
              <Image
                src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80"
                alt="SAARA Everyday Essence"
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-linear-to-r from-[#f8f5ee] via-[#f8f5ee]/80 lg:via-[#f8f5ee]/40 to-transparent" />
            </div>

            {/* Handwritten Script Watermark on top right */}
            <div className="hidden lg:block absolute right-16 top-12 z-10 pointer-events-none">
              <span className="font-serif italic text-3xl sm:text-4xl text-stone-800/80 drop-shadow-xs tracking-wide">
                Effortless<br />Beauty<br />Everyday
              </span>
            </div>

            {/* Left Content */}
            <div className="relative z-10 max-w-xl">
              {/* Breadcrumbs */}
              <nav className="flex items-center space-x-2 text-xs text-stone-500 font-light mb-4">
                <Link href="/" className="hover:text-stone-900 transition-colors">Home</Link>
                <ChevronRight className="h-3 w-3" />
                <Link href="/collections" className="hover:text-stone-900 transition-colors">Collections</Link>
                <ChevronRight className="h-3 w-3" />
                <span className="text-stone-900 font-medium">{collection.name}</span>
              </nav>

              <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl text-stone-900 font-normal tracking-wide mb-2">
                SAARA
              </h1>
              <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#b2834b] uppercase block mb-3">
                EVERYDAY ESSENCE
              </span>
              <p className="text-stone-700 text-xs sm:text-sm leading-relaxed font-light mb-8 max-w-lg">
                Effortless designs for your everyday you. Minimal, modern and versatile pieces that beautifully complement every moment.
              </p>

              {/* 4 Circular Feature Badges in a Horizontal Row matching Mockup */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                  <div className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-700 bg-white/80 mb-2 shadow-2xs">
                    <Diamond className="h-4 w-4 text-[#a37542]" />
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase text-stone-800">
                    EVERYDAY DESIGNS
                  </span>
                </div>

                <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                  <div className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-700 bg-white/80 mb-2 shadow-2xs">
                    <Feather className="h-4 w-4 text-[#a37542]" />
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase text-stone-800">
                    LIGHTWEIGHT & COMFORTABLE
                  </span>
                </div>

                <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                  <div className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-700 bg-white/80 mb-2 shadow-2xs">
                    <ShieldCheck className="h-4 w-4 text-[#a37542]" />
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase text-stone-800">
                    ANTI-TARNISH FINISH
                  </span>
                </div>

                <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                  <div className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-700 bg-white/80 mb-2 shadow-2xs">
                    <Sparkles className="h-4 w-4 text-[#a37542]" />
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase text-stone-800">
                    VERSATILE STYLES
                  </span>
                </div>
              </div>

            </div>
          </div>
        </section>
      ) : isKala ? (
        /* KALĀ Hero Banner matching Mockup */
        <section className="relative w-full bg-[#f6ede4] border-b border-[#e9ded2] overflow-hidden min-h-[380px] sm:min-h-[460px] flex items-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=1600&q=85"
              alt="KALĀ Kids Collection"
              fill
              priority
              className="object-cover object-center opacity-90 brightness-95"
            />
            <div className="absolute inset-0 bg-linear-to-r from-[#2c1d18]/75 via-[#3b2721]/50 to-transparent sm:w-2/3" />
            <div className="absolute inset-0 bg-linear-to-l from-stone-900/60 via-transparent to-transparent sm:w-1/3 ml-auto hidden lg:block" />
          </div>

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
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
                    href="#kala-products"
                    className="inline-flex items-center gap-2 bg-[#a37542] hover:bg-[#8e6335] text-white text-xs sm:text-sm font-semibold tracking-wider uppercase px-6 py-3.5 shadow-md transition-all rounded-xs"
                  >
                    <span>EXPLORE KALĀ</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </FadeIn>

              <FadeIn direction="right" className="lg:col-span-5 flex justify-end">
                <div className="w-full sm:max-w-xs space-y-3">
                  <div className="flex items-center gap-3.5 p-3 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-stone-200/50">
                    <div className="w-9 h-9 rounded-full bg-[#f9eee3] flex items-center justify-center text-[#93693e] shrink-0">
                      <Shield className="h-4 w-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-stone-800">Safe & Skin Friendly</span>
                  </div>
                  <div className="flex items-center gap-3.5 p-3 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-stone-200/50">
                    <div className="w-9 h-9 rounded-full bg-[#f9eee3] flex items-center justify-center text-[#93693e] shrink-0">
                      <Feather className="h-4 w-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-stone-800">Lightweight & Comfortable</span>
                  </div>
                  <div className="flex items-center gap-3.5 p-3 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-stone-200/50">
                    <div className="w-9 h-9 rounded-full bg-[#f9eee3] flex items-center justify-center text-[#93693e] shrink-0">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-stone-800">Playful & Trendy Designs</span>
                  </div>
                  <div className="flex items-center gap-3.5 p-3 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-stone-200/50">
                    <div className="w-9 h-9 rounded-full bg-[#f9eee3] flex items-center justify-center text-[#93693e] shrink-0">
                      <Gift className="h-4 w-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-stone-800">Perfect for Little Moments</span>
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

      {/* =========================================================================
          KALĀ CATEGORY CAROUSEL & SPECIAL GRID (If on KALĀ)
      ========================================================================= */}
      {isKala && (
        <>
          <section className="py-8 bg-[#faf8f5] border-b border-[#ece6dc] overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative flex items-center">
                <button
                  type="button"
                  onClick={() => scrollCarousel('left')}
                  className="hidden md:flex absolute -left-3 z-10 w-9 h-9 rounded-full bg-white border border-stone-200 shadow-sm items-center justify-center text-stone-700 hover:text-stone-900 hover:bg-stone-50 transition-colors cursor-pointer"
                  aria-label="Previous categories"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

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

          <section id="kala-products" className="py-12 sm:py-16">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-8">
                <div>
                  <h2 className="font-serif-luxury text-2xl sm:text-3xl text-stone-900 tracking-wide font-normal">
                    Featured from KALĀ
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-500 mt-0.5 font-light">
                    Handcrafted child-safe jewellery designed for every joyful memory.
                  </p>
                </div>
                <Link
                  href="/shop?collection=kala"
                  className="text-xs sm:text-sm font-semibold text-[#93693e] hover:text-[#765330] inline-flex items-center gap-1 transition-colors"
                >
                  <span>View All</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <StaggerContainer
                staggerDelay={0.06}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5"
              >
                {allCollectionProducts
                  .filter((p) => activeCategory === 'All' || p.category === activeCategory)
                  .map((product) => {
                    const favorited = isInWishlist(product.id);
                    return (
                      <StaggerItem key={product.id}>
                        <motion.div
                          whileHover={{ y: -4 }}
                          transition={{ duration: 0.25, ease: appleEase }}
                          className="group flex flex-col bg-white border border-[#ece6dc] hover:border-[#b2834b]/50 shadow-2xs hover:shadow-md transition-all rounded-xs overflow-hidden"
                        >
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

                          <div className="p-3 flex flex-col flex-1 justify-between">
                            <Link href={`/products/${product.id}`}>
                              <h3 className="text-xs font-medium text-stone-900 group-hover:text-[#93693e] transition-colors line-clamp-1">
                                {product.name}
                              </h3>
                            </Link>
                            <div className="mt-2 pt-1.5 flex items-baseline justify-between">
                              <span className="text-xs sm:text-sm font-bold text-stone-900">
                                ₹ {product.price.toLocaleString('en-IN')}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      </StaggerItem>
                    );
                  })}
              </StaggerContainer>
            </div>
          </section>
        </>
      )}

      {/* =========================================================================
          SAARA CATALOG + SIDEBAR FILTERS (Matching Mockup 2 Exactly)
      ========================================================================= */}
      {!isKala && (
        <section className="py-8 sm:py-12 bg-white">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: FILTERS SIDEBAR */}
              <div className="lg:col-span-3">
                <div className="bg-[#fcfaf7] border border-[#ece6dc] p-5 rounded-xs space-y-6">
                  
                  {/* Filter Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                    <span className="text-xs font-bold tracking-widest uppercase text-stone-900">
                      FILTERS
                    </span>
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="text-xs text-stone-500 hover:text-stone-900 underline transition-colors cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  {/* Category Filter Group */}
                  <div className="space-y-2.5">
                    <span className="text-xs font-semibold text-stone-900 block uppercase tracking-wider">
                      Category
                    </span>
                    <div className="space-y-2 text-xs text-stone-600">
                      {[
                        { label: 'Earrings (20)', val: 'Earrings' },
                        { label: 'Chains (5)', val: 'Chains' },
                        { label: 'Chain Pendants (5)', val: 'Chain Pendants' },
                        { label: 'Chain Pendant Earrings (5)', val: 'Chain Pendant Earrings' },
                        { label: 'Bracelets (5)', val: 'Bracelets' },
                        { label: 'Bangles (5)', val: 'Bangles' },
                      ].map((item) => (
                        <label key={item.val} className="flex items-center gap-2.5 cursor-pointer hover:text-stone-900">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(item.val)}
                            onChange={() => toggleCategoryFilter(item.val)}
                            className="rounded-xs border-stone-300 text-[#a37542] focus:ring-[#a37542]"
                          />
                          <span>{item.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Material Filter Group */}
                  <div className="space-y-2.5 pt-3 border-t border-stone-200">
                    <span className="text-xs font-semibold text-stone-900 block uppercase tracking-wider">
                      Material
                    </span>
                    <div className="space-y-2 text-xs text-stone-600">
                      {[
                        { label: 'Alloy (50)', val: 'Brass' },
                        { label: '92.5 Silver (0)', val: 'Silver' },
                        { label: 'Others (0)', val: 'Stainless Steel' },
                      ].map((item) => (
                        <label key={item.val} className="flex items-center gap-2.5 cursor-pointer hover:text-stone-900">
                          <input
                            type="checkbox"
                            checked={selectedMaterials.includes(item.val)}
                            onChange={() => toggleMaterialFilter(item.val)}
                            className="rounded-xs border-stone-300 text-[#a37542] focus:ring-[#a37542]"
                          />
                          <span>{item.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Stone Filter Group */}
                  <div className="space-y-2.5 pt-3 border-t border-stone-200">
                    <span className="text-xs font-semibold text-stone-900 block uppercase tracking-wider">
                      Stone
                    </span>
                    <div className="space-y-2 text-xs text-stone-600">
                      {[
                        { label: 'Cubic Zirconia (30)', val: 'Cubic Zirconia' },
                        { label: 'Synthetic Stone (15)', val: 'Synthetic' },
                        { label: 'Pearls (5)', val: 'Pearl' },
                      ].map((item) => (
                        <label key={item.val} className="flex items-center gap-2.5 cursor-pointer hover:text-stone-900">
                          <input
                            type="checkbox"
                            checked={selectedStones.includes(item.val)}
                            onChange={() => toggleStoneFilter(item.val)}
                            className="rounded-xs border-stone-300 text-[#a37542] focus:ring-[#a37542]"
                          />
                          <span>{item.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div className="space-y-2.5 pt-3 border-t border-stone-200">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-stone-900 uppercase tracking-wider">Price Range</span>
                      <span className="font-medium text-stone-700">₹0 – ₹{maxPrice.toLocaleString('en-IN')}</span>
                    </div>
                    <input
                      type="range"
                      min={1000}
                      max={5000}
                      step={100}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-[#a37542] cursor-pointer"
                    />
                  </div>

                  {/* Availability */}
                  <div className="space-y-2.5 pt-3 border-t border-stone-200">
                    <span className="text-xs font-semibold text-stone-900 block uppercase tracking-wider">
                      Availability
                    </span>
                    <label className="flex items-center gap-2.5 text-xs text-stone-600 cursor-pointer hover:text-stone-900">
                      <input
                        type="checkbox"
                        checked={inStockOnly}
                        onChange={(e) => setInStockOnly(e.target.checked)}
                        className="rounded-xs border-stone-300 text-[#a37542] focus:ring-[#a37542]"
                      />
                      <span>In Stock (50)</span>
                    </label>
                  </div>

                </div>
              </div>

              {/* Right Column: PRODUCT CATALOG GRID */}
              <div className="lg:col-span-9">
                
                {/* Catalog Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-stone-200 mb-6">
                  <div>
                    <h2 className="font-serif-luxury text-xl sm:text-2xl text-stone-900 tracking-wide font-normal">
                      {collection.name} COLLECTION
                    </h2>
                    <span className="text-xs text-stone-500 font-light">
                      50 designs available
                    </span>
                  </div>

                  {/* Sort Controls */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 text-xs text-stone-700">
                      <span className="font-light">Sort by:</span>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-transparent border border-stone-300 rounded-xs px-2.5 py-1.5 text-xs font-medium focus:outline-none focus:border-stone-900 cursor-pointer"
                      >
                        <option value="featured">Featured</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="newest">Newest</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Product Grid: 6 columns / responsive 2, 3, 6 */}
                {sortedProducts.length === 0 ? (
                  <div className="text-center py-16 bg-[#faf8f5] border border-stone-200 rounded-xs">
                    <p className="text-stone-500 text-sm">No products found matching your active filters.</p>
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="mt-3 text-xs font-semibold text-[#a37542] underline cursor-pointer"
                    >
                      Reset all filters
                    </button>
                  </div>
                ) : (
                  <StaggerContainer
                    staggerDelay={0.05}
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4"
                  >
                    {sortedProducts.map((product) => {
                      const favorited = isInWishlist(product.id);
                      const isAdded = addedProductId === product.id;

                      return (
                        <StaggerItem key={product.id}>
                          <motion.div
                            whileHover={{ y: -3 }}
                            transition={{ duration: 0.2, ease: appleEase }}
                            className="group flex flex-col bg-white border border-[#ece6dc] hover:border-[#b2834b]/60 shadow-2xs hover:shadow-sm transition-all rounded-xs overflow-hidden"
                          >
                            {/* Product Stage with Wishlist Heart */}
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
                              
                              <button
                                type="button"
                                onClick={() => toggleWishlist(product)}
                                className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 hover:bg-white text-stone-600 hover:text-red-500 backdrop-blur-xs transition-colors cursor-pointer shadow-xs"
                                aria-label="Save to wishlist"
                              >
                                <Heart
                                  className={`h-3 w-3 transition-colors ${
                                    favorited ? 'fill-red-500 text-red-500' : 'text-stone-600'
                                  }`}
                                />
                              </button>
                            </div>

                            {/* Details */}
                            <div className="p-2.5 flex flex-col flex-1 justify-between">
                              <div>
                                <Link href={`/products/${product.id}`}>
                                  <h3 className="text-xs font-medium text-stone-900 group-hover:text-[#a37542] transition-colors line-clamp-1">
                                    {product.name}
                                  </h3>
                                </Link>
                                <span className="text-[10px] text-stone-400 font-mono block">
                                  {product.designNo}
                                </span>
                              </div>

                              <div className="mt-2 pt-1 border-t border-stone-100">
                                <span className="text-xs sm:text-sm font-bold text-stone-900 block mb-2">
                                  ₹{product.price.toLocaleString('en-IN')}
                                </span>

                                {/* Full Width ADD TO BAG Button matching Mockup */}
                                <button
                                  type="button"
                                  onClick={() => handleQuickAdd(product)}
                                  className="w-full bg-[#a37542] hover:bg-[#8e6335] text-white text-[10px] font-semibold tracking-wider uppercase py-1.5 px-2 rounded-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                                >
                                  {isAdded ? (
                                    <>
                                      <Check className="h-3 w-3" />
                                      <span>ADDED</span>
                                    </>
                                  ) : (
                                    <>
                                      <ShoppingBag className="h-3 w-3" />
                                      <span>ADD TO BAG</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        </StaggerItem>
                      );
                    })}
                  </StaggerContainer>
                )}

                {/* Bottom Pagination matching Mockup (< 1 2 3 4 5 ... 9 >) */}
                <div className="flex items-center justify-center gap-2 pt-12 pb-4">
                  <button
                    type="button"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    className="w-8 h-8 rounded-xs border border-stone-200 flex items-center justify-center text-stone-600 hover:border-stone-400 text-xs cursor-pointer"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  {[1, 2, 3, 4, 5].map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-8 h-8 rounded-xs text-xs font-medium transition-colors cursor-pointer ${
                        currentPage === pageNum
                          ? 'bg-[#a37542] text-white'
                          : 'border border-stone-200 text-stone-700 hover:border-stone-400'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}

                  <span className="text-xs text-stone-400 px-1">...</span>

                  <button
                    type="button"
                    onClick={() => setCurrentPage(9)}
                    className={`w-8 h-8 rounded-xs text-xs font-medium transition-colors cursor-pointer ${
                      currentPage === 9
                        ? 'bg-[#a37542] text-white'
                        : 'border border-stone-200 text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    9
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentPage(Math.min(9, currentPage + 1))}
                    className="w-8 h-8 rounded-xs border border-stone-200 flex items-center justify-center text-stone-600 hover:border-stone-400 text-xs cursor-pointer"
                    aria-label="Next page"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

              </div>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          BOTTOM LIFESTYLE BANNER FOR KALĀ
      ========================================================================= */}
      {isKala && (
        <section className="bg-[#faf7f2] border-t border-[#ece6dc] py-12 sm:py-16">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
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
      )}

    </div>
  );
}
