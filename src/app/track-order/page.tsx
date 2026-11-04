'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, CheckCircle2, Clock, Truck, MapPin, ArrowRight } from 'lucide-react';
import { FadeIn, appleEase } from '@/components/ui/motion';

interface TrackedOrderState {
  orderNumber: string;
  placedDate: string;
  estimatedDate: string;
  status: string;
  courier: string;
  trackingNumber: string;
  currentLocation: string;
  destination: string;
}

export default function TrackOrderPage() {
  const searchParams = useSearchParams();
  const initialOrderId = searchParams.get('orderId') || 'TV123456';

  const [orderQuery, setOrderQuery] = React.useState(initialOrderId);
  const [trackedOrder, setTrackedOrder] = React.useState<TrackedOrderState>({
    orderNumber: initialOrderId,
    placedDate: '12 Sep 2026',
    estimatedDate: '16 Sep 2026',
    status: 'In Transit',
    courier: 'BlueDart Express',
    trackingNumber: 'BLR998241762',
    currentLocation: 'Bangalore Hub -> Kochi Central',
    destination: 'Thrissur, Kerala (680001)',
  });

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderQuery.trim()) {
      setTrackedOrder({
        orderNumber: orderQuery.toUpperCase().trim(),
        placedDate: '12 Sep 2026',
        estimatedDate: '16 Sep 2026',
        status: 'In Transit',
        courier: 'BlueDart Express',
        trackingNumber: 'BLR998241762',
        currentLocation: 'Bangalore Sorting Center',
        destination: 'Thrissur, Kerala',
      });
    }
  };

  const steps = [
    { title: 'Order Confirmed', time: '12 Sep 2026, 10:45 AM', completed: true, note: 'Your order was safely received & confirmed.' },
    { title: 'Signature Packaging', time: '13 Sep 2026, 03:20 PM', completed: true, note: 'Handcrafted with anti-tarnish polish in velvet box.' },
    { title: 'Dispatched & In Transit', time: '14 Sep 2026, 09:15 AM', completed: true, note: 'Package is moving between logistics hubs.' },
    { title: 'Delivered', time: 'Expected 16 Sep 2026', completed: false, note: 'Delivered safely to your hands.' },
  ];

  return (
    <div className="min-h-screen bg-[#faf8f5] py-12 sm:py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header matching mockup */}
        <FadeIn className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-bold tracking-[0.25em] text-[#b2834b] uppercase">
            REAL UPDATES
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl text-stone-900 tracking-wide mt-1.5 mb-3">
            TRACK YOUR JOURNEY
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
            From our hands to yours. Follow every step of your TATVAE piece as it makes its way to you.
          </p>
        </FadeIn>

        <div className="max-w-3xl mx-auto space-y-8">
          
          {/* Lookup Input Form Card */}
          <div className="bg-white border border-[#ece6dc] p-6 sm:p-8 shadow-2xs">
            <h2 className="text-xs font-bold tracking-widest text-stone-900 uppercase mb-2">
              Track Your Order
            </h2>
            <p className="text-xs text-stone-500 font-light mb-4">
              Enter your order reference code (e.g. TV123456) or registered phone number.
            </p>

            <form onSubmit={handleTrackSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  required
                  value={orderQuery}
                  onChange={(e) => setOrderQuery(e.target.value)}
                  placeholder="Enter order number (e.g. TV123456)"
                  className="w-full bg-[#faf8f5] border border-stone-200 p-3 text-xs text-stone-900 focus:border-[#b2834b] focus:outline-none"
                />
                <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
              </div>

              <button
                type="submit"
                className="bg-stone-900 hover:bg-stone-800 text-white px-6 py-3 text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Track Order</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>

          {/* Active Order Card */}
          {trackedOrder && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: appleEase }}
              className="bg-white border border-[#ece6dc] p-6 sm:p-8 shadow-2xs"
            >
              {/* Order Meta Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#ece6dc] gap-3">
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-[#b2834b] uppercase">
                    Order Reference
                  </span>
                  <h3 className="font-mono text-xl font-bold text-stone-900 mt-0.5">
                    #{trackedOrder.orderNumber}
                  </h3>
                  <p className="text-xs text-stone-400 font-light mt-0.5">
                    Placed on {trackedOrder.placedDate}
                  </p>
                </div>

                <div className="sm:text-right">
                  <span className="text-[10px] font-bold tracking-wider text-stone-400 uppercase">
                    Estimated Delivery
                  </span>
                  <p className="text-base font-semibold text-stone-900 mt-0.5">
                    {trackedOrder.estimatedDate}
                  </p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                    {trackedOrder.status}
                  </span>
                </div>
              </div>

              {/* Stepper Timeline */}
              <div className="py-8">
                <div className="space-y-8 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-stone-200 before:z-0">
                  {steps.map((step, idx) => (
                    <div key={idx} className="relative z-10 flex items-start space-x-4">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                          step.completed
                            ? 'bg-[#b2834b] text-white'
                            : 'bg-stone-200 text-stone-500'
                        }`}
                      >
                        {step.completed ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <Clock className="h-4 w-4" />
                        )}
                      </div>

                      <div className="flex-1 pt-0.5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                          <h4 className="text-xs font-semibold text-stone-900 uppercase tracking-wide">
                            {step.title}
                          </h4>
                          <span className="text-[11px] text-stone-400 font-mono">
                            {step.time}
                          </span>
                        </div>
                        <p className="text-xs text-stone-500 font-light mt-1">
                          {step.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Destination & Courier Info Box */}
              <div className="pt-6 border-t border-[#ece6dc] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-stone-600 font-light">
                <div className="flex items-start space-x-2">
                  <Truck className="h-4 w-4 text-[#b2834b] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-stone-900 block">Courier Partner</span>
                    <span>{trackedOrder.courier} ({trackedOrder.trackingNumber})</span>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 text-[#b2834b] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-stone-900 block">Delivering To</span>
                    <span>{trackedOrder.destination}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
