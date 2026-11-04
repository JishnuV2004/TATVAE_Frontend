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
  Check,
  Share2,
} from 'lucide-react';
import { PRODUCTS_DATABASE } from '@/data/products';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { appleEase } from '@/components/ui/motion';

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const product = PRODUCTS_DATABASE.find((p) => p.id === id);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [selectedImageIndex, setSelectedImageIndex] = React.useState(0);
  const [quantity, setQuantity] = React.useState(1);
  const [addedSuccess, setAddedSuccess] = React.useState(false);
  const [copiedLink, setCopiedLink] = React.useState(false);

  if (!product) {
    return notFound();
  }

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2500);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const relatedProducts = PRODUCTS_DATABASE.filter(
    (p) => p.collection === product.collection && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb Header */}
      <div className="bg-[#faf8f5] border-b border-[#ece6dc] py-3.5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-stone-500 font-light truncate">
            <Link href="/" className="hover:text-stone-900 transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <Link href="/collections" className="hover:text-stone-900 transition-colors">Collections</Link>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <Link href={`/collections/${product.collection.toLowerCase()}`} className="hover:text-stone-900 transition-colors">
              {product.collection}
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <span className="text-stone-900 font-medium truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-3 shrink-0 overflow-x-auto sm:overflow-visible">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-16 h-16 sm:w-20 sm:h-20 border transition-all cursor-pointer ${
                    selectedImageIndex === idx
                      ? 'border-[#b2834b] ring-1 ring-[#b2834b]'
                      : 'border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    fill
                    className="object-cover object-center"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>

            {/* Main Stage Image */}
            <div className="relative aspect-square flex-1 w-full overflow-hidden bg-[#faf8f5] border border-[#ece6dc]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: appleEase }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={product.images[selectedImageIndex] || product.images[0]}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                  />
                </motion.div>
              </AnimatePresence>

              {product.isBestSeller && (
                <div className="absolute top-4 left-4 bg-stone-900 text-white text-[10px] font-bold tracking-widest uppercase px-2.5 py-1">
                  Best Seller
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Details & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Collection & SKU metadata matching mockup */}
              <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
                <span className="font-semibold tracking-wider text-[#b2834b] uppercase">
                  {product.collection} &bull; {product.essence}
                </span>
                <span className="font-mono text-[11px] text-stone-400">
                  Design No. {product.designNo}
                </span>
              </div>

              {/* Title & Tagline */}
              <h1 className="font-serif-luxury text-3xl sm:text-4xl text-stone-900 font-semibold tracking-wide">
                {product.name}
              </h1>
              <p className="text-xs sm:text-sm text-stone-600 font-light mt-1.5 italic">
                &ldquo;{product.tagline}&rdquo;
              </p>

              {/* Price */}
              <div className="flex items-baseline space-x-3 mt-5 pb-5 border-b border-stone-200">
                <span className="text-2xl sm:text-3xl font-bold text-stone-900">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-stone-400 line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                <span className="text-xs text-stone-500 font-light">
                  (Inclusive of all taxes)
                </span>
              </div>

              {/* Description */}
              <div className="py-5 border-b border-stone-200">
                <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Material & Specifications Table */}
              <div className="py-5 border-b border-stone-200 space-y-2.5 text-xs">
                <h4 className="font-bold tracking-wider text-stone-900 uppercase text-[11px] mb-3">
                  Product Details & Craftsmanship
                </h4>
                <div className="grid grid-cols-3 gap-2 py-1">
                  <span className="text-stone-400 font-light">Material:</span>
                  <span className="col-span-2 text-stone-800 font-medium">{product.material}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 py-1">
                  <span className="text-stone-400 font-light">Finish:</span>
                  <span className="col-span-2 text-stone-800 font-medium">{product.finish}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 py-1">
                  <span className="text-stone-400 font-light">Stone:</span>
                  <span className="col-span-2 text-stone-800 font-medium">{product.stone}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 py-1">
                  <span className="text-stone-400 font-light">Dimensions:</span>
                  <span className="col-span-2 text-stone-800 font-medium">{product.dimensions}</span>
                </div>
                {product.weight && (
                  <div className="grid grid-cols-3 gap-2 py-1">
                    <span className="text-stone-400 font-light">Weight:</span>
                    <span className="col-span-2 text-stone-800 font-medium">{product.weight}</span>
                  </div>
                )}
              </div>

              {/* Quantity Selector & Action Buttons */}
              <div className="pt-6 space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="text-xs font-semibold text-stone-700 tracking-wider uppercase">
                    Quantity:
                  </span>
                  <div className="flex items-center border border-stone-300">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors"
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-xs font-semibold text-stone-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-8 h-8 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Primary CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddToCart}
                    className="flex-1 bg-stone-900 hover:bg-stone-800 text-white py-3.5 px-6 text-xs sm:text-sm font-semibold tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    {addedSuccess ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" />
                        <span>Add to Bag</span>
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => toggleWishlist(product)}
                    className="border border-stone-300 hover:border-stone-900 py-3.5 px-6 text-xs sm:text-sm font-semibold tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Heart
                      className={`h-4 w-4 ${isFavorited ? 'fill-red-500 text-red-500' : 'text-stone-700'}`}
                    />
                    <span>{isFavorited ? 'In Wishlist' : 'Add to Wishlist'}</span>
                  </motion.button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="p-3.5 border border-stone-300 hover:border-stone-900 text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
                    title="Share link"
                    aria-label="Share product"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>

                {copiedLink && (
                  <p className="text-[11px] text-emerald-700 font-medium">Link copied to clipboard!</p>
                )}
              </div>

              {/* Value Assurances */}
              <div className="grid grid-cols-3 gap-4 pt-8 mt-6 border-t border-stone-200 text-center">
                <div className="flex flex-col items-center">
                  <ShieldCheck className="h-5 w-5 text-[#b2834b] mb-1" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-800">Anti-Tarnish</span>
                  <span className="text-[9px] text-stone-400 font-light">18K Micro-Plated</span>
                </div>
                <div className="flex flex-col items-center">
                  <Truck className="h-5 w-5 text-[#b2834b] mb-1" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-800">Free Shipping</span>
                  <span className="text-[9px] text-stone-400 font-light">On orders ₹999+</span>
                </div>
                <div className="flex flex-col items-center">
                  <RotateCcw className="h-5 w-5 text-[#b2834b] mb-1" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-800">Easy Returns</span>
                  <span className="text-[9px] text-stone-400 font-light">7 days policy</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Related Products from this Collection */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-stone-200">
            <h3 className="font-serif-luxury text-2xl sm:text-3xl text-stone-900 tracking-wide mb-8">
              More from {product.collection}
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.id}`}
                  className="group flex flex-col bg-white border border-[#ece6dc] hover:border-[#b2834b]/40 transition-all p-3 shadow-2xs hover:shadow-sm"
                >
                  <div className="relative aspect-square w-full bg-[#faf7f2] overflow-hidden mb-3">
                    <Image
                      src={rel.images[0]}
                      alt={rel.name}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      sizes="200px"
                    />
                  </div>
                  <h4 className="text-xs font-medium text-stone-900 group-hover:text-[#b2834b] transition-colors truncate">
                    {rel.name}
                  </h4>
                  <p className="text-xs font-semibold text-stone-800 mt-1">
                    ₹{rel.price.toLocaleString('en-IN')}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
