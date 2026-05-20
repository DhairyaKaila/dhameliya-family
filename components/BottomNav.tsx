import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface BottomNavProps {
  role: 'member' | 'admin';
}

export default function BottomNav({ role }: BottomNavProps) {
  const pathname = usePathname();

  const memberTabs = [
    { name: 'View', href: '/member/home', icon: '👁️' },
    { name: 'Search', href: '/member/search', icon: '🔍' },
    { name: 'Member', href: '/member/home', icon: '👤' },
  ];

  const adminTabs = [
    { name: 'Search', href: '/admin/search', icon: '🔍' },
    { name: 'View', href: '/admin/view', icon: '👁️' },
    { name: 'Pending', href: '/admin/pending', icon: '⏳' },
  ];

  const tabs = role === 'member' ? memberTabs : adminTabs;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
      <div className="max-w-[390px] mx-auto flex justify-around">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.name}
              href={tab.href}
              className={`flex flex-col items-center px-4 py-2 rounded-xl ${
                isActive ? 'bg-gray-100' : ''
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              <span className="text-xs mt-1">{tab.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
