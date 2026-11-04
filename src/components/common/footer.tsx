'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <polygon points="10 15 15 12 10 9 10 15" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Footer() {
  const [email, setEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="w-full bg-[#fcfaf7] border-t border-[#ece6dc] text-stone-800">
      
      {/* Top Bar: "FOLLOW THE ESSENCE" */}
      <div className="border-b border-[#ece6dc] py-5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-center md:text-left">
            <span className="text-xs font-bold tracking-[0.18em] text-stone-900 uppercase">
              FOLLOW THE ESSENCE.
            </span>
            <span className="text-xs text-stone-500 font-light">
              Discover TATVAE beyond the website.
            </span>
          </div>

          <div className="flex items-center space-x-6 text-xs text-stone-700">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#b2834b] transition-colors"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>@tatvaeofficial</span>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#b2834b] transition-colors"
            >
              <YoutubeIcon className="h-4 w-4" />
              <span>@tatvaeofficial</span>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#b2834b] transition-colors"
            >
              <FacebookIcon className="h-4 w-4" />
              <span>@tatvae</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Footer */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 sm:gap-6">
          
          {/* Col 1: TATVAE Logo */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-1 flex flex-col items-start">
            <Link href="/" className="group">
              <span className="font-serif-luxury text-3xl font-semibold tracking-[0.22em] text-stone-900 group-hover:text-[#b2834b] transition-colors">
                TATVAE
              </span>
              <p className="text-[9px] font-medium tracking-[0.25em] text-stone-500 uppercase mt-0.5">
                The Essence, For You.
              </p>
            </Link>
          </div>

          {/* Col 2: Shop */}
          <div>
            <h5 className="text-[11px] font-bold tracking-[0.2em] text-stone-900 uppercase mb-3.5">
              Shop
            </h5>
            <ul className="space-y-2 text-xs text-stone-600 font-light">
              <li>
                <Link href="/shop" className="hover:text-[#b2834b] transition-colors">
                  All Jewellery
                </Link>
              </li>
              <li>
                <Link href="/shop?filter=new" className="hover:text-[#b2834b] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-[#b2834b] transition-colors">
                  Collections
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Collections */}
          <div>
            <h5 className="text-[11px] font-bold tracking-[0.2em] text-stone-900 uppercase mb-3.5">
              Collections
            </h5>
            <div className="grid grid-cols-2 gap-x-2 gap-y-2 text-xs text-stone-600 font-light">
              <Link href="/collections/saara" className="hover:text-[#b2834b] transition-colors">
                SAARA
              </Link>
              <Link href="/collections/vyakthi" className="hover:text-[#b2834b] transition-colors">
                VYAKTHI
              </Link>
              <Link href="/collections/sthira" className="hover:text-[#b2834b] transition-colors">
                STHIRA
              </Link>
              <Link href="/collections/rupa" className="hover:text-[#b2834b] transition-colors">
                RŪPA
              </Link>
              <Link href="/collections/kala" className="hover:text-[#b2834b] transition-colors">
                KALĀ
              </Link>
              <Link href="/collections/utsava" className="hover:text-[#b2834b] transition-colors">
                UTSAVA
              </Link>
            </div>
          </div>

          {/* Col 4: About */}
          <div id="about">
            <h5 className="text-[11px] font-bold tracking-[0.2em] text-stone-900 uppercase mb-3.5">
              About
            </h5>
            <ul className="space-y-2 text-xs text-stone-600 font-light">
              <li>
                <Link href="/collections" className="hover:text-[#b2834b] transition-colors">
                  Our Essence
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-[#b2834b] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-[#b2834b] transition-colors">
                  Materials & Care
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-[#b2834b] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Help */}
          <div>
            <h5 className="text-[11px] font-bold tracking-[0.2em] text-stone-900 uppercase mb-3.5">
              Help
            </h5>
            <ul className="space-y-2 text-xs text-stone-600 font-light">
              <li>
                <Link href="/track-order" className="hover:text-[#b2834b] transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-[#b2834b] transition-colors">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-[#b2834b] transition-colors">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-[#b2834b] transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 6: JOIN OUR JOURNEY Newsletter */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-1">
            <h5 className="text-[11px] font-bold tracking-[0.2em] text-stone-900 uppercase mb-3">
              JOIN OUR JOURNEY
            </h5>
            
            <form onSubmit={handleSubscribe} className="relative mb-4">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white text-xs text-stone-800 placeholder-stone-400 pl-3.5 pr-10 py-2.5 border border-[#d6ccbe] focus:border-[#b2834b] focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-7 bg-[#a37542] hover:bg-[#8b6133] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Subscribe"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>

            {subscribed && (
              <p className="text-[11px] text-emerald-700 font-medium -mt-2 mb-3">
                Thank you for joining our journey.
              </p>
            )}

            <div className="flex items-center space-x-4 text-stone-600 text-[11px]">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#b2834b]">
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#b2834b]">
                <YoutubeIcon className="h-3.5 w-3.5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#b2834b]">
                <FacebookIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-[#ece6dc] flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-400 font-light gap-2">
          <p>© 2026 TATVAE. All rights reserved. The Essence, For You.</p>
          <div className="flex space-x-4">
            <Link href="#" className="hover:underline">Privacy Policy</Link>
            <Link href="#" className="hover:underline">Terms of Service</Link>
            <Link href="/api/health" className="hover:underline">System Status</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
