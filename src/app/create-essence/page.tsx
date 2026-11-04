'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, Lock, Mail, Phone, User, CheckCircle2 } from 'lucide-react';
import { useUser } from '@/context/user-context';
import { FadeIn } from '@/components/ui/motion';

export default function CreateEssencePage() {
  const router = useRouter();
  const { updateUser, login } = useUser();

  const [fullName, setFullName] = React.useState('');
  const [mobileNumber, setMobileNumber] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName && mobileNumber) {
      updateUser({
        name: fullName,
        phone: mobileNumber,
        email: email || `${fullName.toLowerCase().replace(/\s+/g, '')}@example.com`,
      });
      login();
      setSubmitted(true);
      setTimeout(() => {
        router.push('/account');
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] py-14 sm:py-20 flex items-center justify-center">
      <div className="max-w-xl mx-auto px-4 sm:px-6 w-full">
        
        <FadeIn className="bg-white border border-[#ece6dc] p-8 sm:p-12 shadow-sm relative">
          {/* Header */}
          <div className="text-center mb-8">
            <span className="text-[11px] font-bold tracking-[0.25em] text-[#b2834b] uppercase">
              A SPACE FOR YOUR ESSENCE
            </span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl text-stone-900 tracking-wide mt-1.5 mb-2">
              CREATE YOUR ESSENCE
            </h1>
            <p className="text-xs sm:text-sm text-stone-500 font-light leading-relaxed max-w-sm mx-auto">
              Create your TATVAE account and keep the pieces, moments and places that become yours.
            </p>
          </div>

          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
              <h3 className="font-serif-luxury text-2xl text-stone-900">Your Essence has been created</h3>
              <p className="text-xs text-stone-500">Redirecting to your account dashboard...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-stone-700 font-medium mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full bg-[#faf8f5] border border-stone-200 p-3 pl-9 text-stone-900 focus:border-[#b2834b] focus:outline-none"
                  />
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-medium mb-1.5">
                  Mobile Number *
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="Enter your 10-digit mobile number"
                    className="w-full bg-[#faf8f5] border border-stone-200 p-3 pl-9 text-stone-900 focus:border-[#b2834b] focus:outline-none"
                  />
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-medium mb-1.5">
                  Email Address (Optional)
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-[#faf8f5] border border-stone-200 p-3 pl-9 text-stone-900 focus:border-[#b2834b] focus:outline-none"
                  />
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-medium mb-1.5">
                  Create Password *
                </label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full bg-[#faf8f5] border border-stone-200 p-3 pl-9 text-stone-900 focus:border-[#b2834b] focus:outline-none"
                  />
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                </div>
              </div>

              <div className="pt-2">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#b2834b] hover:bg-[#9c713e] text-white py-3.5 text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <span>CREATE MY ESSENCE</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </div>

              {/* Social Login Options matching mockup */}
              <div className="relative my-6 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-stone-200" />
                </div>
                <span className="relative bg-white px-3 text-[11px] text-stone-400 uppercase tracking-wider">
                  or sign up with
                </span>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    updateUser({ name: 'Google User', email: 'user@gmail.com' });
                    login();
                    router.push('/account');
                  }}
                  className="w-full border border-stone-200 hover:border-stone-400 p-3 text-stone-700 text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.87c2.26-2.09 3.67-5.17 3.67-9.15z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.87-3.05c-1.08.72-2.45 1.16-4.06 1.16-3.13 0-5.78-2.11-6.73-4.96H1.25v3.15C3.25 21.36 7.34 24 12 24z"/>
                    <path fill="#FBBC05" d="M5.27 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.25C.45 8.22 0 10.06 0 12s.45 3.78 1.25 5.39l4.02-3.15z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.25 2.64 1.25 6.61l4.02 3.15c.95-2.85 3.6-4.96 6.73-4.96z"/>
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    updateUser({ name: 'Apple User', email: 'user@icloud.com' });
                    login();
                    router.push('/account');
                  }}
                  className="w-full border border-stone-200 hover:border-stone-400 p-3 text-stone-700 text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.77 1.06-1.85.94-2.93-.91.04-2.02.61-2.67 1.38-.58.68-1.08 1.77-.95 2.82 1.02.08 2.05-.51 2.68-1.27z"/>
                  </svg>
                  <span>Continue with Apple</span>
                </button>
              </div>

              <div className="pt-4 text-center">
                <Link href="/account" className="text-xs text-stone-500 hover:text-stone-900 underline font-light">
                  Already part of TATVAE? Sign In
                </Link>
              </div>
            </form>
          )}

          {/* Bottom Features reminder */}
          <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-between text-[10px] tracking-wider text-stone-400 uppercase">
            <span>YOUR PIECES</span>
            <span>&bull;</span>
            <span>YOUR JOURNEYS</span>
            <span>&bull;</span>
            <span>YOUR PLACES</span>
          </div>
        </FadeIn>

      </div>
    </div>
  );
}
