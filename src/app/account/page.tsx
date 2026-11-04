'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Truck,
  CheckCircle2,
  Heart,
  ShoppingBag,
  Home,
  Briefcase,
  Plus,
  ArrowRight,
  MoreVertical,
} from 'lucide-react';
import { AccountLayout } from '@/components/account/account-layout';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { PRODUCTS_DATABASE } from '@/data/products';

export default function AccountPage() {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Wishlist preview items matching mockup: Mira Floral Earrings, Nyla Ring, Tara Pendant Set, Esha Hoops
  const wishlistShowcase = [
    {
      id: 'kala-flower-studs',
      name: 'Mira Floral Earrings',
      price: 1099,
      image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80',
      product: PRODUCTS_DATABASE[9] || PRODUCTS_DATABASE[0],
    },
    {
      id: 'rupa-nyla-ring',
      name: 'Nyla Ring',
      price: 1799,
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80',
      product: PRODUCTS_DATABASE[10] || PRODUCTS_DATABASE[1],
    },
    {
      id: 'saara-elin-pendant',
      name: 'Tara Pendant Set',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80',
      product: PRODUCTS_DATABASE[1],
    },
    {
      id: 'saara-lira-earrings',
      name: 'Esha Hoops',
      price: 1199,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
      product: PRODUCTS_DATABASE[0],
    },
  ];

  return (
    <AccountLayout>
      <div className="space-y-8">
        
        {/* ============================================================ */}
        {/* SECTION 1: YOUR JOURNEYS (Active Orders Matching Mockup)   */}
        {/* ============================================================ */}
        <div className="bg-white border border-[#ece6dc] p-6 sm:p-7 shadow-2xs">
          
          {/* Header */}
          <div className="flex items-end justify-between pb-4 border-b border-[#ece6dc] mb-6">
            <div>
              <h2 className="font-serif-luxury text-xl sm:text-2xl text-stone-900 tracking-wide font-semibold">
                YOUR JOURNEYS
              </h2>
              <p className="text-xs text-stone-500 font-light mt-0.5">
                Every piece has a story. Here are yours.
              </p>
            </div>

            <Link
              href="/track-order"
              className="group inline-flex items-center gap-1 text-xs font-semibold text-stone-800 hover:text-[#b2834b] tracking-wider uppercase transition-colors"
            >
              <span>View All Orders</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="space-y-6">
            
            {/* Journey Card 1: On the Way */}
            <div className="border border-[#ece6dc] p-5 bg-[#faf8f5]/60 hover:bg-[#faf8f5] transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                
                {/* Left: Product Thumbnail & Meta */}
                <div className="flex items-start space-x-4">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-white border border-stone-200 overflow-hidden shrink-0">
                    <Image
                      src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=400&q=80"
                      alt="Lira Drop Earrings"
                      fill
                      className="object-cover object-center"
                      sizes="100px"
                    />
                  </div>

                  <div>
                    <span className="font-mono text-[11px] font-bold text-stone-900 tracking-wider">
                      TATVAE JOURNEY #TAT202609250001
                    </span>
                    <p className="text-xs text-stone-500 font-light mt-0.5">
                      25 Sep 2026 &bull; 3 Items &bull; ₹4,797
                    </p>

                    <div className="flex items-center gap-3 mt-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-semibold tracking-wider uppercase">
                        <Truck className="h-3 w-3" />
                        <span>On the Way</span>
                      </span>
                      <span className="text-[11px] text-stone-600 font-medium">
                        Expected Delivery 29 Sep &ndash; 02 Oct 2026
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3 shrink-0">
                  <Link href="/track-order?orderId=TAT202609250001">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-[#5c3d20] hover:bg-[#4a3018] text-white px-5 py-2.5 text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                    >
                      <span>TRACK JOURNEY</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </motion.div>
                  </Link>

                  <div className="flex items-center space-x-3 text-xs text-stone-500 font-light">
                    <Link href="/track-order" className="hover:text-stone-900 underline">
                      View Details
                    </Link>
                    <span>|</span>
                    <button
                      type="button"
                      onClick={() => alert('Invoice downloaded for Order #TAT202609250001')}
                      className="hover:text-stone-900 underline cursor-pointer"
                    >
                      Download Invoice
                    </button>
                  </div>
                </div>

              </div>

              {/* 5-Step Horizontal Stepper Timeline matching mockup */}
              <div className="mt-6 pt-5 border-t border-[#ece6dc]">
                <div className="relative flex items-center justify-between max-w-xl mx-auto px-4">
                  
                  {/* Connecting Line */}
                  <div className="absolute top-1/2 left-8 right-8 -translate-y-1/2 h-[2px] bg-stone-200 z-0">
                    <div className="h-full bg-[#5c3d20] w-[50%]" />
                  </div>

                  {/* Step 1: Order Placed */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#5c3d20] border-2 border-white" />
                    <span className="text-[10px] text-stone-700 font-medium mt-1.5 uppercase tracking-wider">
                      Order Placed
                    </span>
                  </div>

                  {/* Step 2: Processing */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#5c3d20] border-2 border-white" />
                    <span className="text-[10px] text-stone-700 font-medium mt-1.5 uppercase tracking-wider">
                      Processing
                    </span>
                  </div>

                  {/* Step 3: Shipped (Active Node with Truck Icon) */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-[#5c3d20] text-white flex items-center justify-center shadow-xs">
                      <Truck className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-[10px] text-[#5c3d20] font-bold mt-1 uppercase tracking-wider">
                      Shipped
                    </span>
                  </div>

                  {/* Step 4: Out for Delivery */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-white border-2 border-stone-300" />
                    <span className="text-[10px] text-stone-400 font-light mt-1.5 uppercase tracking-wider">
                      Out for Delivery
                    </span>
                  </div>

                  {/* Step 5: Delivered */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-white border-2 border-stone-300" />
                    <span className="text-[10px] text-stone-400 font-light mt-1.5 uppercase tracking-wider">
                      Delivered
                    </span>
                  </div>

                </div>
              </div>
            </div>

            {/* Journey Card 2: Delivered */}
            <div className="border border-[#ece6dc] p-5 bg-[#faf8f5]/60 hover:bg-[#faf8f5] transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                
                {/* Left: Product Thumbnail & Meta */}
                <div className="flex items-start space-x-4">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-white border border-stone-200 overflow-hidden shrink-0">
                    <Image
                      src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=400&q=80"
                      alt="Elin Pendant"
                      fill
                      className="object-cover object-center"
                      sizes="100px"
                    />
                  </div>

                  <div>
                    <span className="font-mono text-[11px] font-bold text-stone-900 tracking-wider">
                      TATVAE JOURNEY #TAT202609180003
                    </span>
                    <p className="text-xs text-stone-500 font-light mt-0.5">
                      18 Sep 2026 &bull; 1 Item &bull; ₹1,299
                    </p>

                    <div className="flex items-center gap-3 mt-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-stone-100 text-stone-800 border border-stone-300 text-[10px] font-semibold tracking-wider uppercase">
                        <CheckCircle2 className="h-3 w-3 text-emerald-700" />
                        <span>Delivered</span>
                      </span>
                      <span className="text-[11px] text-stone-600 font-medium">
                        Delivered on 21 Sep 2026
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3 shrink-0">
                  <Link href="/products/saara-elin-pendant">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="border border-[#5c3d20] text-[#5c3d20] hover:bg-[#5c3d20] hover:text-white px-5 py-2.5 text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>BUY AGAIN</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </motion.div>
                  </Link>

                  <div className="flex items-center space-x-3 text-xs text-stone-500 font-light">
                    <Link href="/track-order" className="hover:text-stone-900 underline">
                      View Details
                    </Link>
                    <span>|</span>
                    <button
                      type="button"
                      onClick={() => alert('Invoice downloaded for Order #TAT202609180003')}
                      className="hover:text-stone-900 underline cursor-pointer"
                    >
                      Download Invoice
                    </button>
                  </div>
                </div>

              </div>

              {/* 5-Step Horizontal Stepper (All Completed) */}
              <div className="mt-6 pt-5 border-t border-[#ece6dc]">
                <div className="relative flex items-center justify-between max-w-xl mx-auto px-4">
                  <div className="absolute top-1/2 left-8 right-8 -translate-y-1/2 h-[2px] bg-[#5c3d20] z-0" />

                  {['Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'].map((step, idx) => (
                    <div key={idx} className="relative z-10 flex flex-col items-center">
                      <div className="w-3.5 h-3.5 rounded-full bg-[#5c3d20] border-2 border-white" />
                      <span className="text-[10px] text-stone-700 font-medium mt-1.5 uppercase tracking-wider">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ============================================================ */}
        {/* SECTION 2: SPLIT ROW (PIECES THAT SPEAK TO YOU & YOUR PLACES) */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: PIECES THAT SPEAK TO YOU (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#ece6dc] p-6 shadow-2xs">
            <div className="flex items-end justify-between pb-4 border-b border-[#ece6dc] mb-5">
              <div>
                <h3 className="font-serif-luxury text-lg sm:text-xl text-stone-900 font-semibold tracking-wide">
                  PIECES THAT SPEAK TO YOU
                </h3>
                <p className="text-xs text-stone-500 font-light mt-0.5">
                  Your favourites, always within reach.
                </p>
              </div>

              <Link
                href="/account/wishlist"
                className="inline-flex items-center gap-1 text-xs font-semibold text-stone-800 hover:text-[#b2834b] tracking-wider uppercase transition-colors"
              >
                <span>View Wishlist</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            {/* 4 Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {wishlistShowcase.map((item) => {
                const isFav = isInWishlist(item.id);
                return (
                  <div
                    key={item.id}
                    className="group flex flex-col bg-[#faf8f5] border border-[#ece6dc] hover:border-[#b2834b]/40 transition-all p-2.5 justify-between"
                  >
                    <div>
                      {/* Thumbnail & Wishlist Heart */}
                      <div className="relative aspect-square w-full bg-white overflow-hidden mb-2">
                        <Link href={`/products/${item.id}`} className="block w-full h-full">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                            sizes="120px"
                          />
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(item.product)}
                          className="absolute top-1.5 right-1.5 p-1 rounded-full bg-white/85 text-stone-600 hover:text-red-500 transition-colors cursor-pointer"
                          aria-label="Wishlist"
                        >
                          <Heart className={`h-3 w-3 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>
                      </div>

                      <Link href={`/products/${item.id}`}>
                        <h4 className="text-[11px] font-medium text-stone-900 group-hover:text-[#b2834b] truncate transition-colors">
                          {item.name}
                        </h4>
                      </Link>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-200/80">
                      <span className="text-xs font-semibold text-stone-900">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>

                      {/* Small Dark Brown Bag Button */}
                      <button
                        type="button"
                        onClick={() => addToCart(item.product, 1)}
                        className="w-6 h-6 rounded-none bg-[#5c3d20] hover:bg-[#4a3018] text-white flex items-center justify-center transition-colors cursor-pointer"
                        title="Add to Bag"
                        aria-label="Add to Bag"
                      >
                        <ShoppingBag className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: YOUR PLACES (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-[#ece6dc] p-6 shadow-2xs">
            <div className="flex items-end justify-between pb-4 border-b border-[#ece6dc] mb-5">
              <div>
                <h3 className="font-serif-luxury text-lg sm:text-xl text-stone-900 font-semibold tracking-wide">
                  YOUR PLACES
                </h3>
                <p className="text-[11px] text-stone-500 font-light mt-0.5">
                  Where would you like your TATVAE pieces to go?
                </p>
              </div>

              <Link
                href="/account/places"
                className="inline-flex items-center gap-1 text-xs font-semibold text-stone-800 hover:text-[#b2834b] tracking-wider uppercase transition-colors shrink-0"
              >
                <span>Manage</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="space-y-3.5">
              
              {/* Home Address Card */}
              <div className="p-3.5 border border-[#ece6dc] bg-[#faf8f5]/60 hover:bg-[#faf8f5] transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-2.5">
                    <Home className="h-4 w-4 text-[#5c3d20] shrink-0 mt-0.5" />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-stone-900">Home (Default)</span>
                      </div>
                      <p className="text-xs font-semibold text-stone-800 mt-1">Anandu Chitharanjan</p>
                      <p className="text-[11px] text-stone-600 font-light leading-snug mt-0.5">
                        Door No. 12/345, Green View Apartments<br />
                        Near East Junction, Thrissur<br />
                        Kerala &ndash; 680001, India
                      </p>
                      <p className="text-[11px] text-stone-700 font-medium mt-1">
                        Ph: 9778553606
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    <Link href="/account/places" className="text-[11px] text-[#5c3d20] hover:underline font-medium">
                      Edit
                    </Link>
                    <MoreVertical className="h-3.5 w-3.5 text-stone-400" />
                  </div>
                </div>
              </div>

              {/* Work Address Card */}
              <div className="p-3.5 border border-[#ece6dc] bg-[#faf8f5]/60 hover:bg-[#faf8f5] transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-2.5">
                    <Briefcase className="h-4 w-4 text-stone-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-stone-900">Work</span>
                      <p className="text-[11px] text-stone-600 font-light leading-snug mt-1">
                        Tech Park, Infopark<br />
                        Kakkanad, Kochi &ndash; 682042, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    <Link href="/account/places" className="text-[11px] text-[#5c3d20] hover:underline font-medium">
                      Edit
                    </Link>
                    <MoreVertical className="h-3.5 w-3.5 text-stone-400" />
                  </div>
                </div>
              </div>

              {/* Add New Address Button */}
              <Link
                href="/account/places"
                className="w-full border border-stone-300 hover:border-stone-900 p-2.5 text-xs font-semibold text-stone-800 uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add New Address</span>
              </Link>

            </div>
          </div>

        </div>

        {/* ============================================================ */}
        {/* SECTION 3: MORE TO LOVE (Bottom Promo Banner Matching Mockup)*/}
        {/* ============================================================ */}
        <div className="bg-[#f4ebe1] border border-[#ece6dc] overflow-hidden shadow-2xs">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            
            {/* Left: Gift Box with Flowers Image */}
            <div className="md:col-span-5 relative h-48 sm:h-56 w-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1611591475870-ff6ff514ffc1?auto=format&fit=crop&w=800&q=80"
                alt="TATVAE signature gift box"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-stone-900/10" />
            </div>

            {/* Right: Copy & CTA */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
              <span className="text-[10px] font-bold tracking-[0.25em] text-[#5c3d20] uppercase">
                MORE TO LOVE
              </span>
              <h3 className="font-serif-luxury text-xl sm:text-2xl text-stone-900 font-semibold tracking-wide mt-1 mb-1">
                Explore new pieces curated for your essence.
              </h3>
              <p className="text-xs text-stone-600 font-light mb-5">
                Fresh jewellery drops inspired by everyday grace and timeless statements.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <Link href="/shop?filter=new">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-[#5c3d20] hover:bg-[#4a3018] text-white px-6 py-3 text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                  >
                    <span>EXPLORE NEW ARRIVALS</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </motion.div>
                </Link>

                <span className="font-serif italic text-stone-600 text-sm tracking-wide">
                  The Essence, For You.
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </AccountLayout>
  );
}
