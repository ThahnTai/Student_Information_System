import { Course, StudentGrade } from '../types';
import { Award, BookOpen, Layers, Users } from 'lucide-react';

interface TeacherDashboardProps {
  courses: Course[];
  grades: StudentGrade[];
}

export default function TeacherDashboard({ courses, grades }: TeacherDashboardProps) {
  // Lecturer Stats
  const teacherCourses = courses.filter((c) => c.lecturer.includes('Huy') || c.lecturer.includes('Quy'));
  
  // Total students enrolled in teacher's classes
  const totalStudentsEnrolled = teacherCourses.reduce((sum, c) => sum + c.enrolled, 0);

  // Calculate teacher's class average grade
  const teacherCourseCodes = teacherCourses.map(c => c.code);
  const teacherGrades = grades.filter((g) => teacherCourseCodes.includes(g.courseCode));
  const avgGrade = teacherGrades.length > 0 
    ? (teacherGrades.reduce((sum, g) => sum + g.totalGrade, 0) / teacherGrades.length).toFixed(1)
    : '7.8';

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Welcome banner */}
      <div className="bg-[#cfcded] rounded-3xl p-8 text-[#242054] shadow-sm relative overflow-hidden flex flex-col justify-center min-h-[160px] border border-purple-150">
        <div className="absolute right-10 bottom-0 opacity-10 pointer-events-none">
          <Layers size={180} className="transform rotate-12" />
        </div>
        <p className="text-sm font-semibold text-[#5a5494] mb-1">Welcome,</p>
        <h2 className="text-3xl font-extrabold tracking-tight mb-3 text-[#242054]">
          Lecturer
        </h2>
        <div className="flex items-center gap-2 text-xs font-bold text-[#5a5494]">
          <span>Semester 2 / Academic year 2025 - 2026</span>
        </div>
      </div>

      {/* KPI stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Current classes stats */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider mb-2 block">Current classes</span>
          <p className="text-4xl font-extrabold text-[#242054]">{teacherCourses.length || 5}</p>
        </div>

        {/* Student enrolled count */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider mb-2 block">Student</span>
          <p className="text-4xl font-extrabold text-[#242054]">{totalStudentsEnrolled || 187}</p>
        </div>

        {/* Average grade stats */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider mb-2 block">Average grade</span>
          <p className="text-4xl font-extrabold text-[#242054]">{avgGrade}</p>
        </div>

        {/* Leftover ungraded workload */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[#242054]/5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider mb-2 block">Ungraded assignments</span>
          <p className="text-4xl font-extrabold text-[#242054]">23</p>
        </div>
      </div>

      {/* Table grid listing assigned classes */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-base font-extrabold text-[#242054] mb-5">
          Assigned classes
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-[#4c487c] font-bold text-xs">
                <th className="pb-3 uppercase tracking-wider">Course</th>
                <th className="pb-3 uppercase tracking-wider">Class</th>
                <th className="pb-3 uppercase tracking-wider text-center">Student</th>
                <th className="pb-3 uppercase tracking-wider">Teaching schedule</th>
                <th className="pb-3 uppercase tracking-wider text-center">Room</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm font-semibold text-slate-700">
              {teacherCourses.map((course, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 text-[#242054] font-extrabold">{course.name}</td>
                  <td className="py-4 text-purple-800 font-mono text-xs">{course.code}</td>
                  <td className="py-4 text-center font-bold text-[#242054]">{course.enrolled}</td>
                  <td className="py-4 text-[#55508a]">{course.time || 'Monday 1:00 PM - 3:30 PM'}</td>
                  <td className="py-4 text-center font-bold text-gray-500">{course.room.replace('Room ', '') || '404'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
