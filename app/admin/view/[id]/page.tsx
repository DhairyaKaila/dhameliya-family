'use client';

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

export default function AdminViewPage({ params }: { params: { id: string } }) {
  const router = useRouter();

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
        <div className="p-4 flex items-center justify-between mb-6">
          <button
            onClick={() => router.back()}
            className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold"
          >
            ← Back
          </button>
          <h1 className="text-black font-bold text-lg">Family Members</h1>
        </div>

        {/* All Member Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allMembers.map((member, index) => (
            <MemberCard
              key={member.id}
              {...member}
              showViewButton={false}
              showEditDelete={true}
              isMain={index === 0}
              onEdit={() => handleEdit(member.id)}
              onDelete={() => handleDelete(member.id)}
            />
          ))}
        </div>
      </div>

    </div>
  );
}
