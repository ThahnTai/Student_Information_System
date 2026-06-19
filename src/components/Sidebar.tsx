import { BookOpen, LayoutDashboard, Calendar, ClipboardList, PenTool, Users, LogOut, Award } from 'lucide-react';
import { Role } from '../types';

interface SidebarProps {
  role: Role;
  username: string;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export default function Sidebar({ role, activeTab, setActiveTab, onLogout }: SidebarProps) {
  // Determine tabs based on role
  const getTabs = () => {
    switch (role) {
      case 'Student':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'coursereg', label: 'Course registration', icon: ClipboardList },
          { id: 'results', label: 'Academic results', icon: Award },
          { id: 'schedule', label: 'Class schedule', icon: Calendar },
        ];
      case 'Teacher':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'grades', label: 'Grade management', icon: PenTool },
          { id: 'schedule', label: 'Teaching schedule', icon: Calendar },
        ];
      case 'Admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'students', label: 'Student management', icon: Users },
          { id: 'courses', label: 'Course management', icon: BookOpen },
        ];
      default:
        return [];
    }
  };

  const tabs = getTabs();

  return (
    <div className="w-64 bg-[#242054] text-white flex flex-col h-screen fixed left-0 top-0 z-20 shadow-xl select-none">
      {/* Brand Header */}
      <div className="p-6 border-b border-[#2e269c] flex items-center gap-3">
        {/* Book Symbol matching Figma Logo style */}
        <div className="bg-gradient-to-tr from-[#6c40b8] to-[#9c79f2] p-2 rounded-xl text-white shadow-md">
          <BookOpen size={24} className="animate-spin-slow" />
        </div>
        <div>
          <h2 className="text-sm font-extrabold tracking-wider uppercase">SIS PORTAL</h2>
          <p className="text-[10px] text-gray-300 opacity-80 whitespace-nowrap">Student information systems</p>
        </div>
      </div>

      {/* Tabs list */}
      <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <p className="text-[10px] font-bold tracking-widest text-[#a8a1ff] uppercase px-3 mb-2 opacity-60">
          MAIN MENU
        </p>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 py-3.5 px-4 rounded-xl text-left font-medium text-sm transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[#7e46c2] text-white shadow-[#6c40b8]/30 shadow-lg font-bold translate-x-1'
                  : 'text-gray-200 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-white' : 'text-gray-300'} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Footer / Logout banner */}
      <div className="p-4 border-t border-[#2e269c]">
        {/* Active role badge */}
        <div className="mb-4 bg-[#1a154d] p-3 rounded-xl flex items-center justify-between border border-[#2e269c]/50">
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">SYSTEM VIEW</p>
            <p className="text-xs font-extrabold text-[#a8a1ff]">{role} Access</p>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-ping"></span>
        </div>

        {/* Logout action */}
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 py-2.5 px-4 rounded-xl text-xs text-red-300 font-semibold uppercase tracking-wider hover:bg-red-500/10 hover:text-red-200 transition-all cursor-pointer"
        >
          <LogOut size={14} />
          <span>Go to login / Logout</span>
        </button>
      </div>
    </div>
  );
}
