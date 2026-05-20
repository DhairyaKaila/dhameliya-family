'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import MemberCard from '@/components/MemberCard';

const members: Record<string, any> = {
  '1': {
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
  '2': {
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
  '3': {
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
  '4': {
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
};

const relatedMembers: Record<string, any[]> = {
  '1': [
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
  ],
  '2': [
    {
      id: '1',
      name: 'John Doe',
      relation: 'Husband',
      maritalStatus: 'Married',
      dob: '15/08/1990',
      education: 'MBA',
      mother: 'Jane Doe',
      business: 'Software Engineer',
      homeAddress: '123 Main Street City',
      businessAddress: '456 Tech Park City',
      contact: '9876543210',
    },
  ],
  '3': [],
};

export default function MemberViewPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const member = members[params.id];
  const related = relatedMembers[params.id] || [];

  if (!member) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-black mb-4">Member not found</p>
          <Link href="/member/home" className="text-black underline">
            Go back
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full max-w-[390px] mx-auto">
        {/* Header */}
        <div className="bg-black p-4 flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="text-white text-2xl"
          >
            ←
          </button>
          <h1 className="text-white font-bold text-lg">Card Details</h1>
        </div>

        {/* Primary Member Card */}
        <div className="p-4">
          <MemberCard {...member} showViewButton={false} />
        </div>

        {/* Related Members */}
        {related.length > 0 && (
          <div className="px-4 pb-4">
            <h2 className="text-lg font-bold text-black mb-4">Related Members</h2>
            <div className="space-y-4">
              {related.map((relatedMember) => (
                <MemberCard
                  key={relatedMember.id}
                  {...relatedMember}
                  showViewButton={false}
                />
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
