import { User as UserIcon, LogOut } from 'lucide-react';
import { User, Role } from '../types';

interface HeaderProps {
  user: User;
  activeTab: string;
  role: Role;
  onLogout: () => void;
}

export default function Header({ user, activeTab, role, onLogout }: HeaderProps) {
  // Format tab ID back into a beautiful UI title
  const getTabTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'Dashboard';
      case 'coursereg':
        return 'Course registration';
      case 'results':
        return 'Academic results';
      case 'schedule':
        return role === 'Student' ? 'Class schedule' : 'Teaching schedule';
      case 'grades':
        return 'Grade management';
      case 'students':
        return 'Student management';
      case 'courses':
        return 'Course management';
      default:
        return 'SIS Portal';
    }
  };

  const today = new Date();
  const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const formattedDate = today.toLocaleDateString('en-US', options);

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 fixed top-0 right-0 left-64 z-10 select-none">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-bold text-[#242054]">
          {getTabTitle()}
        </h1>
        <span className="text-gray-300">|</span>
        <span className="text-xs text-gray-400 font-medium">{formattedDate}</span>
      </div>

      <div className="flex items-center gap-4">
        {/* User profile Badge */}
        <div className="flex items-center gap-3 bg-[#f8f9fe] py-1.5 pl-3 pr-4 rounded-full border border-gray-100">
          <div className="text-right">
            <p className="text-xs font-bold text-[#242054] mb-0.5">{user.name}</p>
            <p className="text-[10px] text-gray-500 font-semibold">{role === 'Teacher' ? 'Lecturer' : role}</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#7e46c2] flex items-center justify-center text-white">
            <UserIcon size={16} />
          </div>
        </div>

        {/* Quick swap/logout action */}
        <button
          onClick={onLogout}
          title="Sign out / Swap role"
          className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
