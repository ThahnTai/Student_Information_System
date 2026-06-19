import React, { useState } from 'react';
import { User } from '../types';
import { Plus, Trash2, Search, UserCheck } from 'lucide-react';

interface AdminStudentMgmtProps {
  students: User[];
  onAddStudent: (student: User) => void;
  onDeleteStudent: (studentId: string) => void;
}

export default function AdminStudentMgmt({ students, onAddStudent, onDeleteStudent }: AdminStudentMgmtProps) {
  const [search, setSearch] = useState('');
  
  // States for the add form
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [stId, setStId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [classification, setClassification] = useState('Very good');
  const [gpa, setGpa] = useState('3.50');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stId.trim() || !name.trim() || !email.trim()) return;

    const newStudent: User = {
      id: `std_${Date.now()}`,
      studentId: stId,
      name,
      email,
      role: 'Student',
      classification,
      accumulatedCredits: 0,
      totalCreditsLimit: 130,
      cumulativeGpa: Number(gpa) || 3.50,
      currentCoursesCount: 0,
      scholarshipGrade: 'None'
    };

    onAddStudent(newStudent);
    setIsFormOpen(false);
    
    // reset
    setStId('');
    setName('');
    setEmail('');
  };

  const filtered = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.studentId?.includes(search) || 
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in select-none">
      
      {/* 3 KPIs from Image 8 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <span className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2 block">Total student</span>
          <p className="text-4xl font-extrabold text-[#242054]">{students.length + 1227}</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <span className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2 block">Active Students</span>
          <p className="text-4xl font-extrabold text-[#242054]">{students.length}</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <span className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2 block">Average GPA</span>
          <p className="text-4xl font-extrabold text-[#242054]">3.56</p>
        </div>
      </div>

      {/* Control bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl shadow-xs border border-gray-100">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-100 rounded-xl outline-none font-semibold text-xs focus:ring-1 focus:ring-purple-400 placeholder-purple-200"
            placeholder="Search student ID, name..."
          />
          <Search className="absolute left-3.5 top-2.5 text-purple-300" size={14} />
        </div>

        <button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="w-full sm:w-auto bg-[#7e46c2] hover:bg-[#6839a3] text-white text-xs font-bold py-2.5 px-6 rounded-full shadow-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus size={14} strokeWidth={3} /> {isFormOpen ? 'Cancel' : 'Add student'}
        </button>
      </div>

      {/* Add student form panel */}
      {isFormOpen && (
        <form onSubmit={handleAdd} className="bg-[#fcfbfe] border border-purple-200 p-6 rounded-2xl shadow-inner space-y-4 max-w-2xl animate-scale-in">
          <h4 className="text-sm font-extrabold text-[#242054] flex items-center gap-1.5">
            <UserCheck size={16} /> Register New Student
          </h4>

          <div className="grid grid-cols-2 gap-4 text-xs font-bold text-slate-800">
            <div>
              <label className="block mb-2 text-[#242054]">Student ID (e.g. 23070478)</label>
              <input
                type="text"
                placeholder="23070478"
                value={stId}
                onChange={(e) => setStId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-[#242054]">Full Name</label>
              <input
                type="text"
                placeholder="Nguyen Van A"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-[#242054]">Academic Email</label>
              <input
                type="email"
                placeholder="anv@students.sis.edu.vn"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-[#242054]">Initial GPA</label>
              <input
                type="number"
                step="0.01"
                min="0.0"
                max="4.0"
                placeholder="3.50"
                value={gpa}
                onChange={(e) => setGpa(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold"
              />
            </div>
            <div className="col-span-2">
              <label className="block mb-2 text-[#242054]">Classification</label>
              <select
                value={classification}
                onChange={(e) => setClassification(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold"
              >
                <option value="Excellent">Excellent (GPA &ge; 3.6)</option>
                <option value="Very good">Very good (GPA &ge; 3.2)</option>
                <option value="Good">Good (GPA &ge; 2.5)</option>
                <option value="Satisfactory">Satisfactory</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 text-xs font-bold pt-2">
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="px-4 py-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-100"
            >
              Close
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#7e46c2] text-white rounded-lg hover:bg-purple-700"
            >
              Submit Registration
            </button>
          </div>
        </form>
      )}

      {/* Student List table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-base font-extrabold text-[#242054] mb-4">
          Registered Student Directory
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-[#4c487c] font-bold text-xs uppercase tracking-wider">
                <th className="pb-3 text-center">Student ID</th>
                <th className="pb-3 pl-4">Full name</th>
                <th className="pb-3">Academic Email</th>
                <th className="pb-3 text-center">GPA</th>
                <th className="pb-3 text-center">Classification</th>
                <th className="pb-3 text-center">Standing status</th>
                <th className="pb-3 text-center w-20">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-xs font-semibold text-slate-700">
              {filtered.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-3 text-center text-purple-800 font-mono font-bold">{student.studentId}</td>
                  <td className="py-3 pl-4 text-[#242054] font-bold">{student.name}</td>
                  <td className="py-3 text-gray-500 font-medium">{student.email}</td>
                  <td className="py-3 text-center font-mono text-[#242054] font-extrabold">{student.cumulativeGpa}</td>
                  <td className="py-3 text-center text-purple-700 font-semibold">{student.classification}</td>
                  <td className="py-3 text-center">
                    <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-emerald-150">
                      Active
                    </span>
                  </td>
                  <td className="py-3 text-center">
                    {/* Delete button mirroring mockup style */}
                    <button
                      onClick={() => onDeleteStudent(student.id)}
                      className="bg-pink-100 hover:bg-pink-200 text-pink-700 px-3 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-1 cursor-pointer mx-auto"
                      title="Deactivate / Delete"
                    >
                      <Trash2 size={11} /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
