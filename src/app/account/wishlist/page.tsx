'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { AccountLayout } from '@/components/account/account-layout';
import { useWishlist } from '@/context/wishlist-context';
import { useCart } from '@/context/cart-context';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { appleEase } from '@/components/ui/motion';
import { Product } from '@/types/tatvae';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, totalWishlist } = useWishlist();
  const { addToCart } = useCart();

  const [selectedEssence, setSelectedEssence] = React.useState<string>('All');
  const [addedIds, setAddedIds] = React.useState<Record<string, boolean>>({});

  const filteredItems = React.useMemo(() => {
    if (selectedEssence === 'All') return wishlist;
    return wishlist.filter((item) => item.collection === selectedEssence);
  }, [wishlist, selectedEssence]);

  const handleAdd = (product: Product) => {
    addToCart(product, 1);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <AccountLayout
      title="PIECES THAT SPEAK TO YOU"
      subtitle="Your favourites, always within reach."
    >
      <div className="space-y-6">
        
        {/* Top Filter and Count Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#ece6dc] gap-3">
          <h2 className="text-xs font-bold tracking-widest text-stone-900 uppercase">
            Saved Pieces ({totalWishlist})
          </h2>

          <div className="flex items-center space-x-2 text-xs">
            <span className="text-stone-400 font-light">Filter by Essence:</span>
            <select
              value={selectedEssence}
              onChange={(e) => setSelectedEssence(e.target.value)}
              className="bg-white border border-stone-200 px-2 py-1 text-stone-700 text-xs focus:outline-none"
            >
              <option value="All">All Essences</option>
              <option value="SAARA">SAARA</option>
              <option value="STHIRA">STHIRA</option>
              <option value="KALĀ">KALĀ</option>
              <option value="VYAKTHI">VYAKTHI</option>
              <option value="RŪPA">RŪPA</option>
              <option value="UTSAVA">UTSAVA</option>
            </select>
          </div>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white border border-[#ece6dc] p-12 text-center">
            <Heart className="h-10 w-10 text-stone-300 mx-auto mb-3" />
            <h3 className="font-serif-luxury text-xl text-stone-900 font-semibold mb-1">
              Your wishlist is waiting for you
            </h3>
            <p className="text-xs text-stone-500 font-light max-w-xs mx-auto mb-6">
              Browse our handcrafted collections and save the pieces that speak to your essence.
            </p>
            <Link
              href="/shop"
              className="inline-block bg-stone-900 text-white text-xs font-semibold px-5 py-2.5 uppercase tracking-wider hover:bg-stone-800"
            >
              Explore Pieces
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
            {filteredItems.map((product) => {
              const isAdded = !!addedIds[product.id];
              return (
                <motion.div
                  key={product.id}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3, ease: appleEase }}
                  className="group flex flex-col bg-white border border-[#ece6dc] p-3.5 shadow-2xs hover:shadow-md transition-all justify-between"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="relative aspect-square w-full bg-[#faf7f2] overflow-hidden mb-3">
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
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 hover:bg-white text-red-500 transition-colors cursor-pointer"
                        title="Remove from wishlist"
                        aria-label="Remove from wishlist"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="text-[10px] font-bold tracking-wider text-[#b2834b] uppercase">
                      {product.collection} &bull; {product.essence}
                    </span>

                    <Link href={`/products/${product.id}`}>
                      <h3 className="text-xs font-medium text-stone-900 group-hover:text-[#b2834b] transition-colors mt-0.5 truncate">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="text-xs font-semibold text-stone-900 mt-1">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className="w-full bg-stone-900 hover:bg-[#b2834b] text-white py-2 text-[11px] font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>{isAdded ? 'Added to Bag!' : 'Add to Bag'}</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>
    </AccountLayout>
  );
}
