'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams, notFound } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  ChevronRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Search,
  Play,
  Feather,
  Smile,
  Gift,
  Headphones,
  Diamond,
  Sparkles,
  Maximize2,
  Plus,
  Minus,
  ArrowRight,
} from 'lucide-react';
import { PRODUCTS_DATABASE } from '@/data/products';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { appleEase } from '@/components/ui/motion';

// Detail shots below main stage for KALĀ
const KALA_DETAIL_SHOTS = [
  {
    id: 'on-model',
    label: 'On Model',
    image: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'charm-detail',
    label: 'Charm Detail',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'adjustable-clasp',
    label: 'Adjustable Clasp',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'side-view',
    label: 'Side View',
    image: 'https://images.unsplash.com/photo-1611591475870-ff6ff514ffc1?auto=format&fit=crop&w=600&q=80',
  },
];

// 5 Detail shots below main stage for SAARA (Matching Mockup 1)
const SAARA_DETAIL_SHOTS = [
  {
    id: 'front-view',
    label: 'Front View',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'side-view',
    label: 'Side View',
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'back-closure-view',
    label: 'Back / Closure View',
    image: 'https://images.unsplash.com/photo-1611591475870-ff6ff514ffc1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'on-model',
    label: 'On Model',
    image: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'packaging',
    label: 'Packaging',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80',
  },
];

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const product = PRODUCTS_DATABASE.find((p) => p.id === id);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [currentProductId, setCurrentProductId] = React.useState<string>(id);
  const [selectedImageOverride, setSelectedImageOverride] = React.useState<string | null>(null);
  const [selectedThumbIndex, setSelectedThumbIndex] = React.useState<number>(0);
  const [quantity, setQuantity] = React.useState(1);
  const [addedSuccess, setAddedSuccess] = React.useState(false);
  const [isZoomed, setIsZoomed] = React.useState(false);
  const [selectedFinish, setSelectedFinish] = React.useState<'gold' | 'silver'>('gold');

  // Accordion states for SAARA
  const [expandedAccordion, setExpandedAccordion] = React.useState<string | null>('details');

  if (currentProductId !== id) {
    setCurrentProductId(id);
    setSelectedImageOverride(null);
    setSelectedThumbIndex(0);
  }

  if (!product) {
    return notFound();
  }

  const selectedImage = selectedImageOverride || product.images[0] || 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80';
  const isFavorited = isInWishlist(product.id);
  const isKala = product.collection.toLowerCase() === 'kalā' || product.collection.toLowerCase() === 'kala';
  const isSaara = product.collection.toLowerCase() === 'saara';

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2500);
  };

  const toggleAccordion = (accordionId: string) => {
    setExpandedAccordion((prev) => (prev === accordionId ? null : accordionId));
  };

  // Gallery Thumbnails (6 for SAARA, 4 for KALĀ)
  const galleryImages = [
    ...(product.images || []),
    'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1611591475870-ff6ff514ffc1?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
  ].slice(0, isSaara ? 6 : 4);

  // Recommendations: Other products from this collection
  const relatedProducts = PRODUCTS_DATABASE.filter(
    (p) => p.collection.toLowerCase() === product.collection.toLowerCase() && p.id !== product.id
  ).slice(0, 6);

  return (
    <div className="min-h-screen bg-white">
      {/* =========================================================================
          TOP BREADCRUMB
      ========================================================================= */}
      <div className="bg-[#faf8f5] border-b border-[#ece6dc] py-3.5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-stone-500 font-light truncate">
            <Link href="/" className="hover:text-stone-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 text-stone-400" />
            <Link href="/collections" className="hover:text-stone-900 transition-colors">
              Collections
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 text-stone-400" />
            <Link
              href={`/collections/${product.collection.toLowerCase()}`}
              className="hover:text-stone-900 transition-colors font-medium text-stone-700"
            >
              {product.collection}
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 text-stone-400" />
            <span className="text-stone-900 font-medium truncate">
              {product.name} {isKala && '(Kids)'}
            </span>
          </nav>
        </div>
      </div>

      {/* =========================================================================
          MAIN PRODUCT SECTION
      ========================================================================= */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {isSaara ? (
          /* =======================================================================
             SAARA EXACT PRODUCT SHOWCASE (Matching Mockup 1: Gallery + Info + Specs)
          ======================================================================= */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Column 1 (Left): Gallery & 5 Detail Shots */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="flex flex-col-reverse sm:flex-row gap-3">
                
                {/* Vertical Left Thumbnail Strip (6 Thumbnails) */}
                <div className="flex sm:flex-col gap-2 shrink-0 overflow-x-auto sm:overflow-visible">
                  {galleryImages.map((img, idx) => {
                    const isCurrent = selectedThumbIndex === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedImageOverride(img);
                          setSelectedThumbIndex(idx);
                        }}
                        className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-xs overflow-hidden border transition-all cursor-pointer ${
                          isCurrent
                            ? 'border-[#a37542] ring-2 ring-[#a37542]/40 shadow-xs'
                            : 'border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`${product.name} thumbnail ${idx + 1}`}
                          fill
                          className="object-cover object-center"
                          sizes="64px"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Central Main Stage Image with Heart & Expand Icons */}
                <div className="relative aspect-square flex-1 w-full overflow-hidden bg-[#faf8f5] border border-[#ece6dc] rounded-xs group">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedImage}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: appleEase }}
                      className="relative w-full h-full cursor-zoom-in"
                      onClick={() => setIsZoomed(!isZoomed)}
                    >
                      <Image
                        src={selectedImage}
                        alt={product.name}
                        fill
                        priority
                        className={`object-cover object-center transition-transform duration-500 ${
                          isZoomed ? 'scale-125' : 'group-hover:scale-105'
                        }`}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Wishlist Heart on Top Right of Main Stage */}
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-stone-900/60 hover:bg-stone-900 text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                    aria-label="Save to wishlist"
                  >
                    <Heart className={`h-4 w-4 ${isFavorited ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                  </button>

                  {/* Expand / Zoom Icon in Bottom Right */}
                  <button
                    type="button"
                    onClick={() => setIsZoomed(!isZoomed)}
                    className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-stone-800 shadow-sm border border-stone-200 flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                    aria-label="Expand image"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Row of 5 Detail Shots below Main Stage matching Mockup */}
              <div className="grid grid-cols-5 gap-2 pt-1">
                {SAARA_DETAIL_SHOTS.map((shot, idx) => (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => {
                      setSelectedImageOverride(shot.image);
                      setSelectedThumbIndex(-1 - idx);
                    }}
                    className="group flex flex-col text-left cursor-pointer focus:outline-none"
                  >
                    <div className="relative aspect-4/3 w-full rounded-xs overflow-hidden border border-[#ece6dc] group-hover:border-[#a37542] transition-colors bg-[#faf8f5]">
                      <Image
                        src={shot.image}
                        alt={shot.label}
                        fill
                        className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        sizes="100px"
                      />
                    </div>
                    <span className="text-[10px] text-stone-600 font-medium mt-1 text-center truncate group-hover:text-stone-900">
                      {shot.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Column 2 (Middle): Title, Price, Badges, Finish, CTA */}
            <div className="lg:col-span-3 flex flex-col justify-between">
              <div>
                {/* Kicker */}
                <span className="font-serif tracking-[0.2em] text-xs font-semibold text-[#a37542] uppercase block mb-1">
                  SAARA | EVERYDAY ESSENCE
                </span>

                {/* Title */}
                <h1 className="font-serif-luxury text-2xl sm:text-3xl text-stone-900 font-normal tracking-wide mb-1">
                  {product.name}
                </h1>

                {/* Design No & SKU */}
                <p className="text-xs text-stone-500 font-mono mb-3">
                  Design No. {product.designNo} | SKU: {product.sku}
                </p>

                {/* Price Block */}
                <div className="mb-4">
                  <span className="text-2xl sm:text-3xl font-bold text-stone-900 block">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] text-stone-400 font-light block">
                    Inclusive of all taxes
                  </span>
                </div>

                {/* Description */}
                <p className="text-stone-600 text-xs sm:text-sm font-light leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* 4 Feature Badges (Circles with text below) */}
                <div className="grid grid-cols-4 gap-2 py-3 px-2 bg-[#fdfbf9] border border-[#f0e7dd] rounded-xs mb-6 text-center">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full border border-stone-200 bg-white flex items-center justify-center text-[#a37542] mb-1 shadow-2xs">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-[9px] text-stone-700 font-medium leading-tight">
                      Elegant Design
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full border border-stone-200 bg-white flex items-center justify-center text-[#a37542] mb-1 shadow-2xs">
                      <Feather className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-[9px] text-stone-700 font-medium leading-tight">
                      Lightweight & Comfortable
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full border border-stone-200 bg-white flex items-center justify-center text-[#a37542] mb-1 shadow-2xs">
                      <ShieldCheck className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-[9px] text-stone-700 font-medium leading-tight">
                      Anti-Tarnish Finish
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full border border-stone-200 bg-white flex items-center justify-center text-[#a37542] mb-1 shadow-2xs">
                      <Diamond className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-[9px] text-stone-700 font-medium leading-tight">
                      Everyday Perfect
                    </span>
                  </div>
                </div>

                {/* Color / Finish Swatches matching Mockup */}
                <div className="mb-6">
                  <span className="text-xs font-semibold text-stone-800 block mb-2">
                    Color / Finish
                  </span>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedFinish('gold')}
                      className={`relative w-12 h-12 rounded-xs border p-0.5 transition-all cursor-pointer ${
                        selectedFinish === 'gold'
                          ? 'border-[#a37542] ring-1 ring-[#a37542]'
                          : 'border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <Image
                        src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=120&q=80"
                        alt="Gold Plated"
                        fill
                        className="object-cover rounded-2xs"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedFinish('silver')}
                      className={`relative w-12 h-12 rounded-xs border p-0.5 transition-all cursor-pointer ${
                        selectedFinish === 'silver'
                          ? 'border-[#a37542] ring-1 ring-[#a37542]'
                          : 'border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <Image
                        src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=120&q=80"
                        alt="Silver Plated"
                        fill
                        className="object-cover rounded-2xs"
                      />
                    </button>
                  </div>
                </div>

                {/* Quantity + ADD TO BAG Row */}
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="flex items-center border border-stone-300 rounded-xs bg-white h-11 px-2.5">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="text-stone-500 hover:text-stone-900 px-1.5 text-base cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="w-6 text-center text-xs font-semibold text-stone-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="text-stone-500 hover:text-stone-900 px-1.5 text-base cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex-1 h-11 bg-[#a37542] hover:bg-[#8e6335] text-white text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 rounded-xs shadow-sm transition-all cursor-pointer"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>{addedSuccess ? 'ADDED TO BAG ✓' : 'ADD TO BAG'}</span>
                  </button>
                </div>

                {/* ADD TO WISHLIST button */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className={`w-full h-10 border rounded-xs flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
                    isFavorited
                      ? 'border-red-400 text-red-500 bg-red-50/50'
                      : 'border-stone-300 text-stone-700 hover:border-stone-900 hover:text-stone-900 bg-white'
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${isFavorited ? 'fill-red-500' : ''}`} />
                  <span>ADD TO WISHLIST</span>
                </button>
              </div>
            </div>

            {/* Column 3 (Right): Specifications Table + Accordions + Share */}
            <div className="lg:col-span-3 space-y-4">
              
              {/* Technical Specifications Table matching Mockup */}
              <div className="border border-[#ece6dc] rounded-xs p-3.5 bg-white text-[11px] space-y-1.5">
                <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                  <span className="col-span-5 text-stone-500 font-light">Design No.</span>
                  <span className="col-span-7 text-stone-900 font-medium text-right">{product.designNo}</span>
                </div>
                <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                  <span className="col-span-5 text-stone-500 font-light">SKU</span>
                  <span className="col-span-7 text-stone-900 font-mono text-[10px] text-right">{product.sku}</span>
                </div>
                <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                  <span className="col-span-5 text-stone-500 font-light">Category</span>
                  <span className="col-span-7 text-stone-900 font-medium text-right">{product.category}</span>
                </div>
                <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                  <span className="col-span-5 text-stone-500 font-light">Collection</span>
                  <span className="col-span-7 text-stone-900 font-medium text-right">{product.collection}</span>
                </div>
                <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                  <span className="col-span-5 text-stone-500 font-light">Material</span>
                  <span className="col-span-7 text-stone-900 font-medium text-right">{product.material}</span>
                </div>
                <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                  <span className="col-span-5 text-stone-500 font-light">Finish</span>
                  <span className="col-span-7 text-stone-900 font-medium text-right">{product.finish}</span>
                </div>
                <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                  <span className="col-span-5 text-stone-500 font-light">Stone</span>
                  <span className="col-span-7 text-stone-900 font-medium text-right">{product.stone}</span>
                </div>
                <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                  <span className="col-span-5 text-stone-500 font-light">Closure</span>
                  <span className="col-span-7 text-stone-900 font-medium text-right">{product.closure || 'Push Back'}</span>
                </div>
                <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                  <span className="col-span-5 text-stone-500 font-light">Dimensions</span>
                  <span className="col-span-7 text-stone-900 font-medium text-right">{product.dimensions}</span>
                </div>
                <div className="grid grid-cols-12 py-1">
                  <span className="col-span-5 text-stone-500 font-light">Weight</span>
                  <span className="col-span-7 text-stone-900 font-medium text-right">{product.weight || 'Approx. 6 g (Pair)'}</span>
                </div>
              </div>

              {/* 4 Collapsible Accordions matching Mockup */}
              <div className="border border-[#ece6dc] rounded-xs divide-y divide-[#ece6dc] bg-white text-xs">
                {/* Accordion 1: Product Details */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleAccordion('details')}
                    className="w-full py-3 px-3.5 flex items-center justify-between text-left font-medium text-stone-800 hover:text-stone-900 cursor-pointer"
                  >
                    <span>Product Details</span>
                    {expandedAccordion === 'details' ? <Minus className="h-3.5 w-3.5 text-stone-400" /> : <Plus className="h-3.5 w-3.5 text-stone-400" />}
                  </button>
                  {expandedAccordion === 'details' && (
                    <div className="px-3.5 pb-3 text-stone-600 font-light text-[11px] leading-relaxed">
                      Handcrafted with precision casting, each piece features micro-pavé stone setting and our signature anti-tarnish protective coating.
                    </div>
                  )}
                </div>

                {/* Accordion 2: Shipping & Delivery */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleAccordion('shipping')}
                    className="w-full py-3 px-3.5 flex items-center justify-between text-left font-medium text-stone-800 hover:text-stone-900 cursor-pointer"
                  >
                    <span>Shipping & Delivery</span>
                    {expandedAccordion === 'shipping' ? <Minus className="h-3.5 w-3.5 text-stone-400" /> : <Plus className="h-3.5 w-3.5 text-stone-400" />}
                  </button>
                  {expandedAccordion === 'shipping' && (
                    <div className="px-3.5 pb-3 text-stone-600 font-light text-[11px] leading-relaxed">
                      Complimentary tracked delivery across India on all orders over ₹999. Dispatched safely within 24–48 hours.
                    </div>
                  )}
                </div>

                {/* Accordion 3: Care Instructions */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleAccordion('care')}
                    className="w-full py-3 px-3.5 flex items-center justify-between text-left font-medium text-stone-800 hover:text-stone-900 cursor-pointer"
                  >
                    <span>Care Instructions</span>
                    {expandedAccordion === 'care' ? <Minus className="h-3.5 w-3.5 text-stone-400" /> : <Plus className="h-3.5 w-3.5 text-stone-400" />}
                  </button>
                  {expandedAccordion === 'care' && (
                    <div className="px-3.5 pb-3 text-stone-600 font-light text-[11px] leading-relaxed">
                      Store in the provided airtight TATVAE keepsake box. Wipe gently with a soft microfibre cloth. Avoid direct perfumes.
                    </div>
                  )}
                </div>

                {/* Accordion 4: Returns & Exchanges */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleAccordion('returns')}
                    className="w-full py-3 px-3.5 flex items-center justify-between text-left font-medium text-stone-800 hover:text-stone-900 cursor-pointer"
                  >
                    <span>Returns & Exchanges</span>
                    {expandedAccordion === 'returns' ? <Minus className="h-3.5 w-3.5 text-stone-400" /> : <Plus className="h-3.5 w-3.5 text-stone-400" />}
                  </button>
                  {expandedAccordion === 'returns' && (
                    <div className="px-3.5 pb-3 text-stone-600 font-light text-[11px] leading-relaxed">
                      Enjoy 7-day hassle-free doorstep returns and exchanges. Items must be in original condition with intact packaging.
                    </div>
                  )}
                </div>
              </div>

              {/* Share Row matching Mockup */}
              <div className="flex items-center gap-3 pt-2 text-xs text-stone-500">
                <span className="font-light">Share:</span>
                <div className="flex items-center gap-2 text-stone-700">
                  <a href={`https://wa.me/?text=${encodeURIComponent(product.name)}`} target="_blank" rel="noreferrer" className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center hover:bg-stone-200" title="WhatsApp">
                    💬
                  </a>
                  <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center hover:bg-stone-200" title="Pinterest">
                    📌
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center hover:bg-stone-200" title="Facebook">
                    f
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== 'undefined') navigator.clipboard.writeText(window.location.href);
                    }}
                    className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center hover:bg-stone-200 cursor-pointer"
                    title="Copy Link"
                  >
                    🔗
                  </button>
                </div>
              </div>

            </div>

          </div>
        ) : (
          /* =======================================================================
             KALĀ & GENERAL PRODUCT SHOWCASE (Matching KALĀ Mockup)
          ======================================================================= */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left Column: Gallery + 4 Detail Shots */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex flex-col-reverse sm:flex-row gap-3">
                
                {/* Thumbnails */}
                <div className="flex sm:flex-col gap-2.5 shrink-0 overflow-x-auto sm:overflow-visible">
                  {galleryImages.map((img, idx) => {
                    const isVideo = idx === 3;
                    const isCurrent = selectedThumbIndex === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedImageOverride(img);
                          setSelectedThumbIndex(idx);
                        }}
                        className={`relative w-16 h-16 sm:w-18 sm:h-18 rounded-xs overflow-hidden border transition-all cursor-pointer ${
                          isCurrent
                            ? 'border-[#93693e] ring-2 ring-[#93693e]/40 shadow-xs'
                            : 'border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`${product.name} thumbnail ${idx + 1}`}
                          fill
                          className="object-cover object-center"
                          sizes="72px"
                        />
                        {isVideo && (
                          <div className="absolute inset-0 bg-stone-900/35 flex items-center justify-center">
                            <div className="w-6 h-6 rounded-full bg-white/90 flex items-center justify-center shadow-xs">
                              <Play className="h-3 w-3 fill-stone-900 text-stone-900 ml-0.5" />
                            </div>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Main Stage Image */}
                <div className="relative aspect-square flex-1 w-full overflow-hidden bg-[#faf8f5] border border-[#ece6dc] rounded-xs group">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedImage}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: appleEase }}
                      className="relative w-full h-full cursor-zoom-in"
                      onClick={() => setIsZoomed(!isZoomed)}
                    >
                      <Image
                        src={selectedImage}
                        alt={product.name}
                        fill
                        priority
                        className={`object-cover object-center transition-transform duration-500 ${
                          isZoomed ? 'scale-125' : 'group-hover:scale-105'
                        }`}
                        sizes="(max-width: 1024px) 100vw, 55vw"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={() => setIsZoomed(!isZoomed)}
                    className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-stone-700 shadow-sm border border-stone-200 flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                    aria-label="Zoom image"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Bottom 4 Detail Shots */}
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3 pt-2">
                {KALA_DETAIL_SHOTS.map((shot, idx) => (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => {
                      setSelectedImageOverride(shot.image);
                      setSelectedThumbIndex(-1 - idx);
                    }}
                    className="group flex flex-col text-left cursor-pointer focus:outline-none"
                  >
                    <div className="relative aspect-4/3 w-full rounded-xs overflow-hidden border border-[#ece6dc] group-hover:border-[#93693e] transition-colors bg-[#faf8f5]">
                      <Image
                        src={shot.image}
                        alt={shot.label}
                        fill
                        className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 1024px) 25vw, 15vw"
                      />
                    </div>
                    <span className="text-[11px] sm:text-xs text-stone-600 font-medium mt-1 text-center truncate group-hover:text-stone-900">
                      {shot.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Info & Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-serif tracking-[0.25em] text-xs font-semibold text-[#8b263e] uppercase">
                    {product.collection}
                  </span>
                  {product.isBestSeller && (
                    <span className="bg-[#f4ebe1] text-[#93693e] text-[11px] font-semibold tracking-wider px-3 py-0.5 rounded-full">
                      Best Seller
                    </span>
                  )}
                </div>

                <h1 className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl text-stone-900 font-normal tracking-wide mt-1 mb-2">
                  {product.name}
                </h1>

                <div className="mb-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-bold text-stone-900">
                      ₹ {product.price.toLocaleString('en-IN')}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-stone-400 line-through">
                        ₹ {product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-stone-400 font-light block mt-0.5">
                    (Inclusive of all taxes)
                  </span>
                </div>

                <p className="text-stone-800 text-sm font-medium mb-2 font-serif italic">
                  {product.tagline}
                </p>

                <p className="text-stone-600 text-xs sm:text-sm font-light leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* 4 Feature Badges */}
                <div className="grid grid-cols-4 gap-2 py-3 px-2 bg-[#fdfbf9] border border-[#f0e7dd] rounded-xs mb-6 text-center">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#fcedf0] text-[#d66b7a] flex items-center justify-center mb-1">
                      <Feather className="h-4 w-4" />
                    </div>
                    <span className="text-[10px] text-stone-700 font-medium leading-tight">
                      Lightweight & Comfortable
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#fcedf0] text-[#d66b7a] flex items-center justify-center mb-1">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <span className="text-[10px] text-stone-700 font-medium leading-tight">
                      Safe for Kids
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#fcedf0] text-[#d66b7a] flex items-center justify-center mb-1">
                      <Smile className="h-4 w-4" />
                    </div>
                    <span className="text-[10px] text-stone-700 font-medium leading-tight">
                      Skin Friendly Materials
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#fcedf0] text-[#d66b7a] flex items-center justify-center mb-1">
                      <Gift className="h-4 w-4" />
                    </div>
                    <span className="text-[10px] text-stone-700 font-medium leading-tight">
                      Perfect for Gifting
                    </span>
                  </div>
                </div>

                {/* Specs Table */}
                <div className="border border-[#ece6dc] rounded-xs p-4 mb-6 bg-white text-xs space-y-2">
                  <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                    <span className="col-span-5 text-stone-500 font-light">Design No.</span>
                    <span className="col-span-7 text-stone-900 font-medium text-right">{product.designNo}</span>
                  </div>
                  <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                    <span className="col-span-5 text-stone-500 font-light">SKU</span>
                    <span className="col-span-7 text-stone-900 font-mono text-[11px] text-right">{product.sku}</span>
                  </div>
                  <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                    <span className="col-span-5 text-stone-500 font-light">Collection</span>
                    <span className="col-span-7 text-stone-900 font-medium text-right">{product.collection}</span>
                  </div>
                  <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                    <span className="col-span-5 text-stone-500 font-light">Category</span>
                    <span className="col-span-7 text-stone-900 font-medium text-right">{product.category}</span>
                  </div>
                  <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                    <span className="col-span-5 text-stone-500 font-light">Material</span>
                    <span className="col-span-7 text-stone-900 font-medium text-right">{product.material}</span>
                  </div>
                  <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                    <span className="col-span-5 text-stone-500 font-light">Finish</span>
                    <span className="col-span-7 text-stone-900 font-medium text-right">{product.finish}</span>
                  </div>
                  <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                    <span className="col-span-5 text-stone-500 font-light">Stone</span>
                    <span className="col-span-7 text-stone-900 font-medium text-right">{product.stone}</span>
                  </div>
                  {product.charm && (
                    <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                      <span className="col-span-5 text-stone-500 font-light">Charm</span>
                      <span className="col-span-7 text-stone-900 font-medium text-right">{product.charm}</span>
                    </div>
                  )}
                  <div className="grid grid-cols-12 py-1 border-b border-stone-100">
                    <span className="col-span-5 text-stone-500 font-light">Length</span>
                    <span className="col-span-7 text-stone-900 font-medium text-right">{product.dimensions}</span>
                  </div>
                  <div className="grid grid-cols-12 py-1">
                    <span className="col-span-5 text-stone-500 font-light">Closure</span>
                    <span className="col-span-7 text-stone-900 font-medium text-right">{product.closure || 'Lobster Clasp with Extension'}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
                  <div className="flex items-center border border-stone-300 rounded-xs bg-white h-12 px-3">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="text-stone-500 hover:text-stone-900 px-2 text-base font-medium cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-sm font-semibold text-stone-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="text-stone-500 hover:text-stone-900 px-2 text-base font-medium cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex-1 w-full sm:w-auto h-12 bg-[#a37542] hover:bg-[#8e6335] text-white text-xs sm:text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2 rounded-xs shadow-sm transition-all cursor-pointer"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>{addedSuccess ? 'ADDED TO BAG ✓' : 'ADD TO BAG'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    className={`h-12 px-5 border rounded-xs flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
                      isFavorited
                        ? 'border-red-400 text-red-500 bg-red-50/50'
                        : 'border-stone-300 text-stone-700 hover:border-stone-900 hover:text-stone-900 bg-white'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${isFavorited ? 'fill-red-500' : ''}`} />
                    <span className="hidden sm:inline">ADD TO WISHLIST</span>
                  </button>
                </div>

                {/* Guarantees */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-stone-200 text-stone-600">
                  <div className="flex items-center gap-2 text-[11px] font-light">
                    <Truck className="h-4 w-4 text-[#93693e] shrink-0" />
                    <span>Free Shipping on orders above ₹999</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-light">
                    <RotateCcw className="h-4 w-4 text-[#93693e] shrink-0" />
                    <span>7 Days Easy Returns</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-light">
                    <ShieldCheck className="h-4 w-4 text-[#93693e] shrink-0" />
                    <span>Secure Payments</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-light">
                    <Headphones className="h-4 w-4 text-[#93693e] shrink-0" />
                    <span>Dedicated Customer Support</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>

      {/* =========================================================================
          BOTTOM SECTION FOR SAARA: "YOU MAY ALSO LIKE" + 4 GUARANTEES + STORY BANNER
      ========================================================================= */}
      {isSaara ? (
        <section className="bg-[#fbf9f6] border-t border-[#ece6dc] py-12 sm:py-16">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: YOU MAY ALSO LIKE (6 Cards) */}
              <div className="lg:col-span-8">
                <div className="flex items-center justify-between pb-3 border-b border-stone-200 mb-6">
                  <h2 className="font-serif-luxury text-xl sm:text-2xl text-stone-900 tracking-wide font-normal">
                    YOU MAY ALSO LIKE
                  </h2>
                  <Link
                    href="/collections/saara"
                    className="text-xs font-semibold text-[#a37542] hover:text-[#8e6335] tracking-wider uppercase inline-flex items-center gap-1"
                  >
                    <span>EXPLORE MORE FROM SAARA</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                  {relatedProducts.map((rel) => {
                    const favorited = isInWishlist(rel.id);
                    return (
                      <div
                        key={rel.id}
                        className="group flex flex-col bg-white border border-[#ece6dc] hover:border-[#a37542] rounded-xs overflow-hidden transition-all shadow-2xs hover:shadow-xs"
                      >
                        <div className="relative aspect-square w-full overflow-hidden bg-[#faf8f5]">
                          <Link href={`/products/${rel.id}`} className="block w-full h-full">
                            <Image
                              src={rel.images[0]}
                              alt={rel.name}
                              fill
                              className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                              sizes="150px"
                            />
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(rel)}
                            className="absolute top-1.5 right-1.5 p-1 rounded-full bg-white/90 text-stone-600 hover:text-red-500 transition-colors cursor-pointer"
                          >
                            <Heart className={`h-3 w-3 ${favorited ? 'fill-red-500 text-red-500' : ''}`} />
                          </button>
                        </div>
                        <div className="p-2 flex flex-col flex-1 justify-between">
                          <div>
                            <Link href={`/products/${rel.id}`}>
                              <h3 className="text-[11px] font-medium text-stone-900 group-hover:text-[#a37542] transition-colors truncate">
                                {rel.name}
                              </h3>
                            </Link>
                            <span className="text-[9px] text-stone-400 font-mono block">
                              {rel.designNo}
                            </span>
                          </div>
                          <span className="text-xs font-bold text-stone-900 mt-1.5 block">
                            ₹{rel.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: 4 Value Guarantees Box (2x2) + Story Promo Banner */}
              <div className="lg:col-span-4 space-y-4">
                
                {/* 4 Guarantees Box (2x2) matching Mockup */}
                <div className="grid grid-cols-2 gap-2.5 p-4 bg-white border border-[#ece6dc] rounded-xs shadow-2xs">
                  <div className="flex flex-col items-center text-center p-2">
                    <Gift className="h-5 w-5 text-[#a37542] mb-1.5" />
                    <span className="text-xs font-semibold text-stone-900">Premium Packaging</span>
                    <span className="text-[10px] text-stone-500 font-light mt-0.5">A TATVAE experience</span>
                  </div>

                  <div className="flex flex-col items-center text-center p-2">
                    <Truck className="h-5 w-5 text-[#a37542] mb-1.5" />
                    <span className="text-xs font-semibold text-stone-900">Easy Shipping</span>
                    <span className="text-[10px] text-stone-500 font-light mt-0.5">Across India</span>
                  </div>

                  <div className="flex flex-col items-center text-center p-2">
                    <ShieldCheck className="h-5 w-5 text-[#a37542] mb-1.5" />
                    <span className="text-xs font-semibold text-stone-900">Secure Checkout</span>
                    <span className="text-[10px] text-stone-500 font-light mt-0.5">Safe and seamless payments</span>
                  </div>

                  <div className="flex flex-col items-center text-center p-2">
                    <Headphones className="h-5 w-5 text-[#a37542] mb-1.5" />
                    <span className="text-xs font-semibold text-stone-900">Customer Support</span>
                    <span className="text-[10px] text-stone-500 font-light mt-0.5">We&apos;re here to help</span>
                  </div>
                </div>

                {/* Hero Story Promo Banner matching Mockup */}
                <div className="relative aspect-16/9 w-full rounded-xs overflow-hidden border border-[#ece6dc] group shadow-xs">
                  <Image
                    src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
                    alt="EVERY YOU HAS AN ESSENCE."
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    sizes="400px"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-stone-900/90 via-stone-900/40 to-transparent flex flex-col justify-end p-5">
                    <span className="text-[11px] font-serif tracking-[0.25em] text-[#e5caa8] uppercase block mb-1">
                      EVERY YOU HAS AN ESSENCE.
                    </span>
                    <Link
                      href="/collections/saara"
                      className="self-start inline-flex items-center gap-1.5 bg-[#a37542] hover:bg-[#8e6335] text-white text-[10px] font-semibold tracking-wider uppercase px-4 py-2 rounded-2xs transition-colors mt-2"
                    >
                      <span>EXPLORE SAARA</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>
      ) : isKala ? (
        /* KALĀ Tri-Panel Banner */
        <section className="bg-[#fbf7f2] border-t border-[#ece6dc] py-12 sm:py-16">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              <div className="relative aspect-4/3 rounded-xs overflow-hidden border border-[#ece6dc] group shadow-xs">
                <Image
                  src="https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=800&q=80"
                  alt="Made for Little Moments. Big Smiles."
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-stone-900/85 via-stone-900/30 to-transparent flex items-end p-6">
                  <p className="font-serif-luxury text-lg sm:text-xl text-white font-normal leading-snug">
                    Made for Little Moments. Big Smiles. ♡
                  </p>
                </div>
              </div>

              <div className="relative aspect-4/3 rounded-xs overflow-hidden border border-[#ece6dc] group shadow-xs">
                <Image
                  src="https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80"
                  alt="A Little Sparkle For Every You."
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-stone-900/85 via-stone-900/30 to-transparent flex items-end p-6">
                  <p className="font-serif-luxury text-lg sm:text-xl text-white font-normal leading-snug">
                    A Little Sparkle For Every You. ♡
                  </p>
                </div>
              </div>

              <div className="relative aspect-4/3 rounded-xs overflow-hidden border border-[#ece6dc] group shadow-xs">
                <Image
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80"
                  alt="For Every Little Personality."
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-stone-900/85 via-stone-900/30 to-transparent flex items-end p-6">
                  <p className="font-serif-luxury text-lg sm:text-xl text-white font-normal leading-snug">
                    For Every Little Personality. ☆
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* KALĀ Contact Bar */}
      {isKala && (
        <section className="bg-[#faf7f2] border-t border-[#ece6dc] py-4 text-xs text-stone-600">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-serif italic text-stone-700">
                Designed to express your essence.
              </span>
              <div className="flex items-center gap-6 font-light">
                <span className="hover:text-stone-900">@tatvaeofficial</span>
                <span className="text-stone-300">|</span>
                <a href="https://www.tatvae.com" target="_blank" rel="noreferrer" className="hover:text-stone-900">
                  www.tatvae.com
                </a>
                <span className="text-stone-300">|</span>
                <a href="https://wa.me/919744622404" target="_blank" rel="noreferrer" className="hover:text-[#93693e] font-medium">
                  9744622404 Customer Care (WhatsApp)
                </a>
                <span className="text-stone-300">|</span>
                <a href="tel:9778553606" className="hover:text-[#93693e]">
                  9778553606 Business Enquiries (B2B)
                </a>
              </div>
              <span className="font-serif-luxury text-stone-900 font-medium">
                The Essence, For You.
              </span>
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
