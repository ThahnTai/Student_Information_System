import React, { useState } from 'react';
import { User, Course, RecentActivity, AcademicCalendarItem } from '../types';
import { Calendar, Clock, Activity, Send, Plus, Trash } from 'lucide-react';

interface AdminDashboardProps {
  students: User[];
  courses: Course[];
  activities: RecentActivity[];
  activitiesList: RecentActivity[];
  setActivitiesList: React.Dispatch<React.SetStateAction<RecentActivity[]>>;
  calendarList: AcademicCalendarItem[];
  setCalendarList: React.Dispatch<React.SetStateAction<AcademicCalendarItem[]>>;
}

export default function AdminDashboard({
  students,
  courses,
  activitiesList,
  setActivitiesList,
  calendarList,
  setCalendarList,
}: AdminDashboardProps) {

  // New states for adding calendars and activities
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newActivityText, setNewActivityText] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.studentId || '23070477');

  const handleAddCalendarEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;

    const badgeTypes: ('urgent' | 'info' | 'success')[] = ['urgent', 'info', 'success'];
    const randomBadge = badgeTypes[Math.floor(Math.random() * badgeTypes.length)];

    const newItem: AcademicCalendarItem = {
      id: `cal_${Date.now()}`,
      title: newEventTitle,
      badgeType: randomBadge,
    };

    setCalendarList([newItem, ...calendarList]);
    setNewEventTitle('');
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivityText.trim()) return;

    const matchedStudent = students.find((s) => s.studentId === selectedStudentId) || students[0];

    const newAct: RecentActivity = {
      id: `act_${Date.now()}`,
      studentId: selectedStudentId,
      fullName: matchedStudent.name,
      activity: newActivityText,
    };

    setActivitiesList([newAct, ...activitiesList]);
    setNewActivityText('');
  };

  const handleDeleteCalendarEvent = (id: string) => {
    setCalendarList(calendarList.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      
      {/* Upper 4 metrics from mockup images */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Total student</span>
          <p className="text-4xl font-extrabold text-[#242054]">{students.length + 1227}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Active Students</span>
          <p className="text-4xl font-extrabold text-[#242054]">40</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Institutional GPA</span>
          <p className="text-4xl font-extrabold text-[#242054]">3.56</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Pass rate</span>
          <p className="text-4xl font-extrabold text-[#242054]">95%</p>
        </div>
      </div>

      {/* Two columns: Left: Recent Activities | Right: Academic Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column: Recent Activities */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-[#242054] flex items-center gap-2">
              <Activity size={18} className="text-[#a8a1ff]" /> Recent Activities
            </h3>

            {/* Quick Activity Creator */}
            <form onSubmit={handleAddActivity} className="flex gap-2 w-1/2">
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="px-2 py-1 text-xs border border-gray-200 rounded-lg outline-none max-w-[120px] bg-gray-50 focus:bg-white"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.studentId}>
                    {s.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={newActivityText}
                onChange={(e) => setNewActivityText(e.target.value)}
                placeholder="Log activity"
                className="w-full px-3 py-1 text-xs border border-gray-200 rounded-lg outline-none focus:ring-1 focus:ring-purple-400 bg-gray-50"
              />
              <button
                type="submit"
                className="bg-[#cfcded] hover:bg-purple-200 p-1.5 rounded-lg text-purple-800 cursor-pointer text-xs font-extrabold"
              >
                Log
              </button>
            </form>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-[#4c487c] font-bold text-xs uppercase tracking-wider">
                  <th className="pb-3 w-1/4">Student ID</th>
                  <th className="pb-3 w-1/3">Full name</th>
                  <th className="pb-3">Activities</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-xs font-semibold text-slate-700">
                {activitiesList.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-3.5 font-bold text-[#7e46c2] font-mono">{item.studentId}</td>
                    <td className="py-3.5 pl-1 text-[#242054] font-bold">{item.fullName}</td>
                    <td className="py-3.5 text-blue-800">
                      <span className="bg-blue-50/80 px-2.5 py-1 rounded-lg border border-blue-100">{item.activity}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column: Academic Calendar */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <h3 className="text-base font-extrabold text-[#242054] flex items-center gap-2">
                <Calendar size={18} className="text-[#a8a1ff]" /> Academic Calendar
              </h3>
            </div>

            {/* Quick calendar event publisher form */}
            <form onSubmit={handleAddCalendarEvent} className="flex gap-2">
              <input
                type="text"
                value={newEventTitle}
                onChange={(e) => setNewEventTitle(e.target.value)}
                placeholder="New event title..."
                className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg outline-none focus:ring-1 focus:ring-purple-400 bg-gray-50"
              />
              <button
                type="submit"
                className="bg-[#7e46c2] hover:bg-purple-700 text-white p-2 rounded-lg cursor-pointer"
              >
                <Plus size={14} strokeWidth={3} />
              </button>
            </form>

            <div className="space-y-3 pt-2">
              {calendarList.map((item) => {
                const getBadgeColors = (type: string) => {
                  switch (type) {
                    case 'urgent':
                      return 'bg-pink-100 text-pink-800 border-pink-200';
                    case 'info':
                      return 'bg-blue-100 text-blue-800 border-blue-200';
                    default:
                      return 'bg-purple-100 text-purple-800 border-purple-200';
                  }
                };

                return (
                  /* Custom lavender box event from Figma mockup list */
                  <div
                    key={item.id}
                    className={`p-4 rounded-xl border flex items-center justify-between bg-[#fcfbfe] transition-all hover:-translate-y-0.5 hover:shadow-xs ${getBadgeColors(item.badgeType)}`}
                  >
                    <span className="text-xs font-bold leading-tight truncate mr-2">{item.title}</span>
                    <button
                      onClick={() => handleDeleteCalendarEvent(item.id)}
                      className="text-gray-400 hover:text-red-500 opacity-60 hover:opacity-100 p-1 rounded-sm cursor-pointer"
                      title="Remove event"
                    >
                      <Trash size={12} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
