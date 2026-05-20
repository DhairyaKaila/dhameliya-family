'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted', { username, password });
    if (username && password) {
      // Set member auth cookie with more specific attributes
      document.cookie = 'memberAuth=true; path=/; max-age=86400; SameSite=lax';
      router.push('/member/home');
    }
  };

  const handleLoginClick = () => {
    console.log('Login button clicked', { username, password });
    if (username && password) {
      router.push('/member/home');
    } else {
      alert('Please enter username and password');
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.setSelectionRange(e.target.value.length, e.target.value.length);
  };

  const handleClick = (e: React.MouseEvent<HTMLInputElement>) => {
    const target = e.target as HTMLInputElement;
    setTimeout(() => {
      target.setSelectionRange(target.value.length, target.value.length);
    }, 0);
  };

  return (
    <div className="min-h-screen bg-[#F5F6FA] flex items-center justify-center p-4">
      <div className="w-full max-w-[480px] mx-auto bg-white rounded-2xl p-6 shadow-sm">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-[28px] font-bold text-[#1A1A2E] mt-2">Member Login</h1>
          <p className="text-[#6B7280] text-[14px]">Enter your username and password to login</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-12 mt-6">
          {/* Username */}
          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onFocus={handleFocus}
              onClick={handleClick}
              className="w-full h-[52px] border-2 border-[#E0E3EB] rounded-[10px] pl-8 text-[#1A1A2E] focus:border-[#4F46E5] focus:outline-none focus:shadow-[0_0_0_3px_rgba(79,70,229,0.15)]"
              required
            />
          </div>

          {/* Password */}
          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
              onClick={handleLoginClick}
              className="w-full h-[56px] bg-black text-white text-[18px] font-bold rounded-[14px] hover:bg-gray-900 hover:scale-[1.01] transition-all duration-200 flex items-center justify-center touch-manipulation"
              style={{ marginBottom: '12px' }}
            >
              Login
            </button>

            <Link
              href="/"
              className="w-full h-[56px] bg-white text-black text-[18px] font-bold rounded-[14px] border-2 border-black hover:bg-gray-100 hover:scale-[1.01] transition-all duration-200 flex items-center justify-center"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
