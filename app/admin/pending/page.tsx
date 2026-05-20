'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import MemberCard from '@/components/MemberCard';

const pendingMembers = [
  {
    id: '3',
    name: 'Alice Williams',
    relation: 'Sister',
    maritalStatus: 'Unmarried',
    dob: '25/03/1995',
    education: 'MBBS',
    mother: 'Sarah Williams',
    business: 'Doctor',
    homeAddress: '789 Medical Lane City',
    businessAddress: '123 Hospital Road City',
    contact: '9876543213',
  },
  {
    id: '4',
    name: 'Michael Brown',
    relation: 'Cousin',
    maritalStatus: 'Unmarried',
    dob: '10/12/1988',
    education: 'B.Tech',
    mother: 'Emily Brown',
    business: 'Engineer',
    homeAddress: '321 Tech Street City',
    businessAddress: '789 Engineering Hub City',
    contact: '9876543214',
  },
];

export default function AdminPendingPage() {
  const [members, setMembers] = useState(pendingMembers);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    document.cookie = 'adminAuth=; path=/; max-age=0';
    router.push('/admin');
  };

  const handleApprove = (id: string) => {
    setMembers(members.filter((m) => m.id !== id));
  };

  const handleReject = (id: string) => {
    setMembers(members.filter((m) => m.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full p-4">
        {/* Header */}
        <div style={{ marginBottom: '20px' }} className="relative">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-black">Pending Requests</h1>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="bg-[#4F46E5] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-600 transition-colors"
            >
              Menu
            </button>
          </div>

          {/* Dropdown Menu */}
          {menuOpen && (
            <div className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-50 min-w-[150px]">
              <Link
                href="/admin/pending"
                className={`block px-4 py-3 transition-colors ${pathname === '/admin/pending' ? 'text-[#4F46E5] font-bold bg-gray-50' : 'text-gray-700 hover:bg-gray-100'}`}
                onClick={() => setMenuOpen(false)}
              >
                Pending Requests
              </Link>
              <Link
                href="/admin/search"
                className={`block px-4 py-3 transition-colors ${pathname === '/admin/search' ? 'text-[#4F46E5] font-bold bg-gray-50' : 'text-gray-700 hover:bg-gray-100'}`}
                onClick={() => setMenuOpen(false)}
              >
                Search Family
              </Link>
              <Link
                href="/admin/view"
                className={`block px-4 py-3 transition-colors ${pathname === '/admin/view' ? 'text-[#4F46E5] font-bold bg-gray-50' : 'text-gray-700 hover:bg-gray-100'}`}
                onClick={() => setMenuOpen(false)}
              >
                View Family
              </Link>
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-red-600 hover:bg-gray-100 transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Pending Member Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {members.length > 0 ? (
            members.map((member) => (
              <MemberCard
                key={member.id}
                {...member}
                showViewButton={false}
                showApproveReject={true}
                isPending={true}
                onApprove={() => handleApprove(member.id)}
                onReject={() => handleReject(member.id)}
              />
            ))
          ) : (
            <p className="text-center text-gray-500 py-8 col-span-full">No pending requests</p>
          )}
        </div>
      </div>

    </div>
  );
}
