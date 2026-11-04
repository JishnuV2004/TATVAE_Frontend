'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, CreditCard, QrCode, Banknote } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { useUser } from '@/context/user-context';
import { FadeIn } from '@/components/ui/motion';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, shipping: cartShipping, placeOrder } = useCart();
  const { user, addresses, addOrder } = useUser();

  const [deliveryOption, setDeliveryOption] = React.useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = React.useState<'upi' | 'card' | 'cod'>('upi');

  // Shipping form fields
  const [formData, setFormData] = React.useState({
    fullName: user.name || '',
    phone: user.phone || '',
    doorNo: addresses[0]?.doorNo || '',
    street: addresses[0]?.street || '',
    city: addresses[0]?.city || '',
    state: addresses[0]?.state || 'Kerala',
    pincode: addresses[0]?.pincode || '',
  });

  const [isPlacing, setIsPlacing] = React.useState(false);

  const deliveryFee = deliveryOption === 'express' ? 149 : cartShipping;
  const finalTotal = subtotal + deliveryFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPlacing(true);

    const shippingAddress = {
      id: `addr-${Date.now()}`,
      fullName: formData.fullName,
      doorNo: formData.doorNo,
      street: formData.street,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      phone: formData.phone,
      isDefault: true,
      label: 'Home' as const,
    };

    setTimeout(() => {
      const order = placeOrder(shippingAddress, paymentMethod.toUpperCase());
      addOrder(order);
      router.push(`/order-success?orderId=${order.orderNumber}`);
    }, 1200);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#faf8f5] py-20 text-center">
        <h2 className="font-serif-luxury text-2xl text-stone-900 mb-2">No items to checkout</h2>
        <Link href="/shop" className="text-xs font-semibold text-[#b2834b] underline">
          Return to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f5] py-12 sm:py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <FadeIn className="border-b border-[#ece6dc] pb-6 mb-8 text-center sm:text-left">
          <span className="text-[11px] font-bold tracking-[0.25em] text-[#b2834b] uppercase">
            CHECKOUT
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl text-stone-900 tracking-wide mt-1">
            Secure. Simple. Seamless.
          </h1>
        </FadeIn>

        {/* 3 Step Indicator */}
        <div className="flex items-center justify-center space-x-6 sm:space-x-12 mb-10 text-xs uppercase tracking-wider">
          <div className="flex items-center space-x-2 text-[#b2834b] font-bold">
            <span className="w-5 h-5 rounded-full bg-[#b2834b] text-white flex items-center justify-center text-[10px]">1</span>
            <span>Shipping</span>
          </div>
          <span className="w-8 h-[1px] bg-stone-300" />
          <div className="flex items-center space-x-2 text-stone-700 font-medium">
            <span className="w-5 h-5 rounded-full bg-stone-200 text-stone-700 flex items-center justify-center text-[10px]">2</span>
            <span>Payment</span>
          </div>
          <span className="w-8 h-[1px] bg-stone-300" />
          <div className="flex items-center space-x-2 text-stone-400">
            <span className="w-5 h-5 rounded-full bg-stone-200 text-stone-400 flex items-center justify-center text-[10px]">3</span>
            <span>Confirmation</span>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left 8 Cols: Shipping Address, Delivery, Payment */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Shipping Address Section */}
              <div className="bg-white border border-[#ece6dc] p-6 sm:p-8 shadow-2xs">
                <div className="flex items-center justify-between pb-4 border-b border-[#ece6dc] mb-6">
                  <h3 className="text-xs font-bold tracking-widest text-stone-900 uppercase">
                    SHIPPING ADDRESS
                  </h3>
                  <span className="text-[11px] text-[#b2834b] font-medium">Step 1 of 2</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-stone-700 font-medium mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:border-[#b2834b] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-medium mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="10-digit mobile number"
                      className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:border-[#b2834b] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-stone-700 font-medium mb-1.5">Flat / Door / House No. & Building *</label>
                    <input
                      type="text"
                      name="doorNo"
                      required
                      value={formData.doorNo}
                      onChange={handleInputChange}
                      placeholder="e.g. Door No. 12/341, Green View Apartments"
                      className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:border-[#b2834b] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-stone-700 font-medium mb-1.5">Street Address / Landmark *</label>
                    <input
                      type="text"
                      name="street"
                      required
                      value={formData.street}
                      onChange={handleInputChange}
                      placeholder="e.g. Near East Junction, Opp. Royal Market"
                      className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:border-[#b2834b] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-medium mb-1.5">City *</label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="e.g. Thrissur"
                      className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:border-[#b2834b] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-medium mb-1.5">PIN Code *</label>
                    <input
                      type="text"
                      name="pincode"
                      required
                      value={formData.pincode}
                      onChange={handleInputChange}
                      placeholder="e.g. 680001"
                      className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:border-[#b2834b] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Options */}
              <div className="bg-white border border-[#ece6dc] p-6 sm:p-8 shadow-2xs">
                <h3 className="text-xs font-bold tracking-widest text-stone-900 uppercase pb-4 border-b border-[#ece6dc] mb-4">
                  DELIVERY OPTIONS
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <label
                    onClick={() => setDeliveryOption('standard')}
                    className={`flex items-start space-x-3 p-4 border cursor-pointer transition-all ${
                      deliveryOption === 'standard'
                        ? 'border-[#b2834b] bg-[#faf7f2]'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryOption === 'standard'}
                      onChange={() => setDeliveryOption('standard')}
                      className="mt-0.5 accent-[#b2834b]"
                    />
                    <div>
                      <p className="font-semibold text-stone-900">Standard Delivery (Free)</p>
                      <p className="text-stone-500 font-light mt-0.5">Delivered in 3-5 business days</p>
                    </div>
                  </label>

                  <label
                    onClick={() => setDeliveryOption('express')}
                    className={`flex items-start space-x-3 p-4 border cursor-pointer transition-all ${
                      deliveryOption === 'express'
                        ? 'border-[#b2834b] bg-[#faf7f2]'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryOption === 'express'}
                      onChange={() => setDeliveryOption('express')}
                      className="mt-0.5 accent-[#b2834b]"
                    />
                    <div>
                      <p className="font-semibold text-stone-900">Express Delivery (+₹149)</p>
                      <p className="text-stone-500 font-light mt-0.5">Delivered within 24-48 hours</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white border border-[#ece6dc] p-6 sm:p-8 shadow-2xs">
                <h3 className="text-xs font-bold tracking-widest text-stone-900 uppercase pb-4 border-b border-[#ece6dc] mb-4">
                  PAYMENT METHOD
                </h3>

                <div className="space-y-3 text-xs">
                  <label
                    onClick={() => setPaymentMethod('upi')}
                    className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${
                      paymentMethod === 'upi'
                        ? 'border-[#b2834b] bg-[#faf7f2]'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'upi'}
                        onChange={() => setPaymentMethod('upi')}
                        className="accent-[#b2834b]"
                      />
                      <div>
                        <p className="font-semibold text-stone-900">UPI Instant Payment</p>
                        <p className="text-stone-500 font-light">GPay, PhonePe, Paytm, BHIM</p>
                      </div>
                    </div>
                    <QrCode className="h-5 w-5 text-stone-600" />
                  </label>

                  <label
                    onClick={() => setPaymentMethod('card')}
                    className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'border-[#b2834b] bg-[#faf7f2]'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="accent-[#b2834b]"
                      />
                      <div>
                        <p className="font-semibold text-stone-900">Credit / Debit Card</p>
                        <p className="text-stone-500 font-light">Visa, MasterCard, RuPay, Amex</p>
                      </div>
                    </div>
                    <CreditCard className="h-5 w-5 text-stone-600" />
                  </label>

                  <label
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-[#b2834b] bg-[#faf7f2]'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="accent-[#b2834b]"
                      />
                      <div>
                        <p className="font-semibold text-stone-900">Cash on Delivery (COD)</p>
                        <p className="text-stone-500 font-light">Pay cash or scan QR at your doorstep</p>
                      </div>
                    </div>
                    <Banknote className="h-5 w-5 text-stone-600" />
                  </label>
                </div>
              </div>

            </div>

            {/* Right 4 Cols: Order Summary & Place Order Button */}
            <div className="lg:col-span-4 bg-white border border-[#ece6dc] p-6 sm:p-7 shadow-2xs space-y-6 sticky top-28">
              <h3 className="text-xs font-bold tracking-widest text-stone-900 uppercase pb-4 border-b border-[#ece6dc]">
                ORDER SUMMARY ({items.length} ITEMS)
              </h3>

              {/* Items mini preview */}
              <div className="divide-y divide-stone-100 max-h-60 overflow-y-auto pr-1">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="py-2.5 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2.5 truncate mr-2">
                      <div className="relative w-10 h-10 bg-stone-100 shrink-0 border border-stone-200 overflow-hidden">
                        <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="40px" />
                      </div>
                      <div className="truncate">
                        <p className="font-medium text-stone-900 truncate">{product.name}</p>
                        <p className="text-[10px] text-stone-400">Qty: {quantity}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-stone-800 shrink-0">
                      ₹{(product.price * quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Financials */}
              <div className="pt-3 border-t border-[#ece6dc] space-y-2.5 text-xs">
                <div className="flex justify-between text-stone-600 font-light">
                  <span>Subtotal</span>
                  <span className="font-semibold text-stone-900">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-stone-600 font-light">
                  <span>Delivery</span>
                  <span className="font-semibold text-stone-900">
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="pt-3 border-t border-stone-200 flex justify-between text-sm font-bold text-stone-900">
                  <span>Total Amount</span>
                  <span className="text-base text-stone-900">₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isPlacing}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#b2834b] hover:bg-[#9c713e] disabled:opacity-50 text-white py-3.5 px-6 text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
              >
                {isPlacing ? (
                  <span>Processing Order...</span>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" />
                    <span>CONFIRM & PLACE ORDER</span>
                  </>
                )}
              </motion.button>

              <div className="text-center text-[10px] text-stone-400 font-light flex items-center justify-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                <span>256-Bit Encrypted Bank Grade Security</span>
              </div>
            </div>

          </div>
        </form>

      </div>
    </div>
  );
}
