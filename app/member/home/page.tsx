'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import MemberCard from '@/components/MemberCard';

const sampleMembers = [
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

export default function MemberHomePage() {
  const router = useRouter();

  const handleEdit = (id: string) => {
    router.push(`/member/edit/${id}`);
  };

  const handleDelete = (id: string) => {
    console.log('Delete member:', id);
  };

  const handleLogout = () => {
    // Clear member auth cookie
    document.cookie = 'memberAuth=; path=/; max-age=0';
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <div className="w-full p-4">
        {/* Header */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-[28px] font-bold text-[#1A1A2E]">Family Members</h1>
              <p className="text-[#6B7280] text-[14px] mt-1">View all family members</p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/member/add"
                className="bg-[#4F46E5] text-white px-4 py-2 rounded-[10px] text-[14px] font-bold hover:bg-indigo-600 transition-colors"
              >
                Add Member
              </Link>
              <button
                onClick={handleLogout}
                className="bg-black text-white px-4 py-2 rounded-[10px] text-[14px] font-bold hover:bg-gray-900 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Member Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ marginTop: '24px' }}>
          {sampleMembers.map((member) => (
            <MemberCard
              key={member.id}
              {...member}
              showViewButton={false}
              showEditDelete={true}
              isMain={member.relation === 'Self'}
              onEdit={() => handleEdit(member.id)}
              onDelete={() => handleDelete(member.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
