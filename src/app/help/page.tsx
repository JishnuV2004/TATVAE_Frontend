'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Package,
  Truck,
  RotateCcw,
  Sparkles,
  Phone,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/motion';

export default function HelpSupportPage() {
  const [ticketSubject, setTicketSubject] = React.useState('');
  const [ticketMessage, setTicketMessage] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ticketSubject && ticketMessage) {
      setSubmitted(true);
      setTimeout(() => {
        setTicketSubject('');
        setTicketMessage('');
        setSubmitted(false);
      }, 3500);
    }
  };

  const supportCategories = [
    {
      title: 'Track Order',
      description: 'Get real-time updates on your shipment status and courier details.',
      href: '/track-order',
      icon: Package,
    },
    {
      title: 'Shipping & Delivery',
      description: 'Learn about insured express shipping across all states in India.',
      href: '#shipping',
      icon: Truck,
    },
    {
      title: 'Returns & Exchange',
      description: 'Hassle-free 7-day doorstep pickup and exchange policy.',
      href: '#returns',
      icon: RotateCcw,
    },
    {
      title: 'Product Care',
      description: 'Best practices for caring for 18K gold micro-plated & 92.5 silver pieces.',
      href: '#care',
      icon: Sparkles,
    },
  ];

  const faqs = [
    {
      q: 'Is TATVAE jewellery truly anti-tarnish and waterproof?',
      a: 'Yes. Every piece undergoes an advanced 18K gold PVD micro-plating process with an electro-ceramic sealant that resists moisture, sweat, and everyday perfume contact.',
    },
    {
      q: 'Are the materials hypoallergenic?',
      a: 'Absolutely. All our collections (including KALĀ for kids) are rigorously certified lead-free, nickel-free, and cadmium-free for delicate skin.',
    },
    {
      q: 'How long does delivery take?',
      a: 'Standard insured delivery takes 3 to 5 business days across India. Express courier delivery arrives in 24 to 48 hours in metro cities.',
    },
    {
      q: 'What is the return policy?',
      a: 'We offer an unconditional 7-day return and exchange window. Our courier partner will pick up the package directly from your doorstep with zero fees.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf8f5] py-14 sm:py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header matching mockup */}
        <FadeIn className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[11px] font-bold tracking-[0.25em] text-[#b2834b] uppercase">
            WE ARE HERE TO HELP
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl text-stone-900 tracking-wide mt-1.5 mb-3">
            HELP & SUPPORT
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
            We are dedicated to making every step of your TATVAE journey seamless, thoughtful, and joyful.
          </p>
        </FadeIn>

        {/* 4 Support Pillar Cards matching mockup */}
        <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {supportCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <StaggerItem key={cat.title}>
                <Link
                  href={cat.href}
                  className="p-6 bg-white border border-[#ece6dc] hover:border-[#b2834b]/60 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between h-full group"
                >
                  <div>
                    <div className="w-10 h-10 rounded-full bg-[#f4ede4] text-[#b2834b] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-semibold text-stone-900 uppercase tracking-wide group-hover:text-[#b2834b] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-stone-500 font-light mt-1.5 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-stone-100 text-[11px] font-semibold text-stone-900 group-hover:text-[#b2834b] uppercase tracking-wider">
                    Learn More &rarr;
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* FAQs & Contact Form Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Frequently Asked Questions */}
          <div className="lg:col-span-7 bg-white border border-[#ece6dc] p-6 sm:p-8 shadow-2xs">
            <h2 className="font-serif-luxury text-2xl text-stone-900 tracking-wide mb-6">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              {faqs.map((faq, idx) => (
                <div key={idx} className="pb-5 border-b border-[#ece6dc] last:border-0 last:pb-0">
                  <h4 className="text-xs sm:text-sm font-semibold text-stone-900 mb-1.5">
                    {faq.q}
                  </h4>
                  <p className="text-xs text-stone-600 font-light leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Direct Contact & Query Box */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Card */}
            <div className="bg-white border border-[#ece6dc] p-6 sm:p-7 shadow-2xs">
              <h3 className="text-xs font-bold tracking-widest text-stone-900 uppercase pb-3 border-b border-[#ece6dc] mb-4">
                Reach Out Directly
              </h3>

              <div className="space-y-3.5 text-xs">
                <a
                  href="https://wa.me/919778523606"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 bg-[#faf7f2] border border-[#ece6dc] text-stone-800 hover:text-[#b2834b] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <div>
                    <span className="font-semibold block">WhatsApp Concierge</span>
                    <span className="text-[11px] text-stone-500 font-light">+91 97785 23606</span>
                  </div>
                </a>

                <a
                  href="mailto:support@tatvae.com"
                  className="flex items-center space-x-3 p-3 bg-[#faf7f2] border border-[#ece6dc] text-stone-800 hover:text-[#b2834b] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#b2834b]" />
                  <div>
                    <span className="font-semibold block">Email Support</span>
                    <span className="text-[11px] text-stone-500 font-light">support@tatvae.com</span>
                  </div>
                </a>

                <div className="flex items-center space-x-3 p-3 bg-[#faf7f2] border border-[#ece6dc] text-stone-800">
                  <Phone className="h-4 w-4 text-stone-600" />
                  <div>
                    <span className="font-semibold block">Support Hours</span>
                    <span className="text-[11px] text-stone-500 font-light">Mon - Sat: 9:00 AM - 8:00 PM IST</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Send a Message Form */}
            <div className="bg-white border border-[#ece6dc] p-6 sm:p-7 shadow-2xs">
              <h3 className="text-xs font-bold tracking-widest text-stone-900 uppercase pb-3 border-b border-[#ece6dc] mb-4">
                Send a Message
              </h3>

              {submitted ? (
                <div className="py-6 text-center space-y-2">
                  <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto" />
                  <p className="text-xs font-semibold text-stone-900">Message sent successfully!</p>
                  <p className="text-[11px] text-stone-500">Our concierge team will respond within 2 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-stone-700 font-medium mb-1">Subject / Order ID</label>
                    <input
                      type="text"
                      required
                      value={ticketSubject}
                      onChange={(e) => setTicketSubject(e.target.value)}
                      placeholder="e.g. Query regarding Order TV123456"
                      className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-medium mb-1">Your Message</label>
                    <textarea
                      rows={3}
                      required
                      value={ticketMessage}
                      onChange={(e) => setTicketMessage(e.target.value)}
                      placeholder="How can we help your journey?"
                      className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-stone-900 hover:bg-[#b2834b] text-white py-3 font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
