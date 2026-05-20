'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function JoinPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    relation: 'Self',
    dob: '',
    education: '',
    maritalStatus: 'Married',
    mother: '',
    business: '',
    homeAddress: '',
    businessAddress: '',
    contact: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.setSelectionRange(e.target.value.length, e.target.value.length);
  };

  const handleClick = (e: React.MouseEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement;
    setTimeout(() => {
      target.setSelectionRange(target.value.length, target.value.length);
    }, 0);
  };

  return (
    <div className="min-h-screen bg-[#F5F6FA] flex items-center justify-center p-4">
      <div className="w-full max-w-[480px] mx-auto bg-white rounded-2xl p-6 shadow-sm">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-[28px] font-bold text-[#1A1A2E] mt-2">Join Family</h1>
          <p className="text-[#6B7280] text-[14px]">enter main family member detail</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-12 mt-6">
          {/* Name */}
          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              onFocus={handleFocus}
              onClick={handleClick}
              className="w-full h-[52px] border-2 border-[#E0E3EB] rounded-[10px] pl-8 text-[#1A1A2E] focus:border-[#4F46E5] focus:outline-none focus:shadow-[0_0_0_3px_rgba(79,70,229,0.15)]"
              required
            />
          </div>

          {/* Relation with Main Person */}
          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Relation with Main Person</label>
            <input
              type="text"
              value={formData.relation}
              disabled
              className="w-full h-[52px] border-2 border-[#E0E3EB] rounded-[10px] pl-8 text-[#1A1A2E] bg-gray-50"
            />
          </div>

          {/* Date of Birth */}
          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Date of Birth</label>
            <div className="relative">
              <input
                type="date"
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                onFocus={handleFocus}
              onClick={handleClick}
                className="w-full h-[52px] border-2 border-[#E0E3EB] rounded-[10px] pl-8 text-[#1A1A2E] focus:border-[#4F46E5] focus:outline-none focus:shadow-[0_0_0_3px_rgba(79,70,229,0.15)]"
                required
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl"></span>
            </div>
          </div>

          {/* Education */}
          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Education</label>
            <input
              type="text"
              value={formData.education}
              onChange={(e) => setFormData({ ...formData, education: e.target.value })}
              onFocus={handleFocus}
              onClick={handleClick}
              className="w-full h-[52px] border-2 border-[#E0E3EB] rounded-[10px] pl-8 text-[#1A1A2E] focus:border-[#4F46E5] focus:outline-none focus:shadow-[0_0_0_3px_rgba(79,70,229,0.15)]"
              required
            />
          </div>

          {/* Marital Status */}
          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Marital Status</label>
            <div className="flex gap-6">
              <label className="flex items-center gap-3 cursor-pointer py-3 px-2">
                <input
                  type="radio"
                  name="maritalStatus"
                  value="Married"
                  checked={formData.maritalStatus === 'Married'}
                  onChange={(e) => setFormData({ ...formData, maritalStatus: e.target.value })}
                  className="w-6 h-6 accent-[#4F46E5] cursor-pointer"
                />
                <span className="text-[#1A1A2E] text-[14px]">Married</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer py-3 px-2">
                <input
                  type="radio"
                  name="maritalStatus"
                  value="Unmarried"
                  checked={formData.maritalStatus === 'Unmarried'}
                  onChange={(e) => setFormData({ ...formData, maritalStatus: e.target.value })}
                  className="w-6 h-6 accent-[#4F46E5] cursor-pointer"
                />
                <span className="text-[#1A1A2E] text-[14px]">Unmarried</span>
              </label>
            </div>
          </div>

          {/* Mother First Name or Village */}
          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Mother First Name or Village</label>
            <input
              type="text"
              value={formData.mother}
              onChange={(e) => setFormData({ ...formData, mother: e.target.value })}
              onFocus={handleFocus}
              onClick={handleClick}
              className="w-full h-[52px] border-2 border-[#E0E3EB] rounded-[10px] pl-8 text-[#1A1A2E] focus:border-[#4F46E5] focus:outline-none focus:shadow-[0_0_0_3px_rgba(79,70,229,0.15)]"
              required
            />
          </div>

          {/* Business */}
          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Business</label>
            <input
              type="text"
              value={formData.business}
              onChange={(e) => setFormData({ ...formData, business: e.target.value })}
              onFocus={handleFocus}
              onClick={handleClick}
              className="w-full h-[52px] border-2 border-[#E0E3EB] rounded-[10px] pl-8 text-[#1A1A2E] focus:border-[#4F46E5] focus:outline-none focus:shadow-[0_0_0_3px_rgba(79,70,229,0.15)]"
              required
            />
          </div>

          {/* Home Address */}
          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Home Address</label>
            <textarea
              value={formData.homeAddress}
              onChange={(e) => setFormData({ ...formData, homeAddress: e.target.value })}
              onFocus={handleFocus}
              onClick={handleClick}
              className="w-full min-h-[120px] border-2 border-[#E0E3EB] rounded-[10px] pl-8 text-[#1A1A2E] focus:border-[#4F46E5] focus:outline-none focus:shadow-[0_0_0_3px_rgba(79,70,229,0.15)] resize-none"
              required
            />
          </div>

          {/* Business Address */}
          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Business Address</label>
            <textarea
              value={formData.businessAddress}
              onChange={(e) => setFormData({ ...formData, businessAddress: e.target.value })}
              onFocus={handleFocus}
              onClick={handleClick}
              className="w-full min-h-[120px] border-2 border-[#E0E3EB] rounded-[10px] pl-8 text-[#1A1A2E] focus:border-[#4F46E5] focus:outline-none focus:shadow-[0_0_0_3px_rgba(79,70,229,0.15)] resize-none"
              required
            />
          </div>

          {/* Contact Number */}
          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Contact Number</label>
            <input
              type="tel"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              onFocus={handleFocus}
              onClick={handleClick}
              className="w-full h-[52px] border-2 border-[#E0E3EB] rounded-[10px] pl-8 text-[#1A1A2E] focus:border-[#4F46E5] focus:outline-none focus:shadow-[0_0_0_3px_rgba(79,70,229,0.15)]"
              required
            />
          </div>

          {/* Buttons */}
          <div style={{ marginTop: '34px', marginBottom: '12px' }}>
            <button
              type="submit"
              className="w-full h-[56px] bg-black text-white text-[18px] font-bold rounded-[14px] hover:bg-gray-900 hover:scale-[1.01] transition-all duration-200 flex items-center justify-center"
              style={{ marginBottom: '32px' }}
            >
              Join Family
            </button>

            <button
              type="button"
              onClick={() => router.back()}
              className="w-full h-[56px] bg-white text-black text-[18px] font-bold rounded-[14px] border-2 border-black hover:bg-gray-100 hover:scale-[1.01] transition-all duration-200 flex items-center justify-center"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
