import Link from 'next/link';
import Avatar from './Avatar';
import InfoRow from './InfoRow';

interface MemberCardProps {
  id: string;
  name: string;
  relation: string;
  maritalStatus: string;
  dob: string;
  education: string;
  mother: string;
  business: string;
  homeAddress: string;
  businessAddress: string;
  contact: string;
  showViewButton?: boolean;
  showEditDelete?: boolean;
  isMain?: boolean;
  showApproveReject?: boolean;
  isPending?: boolean;
  onApprove?: () => void;
  onReject?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  viewUrl?: string;
}

export default function MemberCard({
  id,
  name,
  relation,
  maritalStatus,
  dob,
  education,
  mother,
  business,
  homeAddress,
  businessAddress,
  contact,
  showViewButton = true,
  showEditDelete = false,
  isMain = false,
  showApproveReject = false,
  isPending = false,
  onApprove,
  onReject,
  onEdit,
  onDelete,
  viewUrl,
}: MemberCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden mb-4 shadow-sm">
      {/* Black Header Section */}
      <div className="bg-black p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar name={name} />
            <div>
              <h3 className="text-white font-bold text-lg">{name}</h3>
              <div className="flex items-center gap-2">
                <p className="text-gray-400 text-sm">{relation}</p>
                {isMain && (
                  <span className="bg-[#4F46E5] text-white text-xs px-2 py-0.5 rounded font-medium">
                    Main
                  </span>
                )}
              </div>
            </div>
          </div>
          {isPending && (
            <span className="bg-orange-500 text-white text-xs px-3 py-1 rounded-full font-medium">
              Pending
            </span>
          )}
          {!isPending && (
            <span className="bg-gray-700 text-white text-xs px-3 py-1 rounded-full font-medium">
              {maritalStatus}
            </span>
          )}
        </div>
      </div>

      {/* White Body Section */}
      <div className="p-4">
        <InfoRow icon="🎂" label="Date of Birth" value={dob} />
        <InfoRow icon="🎓" label="Education" value={education} />
        <InfoRow icon="👤" label="Mother First Name" value={mother} />
        <InfoRow icon="💼" label="Business" value={business} />
        <InfoRow icon="🏠" label="Home Address" value={homeAddress} />
        <InfoRow icon="🏢" label="Business Address" value={businessAddress} />
        <InfoRow icon="📞" label="Contact Number" value={contact} />

        {showViewButton && (
          <Link
            href={viewUrl || `/member/view/${id}`}
            className="block w-full bg-black text-white text-center py-3 rounded-full font-bold mt-4"
          >
            View
          </Link>
        )}

        {showEditDelete && (
          <div className="flex gap-3 mt-4">
            <button
              onClick={onEdit}
              className="flex-1 bg-black text-white py-3 rounded-full font-bold cursor-pointer"
            >
              Edit
            </button>
            <button
              onClick={onDelete}
              className="flex-1 bg-red-600 text-white py-3 rounded-full font-bold cursor-pointer"
            >
              Delete
            </button>
          </div>
        )}

        {showApproveReject && (
          <div className="flex gap-3 mt-4">
            <button
              onClick={onApprove}
              className="flex-1 bg-green-600 text-white py-3 rounded-full font-bold"
            >
              Approve
            </button>
            <button
              onClick={onReject}
              className="flex-1 bg-red-600 text-white py-3 rounded-full font-bold"
            >
              Reject
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
