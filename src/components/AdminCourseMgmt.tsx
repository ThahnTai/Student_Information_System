import React, { useState } from 'react';
import { Course } from '../types';
import { Search, Plus, Trash2, Edit3, Save, Info, BookOpen } from 'lucide-react';

interface AdminCourseMgmtProps {
  courses: Course[];
  onAddCourse: (course: Course) => void;
  onDeleteCourse: (courseId: string) => void;
  onUpdateCourse: (course: Course) => void;
}

export default function AdminCourseMgmt({
  courses,
  onAddCourse,
  onDeleteCourse,
  onUpdateCourse,
}: AdminCourseMgmtProps) {
  const [search, setSearch] = useState('');
  
  // Custom dialog panel state
  const [isAdding, setIsAdding] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);

  // Form attributes for adding & editing
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [credits, setCredits] = useState(3);
  const [lecturer, setLecturer] = useState('TS Nguyen Quang Huy');
  const [time, setTime] = useState('T2: 13:00 - 15:00');
  const [room, setRoom] = useState('Room 402');
  const [limit, setLimit] = useState(50);

  // Edit form states
  const [editName, setEditName] = useState('');
  const [editLecturer, setEditLecturer] = useState('');
  const [editCredits, setEditCredits] = useState(3);

  const filtered = courses.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.code.toLowerCase().includes(search.toLowerCase()) ||
    c.lecturer.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !name.trim()) return;

    const newCourse: Course = {
      id: `course_${Date.now()}`,
      code,
      name,
      credits,
      lecturer,
      time,
      room,
      enrolled: 0,
      limit,
      semester: 'Semester 2',
      year: '2025 - 2026',
    };

    onAddCourse(newCourse);
    setIsAdding(false);

    // reset Form
    setCode('');
    setName('');
    setCredits(3);
  };

  const handleStartEdit = (course: Course) => {
    setEditingCourseId(course.id);
    setEditName(course.name);
    setEditLecturer(course.lecturer);
    setEditCredits(course.credits);
  };

  const handleSaveEdit = (course: Course) => {
    onUpdateCourse({
      ...course,
      name: editName,
      lecturer: editLecturer,
      credits: editCredits,
    });
    setEditingCourseId(null);
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      
      {/* Search and control bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl shadow-xs border border-gray-100">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-100 rounded-xl outline-none font-semibold text-xs focus:ring-1 focus:ring-purple-400 placeholder-purple-200"
            placeholder="Search Courses..."
          />
          <Search className="absolute left-3.5 top-2.5 text-purple-300" size={14} />
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="w-full sm:w-auto bg-[#7e46c2] hover:bg-[#6839a3] text-white text-xs font-bold py-2.5 px-6 rounded-full shadow-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus size={14} strokeWidth={3} /> {isAdding ? 'Cancel' : 'Register Course'}
        </button>
      </div>

      {/* Add Course Form view */}
      {isAdding && (
        <form onSubmit={handleAdd} className="bg-[#fcfbfe] border border-purple-200 p-6 rounded-2xl shadow-inner space-y-4 max-w-2xl animate-scale-in">
          <h4 className="text-sm font-extrabold text-[#242054] flex items-center gap-1.5">
            <BookOpen size={16} /> Register University Course
          </h4>

          <div className="grid grid-cols-2 gap-4 text-xs font-bold text-slate-800">
            <div>
              <label className="block mb-2 text-[#242054]">Course Code (e.g. INS350300)</label>
              <input
                type="text"
                placeholder="INS350300"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-[#242054]">Course Name</label>
              <input
                type="text"
                placeholder="Data structure and algorithms"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-[#eae6f7] rounded-lg outline-none bg-white font-semibold"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-[#242054]">Credits Allocation</label>
              <input
                type="number"
                min="1"
                max="6"
                value={credits}
                onChange={(e) => setCredits(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-[#242054]">Class limit (Maximum capacity)</label>
              <input
                type="number"
                min="10"
                max="100"
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-[#242054]">Assigned Lecturer</label>
              <input
                type="text"
                placeholder="TS Nguyen Quang Huy"
                value={lecturer}
                onChange={(e) => setLecturer(e.target.value)}
                className="w-full px-3 py-2 border border-[#eae6f7] rounded-lg outline-none bg-white font-semibold"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-[#242054]">Weekly Timetable Slot</label>
              <input
                type="text"
                placeholder="T2: 13:00 - 15:00"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold"
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 text-xs font-bold pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-100"
            >
              Close
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#7e46c2] text-white rounded-lg hover:bg-purple-700"
            >
              Create Course
            </button>
          </div>
        </form>
      )}

      {/* Courses List - semester header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-[#242054] border-b border-gray-100 pb-3">
          Semester 1 academic year 2023 - 2024
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-[#4c487c] font-bold text-xs uppercase tracking-wider">
                <th className="pb-3.5 w-1/6">Course code</th>
                <th className="pb-3.5 w-1/3">Code name</th>
                <th className="pb-3.5 text-center w-24">Credits</th>
                <th className="pb-3.5 w-1/4 pl-4">Lecturer</th>
                <th className="pb-3.5 text-center w-28">Enrollment</th>
                <th className="pb-3.5 text-center w-40">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-xs font-semibold text-slate-700">
              {filtered.map((course) => {
                const isEditing = editingCourseId === course.id;
                return (
                  <tr key={course.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 text-[#242054] font-bold">{course.code}</td>
                    
                    {/* Editable Name */}
                    <td className="py-4">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="px-2 py-1 text-xs border border-[#7e46c2] rounded-lg outline-none bg-white font-bold w-full"
                        />
                      ) : (
                        <span className="text-blue-800">{course.name}</span>
                      )}
                    </td>

                    {/* Editable Credits */}
                    <td className="py-4 text-center font-mono">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editCredits}
                          onChange={(e) => setEditCredits(Number(e.target.value))}
                          className="px-2 py-1 text-xs border border-[#7e46c2] rounded-lg outline-none bg-white font-bold w-16 text-center"
                        />
                      ) : (
                        <span>{course.credits}</span>
                      )}
                    </td>

                    {/* Editable Lecturer */}
                    <td className="py-4 pl-4 text-emerald-800">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editLecturer}
                          onChange={(e) => setEditLecturer(e.target.value)}
                          className="px-2 py-1 text-xs border border-[#7e46c2] rounded-lg outline-none bg-white font-bold w-full"
                        />
                      ) : (
                        <span>{course.lecturer}</span>
                      )}
                    </td>

                    <td className="py-4 text-center font-mono">
                      <span className="bg-purple-50 text-purple-900 border border-purple-100 px-2 py-1 rounded text-2s font-bold">
                        {course.enrolled}/{course.limit}
                      </span>
                    </td>

                    <td className="py-4 text-center">
                      <div className="flex justify-center gap-1.5">
                        {isEditing ? (
                          <button
                            onClick={() => handleSaveEdit(course)}
                            className="bg-emerald-500 hover:bg-emerald-600 text-white p-1 rounded-md cursor-pointer flex items-center justify-center w-8 h-8"
                            title="Save"
                          >
                            <Save size={12} strokeWidth={3} />
                          </button>
                        ) : (
                          /* Edit pill badge from Image 13 */
                          <button
                            onClick={() => handleStartEdit(course)}
                            className="bg-[#eeeaf5] hover:bg-purple-200 text-[#4c1f96] px-3.5 py-1 rounded-full text-[10px] font-extrabold cursor-pointer flex items-center gap-1"
                            title="Edit Details"
                          >
                            <Edit3 size={11} /> Edit
                          </button>
                        )}

                        <button
                          onClick={() => onDeleteCourse(course.id)}
                          className="bg-[#fae6e8] hover:bg-red-200 text-[#b51421] px-3.5 py-1 rounded-full text-[10px] font-extrabold cursor-pointer flex items-center gap-1"
                          title="Delete Course from Registry"
                        >
                          <Trash2 size={11} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
