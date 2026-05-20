'use client';

import Link from 'next/link';
import { useState } from 'react';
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

export default function MemberSearchPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMembers = allMembers.filter(
    (member) =>
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.relation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.contact.includes(searchQuery)
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full max-w-[1200px] mx-auto p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-black">Search Family Members</h1>
          <Link
            href="/"
            className="bg-black text-white px-4 py-2 rounded-full text-sm font-bold"
          >
            Logout
          </Link>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, relation, or contact..."
            className="w-full border border-gray-300 rounded-lg p-3 pl-10"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMembers.length > 0 ? (
            filteredMembers.map((member) => (
              <MemberCard key={member.id} {...member} />
            ))
          ) : (
            <p className="text-center text-gray-500 py-8 col-span-full">No members found</p>
          )}
        </div>
      </div>

    </div>
  );
}
