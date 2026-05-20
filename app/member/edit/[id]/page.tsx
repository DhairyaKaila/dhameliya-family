'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect, use } from 'react';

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

export default function EditMemberPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const member = members[id];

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

  useEffect(() => {
    if (member) {
      setFormData(member);
    }
  }, [member]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Member updated:', formData);
    router.push('/member/home');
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

  if (!member) {
    return (
      <div className="min-h-screen bg-[#F5F6FA] flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-[#1A1A2E] mb-4">Member not found</p>
          <button
            onClick={() => router.push('/member/home')}
            className="text-[#4F46E5] underline"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F6FA] flex items-center justify-center p-4">
      <div className="w-full max-w-[480px] mx-auto bg-white rounded-2xl p-6 shadow-sm">
        <div className="mb-6">
          <h1 className="text-[28px] font-bold text-[#1A1A2E] mt-2">Edit Member</h1>
          <p className="text-[#6B7280] text-[14px]">Update family member detail</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-12 mt-6">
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

          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Relation with Main Person</label>
            <input
              type="text"
              value={formData.relation}
              onChange={(e) => setFormData({ ...formData, relation: e.target.value })}
              onFocus={handleFocus}
              onClick={handleClick}
              className="w-full h-[52px] border-2 border-[#E0E3EB] rounded-[10px] pl-8 text-[#1A1A2E] focus:border-[#4F46E5] focus:outline-none focus:shadow-[0_0_0_3px_rgba(79,70,229,0.15)]"
              required
            />
          </div>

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
            </div>
          </div>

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

          <div className="pt-4">
            <label className="block text-[18px] font-bold text-[#374151] mb-4">Marital Status</label>
            <select
              value={formData.maritalStatus}
              onChange={(e) => setFormData({ ...formData, maritalStatus: e.target.value })}
              className="w-full h-[52px] border-2 border-[#E0E3EB] rounded-[10px] pl-8 text-[#1A1A2E] focus:border-[#4F46E5] focus:outline-none focus:shadow-[0_0_0_3px_rgba(79,70,229,0.15)] bg-white"
              required
            >
              <option value="Married">Married</option>
              <option value="Unmarried">Unmarried</option>
            </select>
          </div>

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

          <div style={{ marginTop: '34px', marginBottom: '12px' }}>
            <button
              type="submit"
              className="w-full h-[56px] bg-black text-white text-[18px] font-bold rounded-[14px] hover:bg-gray-900 hover:scale-[1.01] transition-all duration-200 flex items-center justify-center"
              style={{ marginBottom: '32px' }}
            >
              Update
            </button>

            <button
              type="button"
              onClick={() => router.push('/member/home')}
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
