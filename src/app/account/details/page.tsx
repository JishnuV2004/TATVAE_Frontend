'use client';

import * as React from 'react';
import { AccountLayout } from '@/components/account/account-layout';
import { useUser } from '@/context/user-context';
import { Camera, Check, Save } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MyDetailsPage() {
  const { user, updateUser } = useUser();

  const [formData, setFormData] = React.useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    gender: user.gender || 'Male',
    dateOfBirth: user.dateOfBirth || '',
    anniversary: user.anniversary || '',
  });

  const [savedSuccess, setSavedSuccess] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <AccountLayout
      title="MY DETAILS"
      subtitle="Let your details keep your TATVAE journey seamless."
    >
      <div className="bg-white border border-[#ece6dc] p-6 sm:p-8 shadow-2xs">
        <div className="pb-6 border-b border-[#ece6dc] mb-6">
          <h2 className="text-xs font-bold tracking-widest text-stone-900 uppercase">
            Personal Information
          </h2>
          <p className="text-xs text-stone-500 font-light mt-0.5">
            Keep your information up to date for a smoother TATVAE experience.
          </p>
        </div>

        {/* Profile Picture Row */}
        <div className="flex items-center space-x-5 pb-6 border-b border-[#ece6dc] mb-6">
          <div className="relative">
            <div className="h-20 w-20 rounded-full bg-[#f4ede4] border-2 border-[#d8ad7b] flex items-center justify-center text-stone-800 font-serif-luxury text-2xl font-bold">
              {formData.name.charAt(0)}
            </div>
            <button
              type="button"
              className="absolute bottom-0 right-0 p-1.5 bg-stone-900 text-white rounded-full hover:bg-stone-800 transition-colors cursor-pointer"
              title="Change picture"
              aria-label="Change profile picture"
            >
              <Camera className="h-3.5 w-3.5" />
            </button>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-stone-900">{formData.name}</h4>
            <p className="text-xs text-stone-500">Avatar visible on your personal orders and receipts</p>
          </div>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSave} className="space-y-5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-stone-700 font-medium mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-[#faf8f5] border border-stone-200 p-3 text-stone-900 focus:border-[#b2834b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-stone-700 font-medium mb-1.5">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-[#faf8f5] border border-stone-200 p-3 text-stone-900 focus:border-[#b2834b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-stone-700 font-medium mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-[#faf8f5] border border-stone-200 p-3 text-stone-900 focus:border-[#b2834b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-stone-700 font-medium mb-1.5">
                Gender
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full bg-[#faf8f5] border border-stone-200 p-3 text-stone-900 focus:border-[#b2834b] focus:outline-none"
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Non-Binary">Non-Binary</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>

            <div>
              <label className="block text-stone-700 font-medium mb-1.5">
                Date of Birth
              </label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                className="w-full bg-[#faf8f5] border border-stone-200 p-3 text-stone-900 focus:border-[#b2834b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-stone-700 font-medium mb-1.5">
                Anniversary (Optional)
              </label>
              <input
                type="date"
                name="anniversary"
                value={formData.anniversary}
                onChange={handleChange}
                className="w-full bg-[#faf8f5] border border-stone-200 p-3 text-stone-900 focus:border-[#b2834b] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#b2834b] hover:bg-[#9c713e] text-white py-3 px-6 text-xs font-semibold tracking-widest uppercase inline-flex items-center gap-2 transition-all cursor-pointer shadow-xs"
            >
              {savedSuccess ? (
                <>
                  <Check className="h-4 w-4 text-white" />
                  <span>DETAILS SAVED</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>SAVE CHANGES</span>
                </>
              )}
            </motion.button>

            {savedSuccess && (
              <span className="text-xs text-emerald-700 font-medium">
                Information updated successfully!
              </span>
            )}
          </div>
        </form>
      </div>
    </AccountLayout>
  );
}

