import React, { useState } from 'react';
import { Role } from '../types';
import { User, Shield, GraduationCap, Users } from 'lucide-react';

interface LoginProps {
  onLogin: (role: Role, userId: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [selectedRole, setSelectedRole] = useState<Role>('Student');
  const [userId, setUserId] = useState('23070477');
  const [password, setPassword] = useState('••••••••');

  const handleRoleChange = (role: Role) => {
    setSelectedRole(role);
    if (role === 'Student') {
      setUserId('23070477');
    } else if (role === 'Teacher') {
      setUserId('teacher_01');
    } else {
      setUserId('admin_01');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedRole, userId);
  };

  return (
    <div className="min-h-screen bg-[#14123c] flex flex-col items-center justify-center p-6 text-white font-sans animate-fade-in relative overflow-hidden">
      {/* Decorative gradient glowing circles */}
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-[#6c40b8] opacity-20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-[#1e148a] opacity-30 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Flower Logo Symbol */}
      <div className="flex flex-col items-center mb-8 z-10">
        <div className="relative w-20 h-20 mb-3 flex items-center justify-center animate-pulse">
          {/* Custom vector flower star resembling the Knowledge logo */}
          <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current text-blue-300" strokeWidth="2.5">
            {/* Compass rose/flower petals */}
            <path d="M50 10 C50 10, 42 35, 50 50 C58 35, 50 10, 50 10 Z" className="fill-[#90caf9] text-opacity-80" />
            <path d="M50 90 C50 90, 42 65, 50 50 C58 65, 50 90, 50 90 Z" className="fill-[#64b5f6]" />
            <path d="M10 50 C10 50, 35 42, 50 50 C35 58, 10 50, 10 50 Z" className="fill-[#42a5f5]" />
            <path d="M90 50 C90 50, 65 42, 50 50 C65 58, 90 50, 90 50 Z" className="fill-[#2196f3]" />
            {/* Diagonal petals */}
            <path d="M21.7 21.7 C21.7 21.7, 32 39, 50 50 C32 28, 21.7 21.7, 21.7 21.7 Z" className="fill-[#1e88e5]" />
            <path d="M78.3 78.3 C78.3 78.3, 68 61, 50 50 C68 72, 78.3 78.3, 78.3 78.3 Z" className="fill-[#1976d2]" />
            <path d="M78.3 21.7 C78.3 21.7, 61 32, 50 50 C72 32, 78.3 21.7, 78.3 21.7 Z" className="fill-[#1565c0]" />
            <path d="M21.7 78.3 C21.7 78.3, 39 68, 50 50 C28 68, 21.7 78.3, 21.7 78.3 Z" className="fill-[#0d47a1]" />
            {/* Center ring */}
            <circle cx="50" cy="50" r="6" className="fill-[#e3f2fd]" />
          </svg>
        </div>
        <span className="text-xs uppercase tracking-[0.4em] font-semibold text-blue-200">KNOWLEDGE</span>
      </div>

      {/* Main Titles */}
      <div className="text-center mb-8 z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide uppercase mb-2">
          SIS PORTAL
        </h1>
        <p className="text-lg text-blue-100 opacity-80 font-normal">
          Student information systems
        </p>
      </div>

      {/* Login Card */}
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full text-[#242054] z-10 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Row components for selecting user tier */}
          <div className="grid grid-cols-3 gap-3">
            {/* Admin option Button */}
            <button
              type="button"
              onClick={() => handleRoleChange('Admin')}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-200 border-2 cursor-pointer ${
                selectedRole === 'Admin'
                  ? 'border-[#7e46c2] bg-[#e1daf5] scale-105'
                  : 'border-transparent bg-[#f1f0f8] hover:bg-gray-100'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-[#10b981] flex items-center justify-center mb-2 shadow-sm text-white">
                <Shield size={20} />
              </div>
              <span className="text-xs font-semibold text-[#242054]">Admin</span>
            </button>

            {/* Teacher option Button */}
            <button
              type="button"
              onClick={() => handleRoleChange('Teacher')}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-200 border-2 cursor-pointer ${
                selectedRole === 'Teacher'
                  ? 'border-[#7e46c2] bg-[#e1daf5] scale-105'
                  : 'border-transparent bg-[#f1f0f8] hover:bg-gray-100'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-[#10b981] flex items-center justify-center mb-2 shadow-sm text-white">
                <Users size={20} />
              </div>
              <span className="text-xs font-semibold text-[#242054]">Teacher</span>
            </button>

            {/* Student option Button */}
            <button
              type="button"
              onClick={() => handleRoleChange('Student')}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-200 border-2 cursor-pointer ${
                selectedRole === 'Student'
                  ? 'border-[#7e46c2] bg-[#e1daf5] scale-105'
                  : 'border-transparent bg-[#f1f0f8] hover:bg-gray-100'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-[#10b981] flex items-center justify-center mb-2 shadow-sm text-white">
                <GraduationCap size={20} />
              </div>
              <span className="text-xs font-semibold text-[#242054]">Student</span>
            </button>
          </div>

          <div className="border-t border-gray-100 my-4"></div>

          {/* User inputs */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-[#242054] mb-2">
                Email / ID user
              </label>
              <input
                type="text"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white text-[#242054] font-medium focus:ring-2 focus:ring-[#7e46c2] focus:border-transparent outline-none transition-all placeholder-gray-400"
                placeholder="Enter email or student ID"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#242054] mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white text-[#242054] font-medium focus:ring-2 focus:ring-[#7e46c2] focus:border-transparent outline-none transition-all placeholder-gray-400"
                placeholder="Password"
                required
              />
            </div>
          </div>

          {/* Interactive hints */}
          <div className="bg-[#f5f3ff] p-3 rounded-xl border border-purple-100 text-xs text-purple-700 font-medium">
            💡 For demo evaluation, you can enter any ID. Selecting above cards fills correct default values!
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#1a1575] text-white py-3 px-6 rounded-full font-bold text-center tracking-wide shadow-md transition-all duration-200 cursor-pointer hover:bg-[#2e269c] active:translate-y-[1px]"
          >
            Log in
          </button>
        </form>
      </div>

      <div className="mt-8 text-xs text-blue-200 opacity-60 text-center select-none">
        SIS Portal &bull; Design verified &copy; {new Date().getFullYear()} Active Academic Systems
      </div>
    </div>
  );
}
