'use client';

import * as React from 'react';
import { AccountLayout } from '@/components/account/account-layout';
import { useUser } from '@/context/user-context';
import { MapPin, Plus, Trash2, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { appleEase } from '@/components/ui/motion';

export default function PlacesPage() {
  const { addresses, addAddress, deleteAddress, setDefaultAddress } = useUser();
  const [showAddModal, setShowAddModal] = React.useState(false);

  const [newAddr, setNewAddr] = React.useState({
    fullName: '',
    doorNo: '',
    street: '',
    city: '',
    state: 'Kerala',
    pincode: '',
    phone: '',
    isDefault: false,
    label: 'Home' as const,
  });

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAddr.fullName && newAddr.doorNo && newAddr.city) {
      addAddress(newAddr);
      setShowAddModal(false);
      setNewAddr({
        fullName: '',
        doorNo: '',
        street: '',
        city: '',
        state: 'Kerala',
        pincode: '',
        phone: '',
        isDefault: false,
        label: 'Home',
      });
    }
  };

  return (
    <AccountLayout
      title="YOUR PLACES"
      subtitle="Where would you like your TATVAE pieces to go?"
    >
      <div className="space-y-6">
        
        {/* Top Action Row */}
        <div className="flex items-center justify-between pb-4 border-b border-[#ece6dc]">
          <h2 className="text-xs font-bold tracking-widest text-stone-900 uppercase">
            Saved Delivery Places ({addresses.length})
          </h2>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 bg-stone-900 text-white text-xs font-semibold px-4 py-2 hover:bg-[#b2834b] transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>ADD NEW ADDRESS</span>
          </button>
        </div>

        {/* Addresses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className={`p-6 bg-white border flex flex-col justify-between transition-all ${
                addr.isDefault
                  ? 'border-[#b2834b] shadow-xs'
                  : 'border-[#ece6dc] hover:border-stone-400'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 bg-stone-100 text-stone-700">
                    {addr.label}
                  </span>
                  {addr.isDefault ? (
                    <span className="text-[10px] font-bold tracking-wider text-[#b2834b] uppercase flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Default Place
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDefaultAddress(addr.id)}
                      className="text-[10px] font-medium text-stone-400 hover:text-stone-900 underline cursor-pointer"
                    >
                      Make Default
                    </button>
                  )}
                </div>

                <h3 className="text-sm font-semibold text-stone-900">{addr.fullName}</h3>
                <p className="text-xs text-stone-600 font-light mt-1.5 leading-relaxed">
                  {addr.doorNo}, {addr.street}<br />
                  {addr.city}, {addr.state} - {addr.pincode}, India
                </p>
                <p className="text-xs text-stone-700 font-medium mt-2">
                  Ph: {addr.phone}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified Pincode
                </span>

                {addresses.length > 1 && (
                  <button
                    type="button"
                    onClick={() => deleteAddress(addr.id)}
                    className="text-stone-400 hover:text-red-600 p-1 text-xs transition-colors cursor-pointer"
                    title="Delete address"
                    aria-label="Delete address"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Brand Guarantee Note matching mockup */}
        <div className="p-6 bg-[#faf7f2] border border-[#ece6dc] flex items-center space-x-4">
          <div className="w-10 h-10 rounded-full bg-white text-[#b2834b] flex items-center justify-center shrink-0 border border-[#ece6dc]">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-stone-900">
              Safe. Secure. Beautifully Delivered.
            </h4>
            <p className="text-xs text-stone-500 font-light mt-0.5">
              Your TATVAE pieces are carefully packed in tamper-proof seal and delivered with insured doorstep tracking.
            </p>
          </div>
        </div>

      </div>

      {/* Add New Address Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: appleEase }}
              className="bg-white border border-[#ece6dc] p-6 sm:p-8 max-w-lg w-full shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 p-1 text-stone-400 hover:text-stone-800"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <h3 className="font-serif-luxury text-2xl text-stone-900 mb-1">
                Add New Delivery Place
              </h3>
              <p className="text-xs text-stone-500 mb-6">Enter address details for doorstep delivery</p>

              <form onSubmit={handleCreateAddress} className="space-y-4 text-xs">
                <div>
                  <label className="block text-stone-700 font-medium mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newAddr.fullName}
                    onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
                    className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:outline-none"
                    placeholder="e.g. Anandu Chitharanjan"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-700 font-medium mb-1">Flat / Door No. *</label>
                    <input
                      type="text"
                      required
                      value={newAddr.doorNo}
                      onChange={(e) => setNewAddr({ ...newAddr, doorNo: e.target.value })}
                      className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:outline-none"
                      placeholder="e.g. Flat 4B, Lotus"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-700 font-medium mb-1">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={newAddr.phone}
                      onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                      className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:outline-none"
                      placeholder="Mobile number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-700 font-medium mb-1">Street / Area *</label>
                  <input
                    type="text"
                    required
                    value={newAddr.street}
                    onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
                    className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:outline-none"
                    placeholder="Street or neighborhood"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-700 font-medium mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={newAddr.city}
                      onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                      className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:outline-none"
                      placeholder="City"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-700 font-medium mb-1">PIN Code *</label>
                    <input
                      type="text"
                      required
                      value={newAddr.pincode}
                      onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                      className="w-full bg-[#faf8f5] border border-stone-200 p-2.5 text-stone-900 focus:outline-none"
                      placeholder="6 digits"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 text-stone-600 hover:text-stone-900"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#b2834b] text-white px-5 py-2 font-semibold uppercase tracking-wider hover:bg-[#9c713e]"
                  >
                    Save Address
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AccountLayout>
  );
}

