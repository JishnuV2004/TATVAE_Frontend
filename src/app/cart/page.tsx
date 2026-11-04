'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Trash2, ShoppingBag, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { FadeIn } from '@/components/ui/motion';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, totalItems, subtotal, shipping, total } = useCart();

  return (
    <div className="min-h-screen bg-[#faf8f5] py-12 sm:py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <FadeIn className="border-b border-[#ece6dc] pb-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold tracking-[0.25em] text-[#b2834b] uppercase">
              YOUR BAG
            </span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl text-stone-900 tracking-wide mt-1">
              Beautiful choices, one step closer to you.
            </h1>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-900 hover:text-[#b2834b] uppercase tracking-wider transition-colors"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </FadeIn>

        {items.length === 0 ? (
          <div className="bg-white border border-[#ece6dc] p-12 sm:p-16 text-center max-w-lg mx-auto">
            <ShoppingBag className="h-12 w-12 text-stone-300 mx-auto mb-4" />
            <h2 className="font-serif-luxury text-2xl text-stone-900 font-semibold mb-2">
              Your bag is empty
            </h2>
            <p className="text-xs text-stone-500 font-light max-w-sm mx-auto mb-6">
              Looks like you haven&apos;t added any essence to your bag yet. Explore our handcrafted jewellery collections.
            </p>
            <Link
              href="/shop"
              className="inline-block bg-stone-900 text-white text-xs font-semibold px-6 py-3 uppercase tracking-wider hover:bg-stone-800 transition-colors"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Cart Items List */}
            <div className="lg:col-span-8 bg-white border border-[#ece6dc] p-6 sm:p-8 shadow-2xs">
              <div className="flex items-center justify-between pb-4 border-b border-[#ece6dc]">
                <h2 className="text-xs font-bold tracking-widest text-stone-900 uppercase">
                  YOUR BAG ({totalItems})
                </h2>
                <span className="text-xs text-stone-400 font-light hidden sm:inline">Price / Quantity</span>
              </div>

              {/* Items List */}
              <div className="divide-y divide-[#ece6dc]">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center space-x-4">
                      {/* Product Thumbnail */}
                      <div className="relative w-20 h-20 bg-[#faf8f5] border border-stone-200 shrink-0 overflow-hidden">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover object-center"
                          sizes="80px"
                        />
                      </div>

                      {/* Info */}
                      <div>
                        <span className="text-[10px] font-bold tracking-wider text-[#b2834b] uppercase">
                          {product.collection} &bull; {product.essence}
                        </span>
                        <Link href={`/products/${product.id}`}>
                          <h3 className="text-sm font-medium text-stone-900 hover:text-[#b2834b] transition-colors mt-0.5">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="text-xs text-stone-500 font-light mt-0.5">
                          {product.material}
                        </p>
                        <span className="text-xs font-semibold text-stone-900 sm:hidden block mt-1">
                          ₹{(product.price * quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    {/* Quantity & Price Controls */}
                    <div className="flex items-center justify-between w-full sm:w-auto sm:space-x-8 pt-2 sm:pt-0">
                      <div className="flex items-center border border-stone-300">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-xs font-semibold text-stone-900">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <span className="hidden sm:inline text-sm font-semibold text-stone-900 min-w-[70px] text-right">
                        ₹{(product.price * quantity).toLocaleString('en-IN')}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="text-stone-400 hover:text-red-500 p-1.5 transition-colors cursor-pointer"
                        title="Remove item"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-4 bg-white border border-[#ece6dc] p-6 sm:p-7 shadow-2xs space-y-6">
              <h3 className="text-xs font-bold tracking-widest text-stone-900 uppercase pb-4 border-b border-[#ece6dc]">
                ORDER SUMMARY
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between text-stone-600 font-light">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-semibold text-stone-900">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-stone-600 font-light">
                  <span>Shipping</span>
                  <span className="font-semibold text-stone-900">
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                <p className="text-[11px] text-stone-400 italic">
                  {shipping === 0 ? 'Free standard delivery applied' : 'Add items worth ₹999 for free delivery'}
                </p>
                <div className="pt-3 border-t border-stone-200 flex justify-between text-sm font-bold text-stone-900">
                  <span>Total Amount</span>
                  <span className="text-base text-stone-900">₹{total.toLocaleString('en-IN')}</span>
                </div>
                <p className="text-[10px] text-stone-400">Inclusive of all taxes & insurance</p>
              </div>

              <Link href="/checkout" className="block w-full">
                <motion.div
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#b2834b] hover:bg-[#9c713e] text-white py-3.5 px-6 text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md text-center"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.div>
              </Link>

              {/* Guarantees */}
              <div className="pt-4 border-t border-stone-100 space-y-2 text-[11px] text-stone-500 font-light">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#b2834b]" />
                  <span>100% Certified Anti-Tarnish Jewellery</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-[#b2834b]" />
                  <span>Insured Express Shipping Across India</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="h-4 w-4 text-[#b2834b]" />
                  <span>7-Day Return & Exchange Window</span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
