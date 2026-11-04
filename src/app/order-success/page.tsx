'use client';

import * as React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Package } from 'lucide-react';
import { FadeIn } from '@/components/ui/motion';

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId') || 'TV123456';

  return (
    <div className="min-h-screen bg-[#faf8f5] py-16 sm:py-24 flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 w-full">
        
        <FadeIn className="bg-white border border-[#ece6dc] p-8 sm:p-12 text-center shadow-md relative overflow-hidden">
          {/* Subtle Top Accent Ribbon */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#d8ad7b] via-[#b2834b] to-[#9c713e]" />

          {/* Success Check Icon */}
          <div className="w-16 h-16 rounded-full bg-[#f4ede4] text-[#b2834b] mx-auto flex items-center justify-center mb-6">
            <CheckCircle2 className="h-8 w-8 stroke-[1.5]" />
          </div>

          <span className="text-[11px] font-bold tracking-[0.25em] text-[#b2834b] uppercase">
            THE ESSENCE
          </span>

          <h1 className="font-serif-luxury text-3xl sm:text-4xl text-stone-900 tracking-wide mt-2 mb-3">
            YOUR ESSENCE IS ON ITS WAY.
          </h1>

          <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed max-w-md mx-auto mb-8">
            Your TATVAE piece has been chosen, wrapped with care in our signature packaging, and is now beginning its journey to you.
          </p>

          {/* Order Details Pill Box */}
          <div className="bg-[#faf7f2] border border-[#ece6dc] p-4 sm:p-5 rounded-none max-w-sm mx-auto mb-8 text-left space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-stone-400 font-light">Order Reference:</span>
              <span className="font-mono font-bold text-stone-900">#{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400 font-light">Status:</span>
              <span className="text-emerald-700 font-semibold">Confirmed & Processing</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400 font-light">Estimated Delivery:</span>
              <span className="font-medium text-stone-900">3-4 Business Days</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href={`/track-order?orderId=${orderId}`}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#b2834b] hover:bg-[#9c713e] text-white py-3.5 px-6 text-xs font-semibold tracking-widest uppercase inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm w-full sm:w-auto"
              >
                <Package className="h-4 w-4" />
                <span>TRACK YOUR JOURNEY</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </motion.div>
            </Link>

            <Link href="/shop">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="border border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white py-3.5 px-6 text-xs font-semibold tracking-widest uppercase inline-flex items-center justify-center gap-2 transition-all cursor-pointer w-full sm:w-auto"
              >
                <span>CONTINUE EXPLORING</span>
              </motion.div>
            </Link>
          </div>

          {/* Footnote */}
          <p className="text-[10px] text-stone-400 mt-8 font-light">
            An order confirmation email & SMS has been sent to your registered contact.
          </p>
        </FadeIn>

      </div>
    </div>
  );
}
