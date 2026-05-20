'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import MemberCard from '@/components/MemberCard';

const allMembers = [
  {
    id: '1',
    name: 'John Doe',
    relation: 'Self',
    maritalStatus: 'Married',
    dob: '15/08/1990',
    education: 'MBA',
    mother: 'Jane Doe',
    business: 'Software Engineer',
    homeAddress: '123 Main Street City',
    businessAddress: '456 Tech Park City',
    contact: '9876543210',
  },
  {
    id: '2',
    name: 'Jane Smith',
    relation: 'Wife',
    maritalStatus: 'Married',
    dob: '20/05/1992',
    education: 'B.Com',
    mother: 'Mary Smith',
    business: 'Teacher',
    homeAddress: '456 Oak Avenue City',
    businessAddress: '123 School Road City',
    contact: '9876543211',
  },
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
    name: 'Robert Johnson',
    relation: 'Brother',
    maritalStatus: 'Unmarried',
    dob: '12/03/1988',
    education: 'B.Tech',
    mother: 'Susan Johnson',
    business: 'Architect',
    homeAddress: '789 Design Street City',
    businessAddress: '456 Architecture Hub City',
    contact: '9876543215',
  },
];

export default function AdminSearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    document.cookie = 'adminAuth=; path=/; max-age=0';
    router.push('/admin');
  };

  const filteredMembers = allMembers.filter(
    (member) =>
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.relation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.contact.includes(searchQuery)
  );

  const handleEdit = (id: string) => {
    router.push('/join');
  };

  const handleDelete = (id: string) => {
    console.log('Delete member:', id);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full p-4">
        {/* Header */}
        <div style={{ marginBottom: '20px' }} className="relative">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-black">Search Family</h1>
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

        {/* Search Bar */}
        <div className="relative mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, relation, or contact..."
            className="w-full border border-black rounded-lg p-3 pl-10"
          />
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {searchQuery ? (
            filteredMembers.length > 0 ? (
              filteredMembers.map((member) => (
                <MemberCard
                  key={member.id}
                  {...member}
                  showViewButton={false}
                  showEditDelete={true}
                  onEdit={() => handleEdit(member.id)}
                  onDelete={() => handleDelete(member.id)}
                />
              ))
            ) : (
              <p className="text-center text-gray-500 py-8 col-span-full">No members found</p>
            )
          ) : (
            <p className="text-center text-gray-500 py-8 col-span-full">No members found</p>
          )}
        </div>
      </div>

    </div>
  );
}
