import { User, Course, StudentGrade } from '../types';
import { Award, BookOpen, Layers, Milestone } from 'lucide-react';

interface StudentDashboardProps {
  student: User;
  courses: Course[];
  grades: StudentGrade[];
}

export default function StudentDashboard({ student, courses, grades }: StudentDashboardProps) {
  // Find current active courses is those in grades representing current active semester (Semester 2 2025 - 2026)
  const activeSemesterGrades = grades.filter((g) => g.studentId === student.studentId);

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Welcome Banner */}
      <div className="bg-[#cfcded] rounded-3xl p-8 text-[#242054] shadow-sm relative overflow-hidden flex flex-col justify-center min-h-[160px] border border-purple-100">
        <div className="absolute right-10 bottom-0 opacity-10 pointer-events-none">
          <BookOpen size={180} className="transform rotate-12" />
        </div>
        <p className="text-sm font-semibold text-[#5a5494] mb-1">Welcome,</p>
        <h2 className="text-3xl font-extrabold tracking-tight mb-3 text-[#242054]">
          {student.name}
        </h2>
        <div className="flex items-center gap-2 text-xs font-bold text-[#5a5494]">
          <span>Student ID: {student.studentId}</span>
          <span>&bull;</span>
          <span>Semester 2 / Academic year 2025 - 2026</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Accumulated credits */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider">Accumulated credits</span>
              <Layers size={18} className="text-[#a8a1ff]" />
            </div>
            <p className="text-3xl font-extrabold text-[#242054] mb-1">{student.accumulatedCredits}</p>
          </div>
          <p className="text-2s text-gray-400 font-semibold">{student.accumulatedCredits}/130 Credits</p>
        </div>

        {/* Cumulative GPA */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider">Cumulative GPA</span>
              <Award size={18} className="text-[#a8a1ff]" />
            </div>
            <p className="text-3xl font-extrabold text-[#242054] mb-1">{student.cumulativeGpa}</p>
          </div>
          <p className="text-2s text-gray-400 font-semibold">Classification: {student.classification}</p>
        </div>

        {/* Current courses */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider">Current courses</span>
              <BookOpen size={18} className="text-[#a8a1ff]" />
            </div>
            <p className="text-3xl font-extrabold text-[#242054] mb-1">
              {activeSemesterGrades.length || student.currentCoursesCount}
            </p>
          </div>
          <p className="text-2s text-gray-400 font-semibold">Semester 2/2025 - 2026</p>
        </div>

        {/* Scholarship */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider">Scholarship</span>
              <Milestone size={18} className="text-[#a8a1ff]" />
            </div>
            <p className="text-3xl font-[#242054] font-extrabold text-[#242054] mb-1">{student.scholarshipGrade}</p>
          </div>
          <p className="text-2s text-gray-400 font-semibold">Previous semester</p>
        </div>
      </div>

      {/* Current enrolled course list */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-base font-extrabold text-[#242054] mb-4">
          Current enrolled course
        </h3>
        
        {activeSemesterGrades.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-sm font-medium text-gray-400 mb-2">No courses enrolled yet for this semester.</p>
            <p className="text-xs text-gray-300">Go to Course Registration to add some classes!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-[#4c487c] font-bold text-xs">
                  <th className="pb-3 font-bold uppercase tracking-wider">Course code</th>
                  <th className="pb-3 font-bold uppercase tracking-wider">Code name</th>
                  <th className="pb-3 font-bold uppercase tracking-wider">Lecturer</th>
                  <th className="pb-3 font-bold uppercase tracking-wider text-center">Midterm score</th>
                  <th className="pb-3 font-bold uppercase tracking-wider text-center">Final score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-sm font-medium text-slate-700">
                {activeSemesterGrades.map((grade, index) => {
                  // Find lecturer details
                  const courseDetail = courses.find(c => c.code === grade.courseCode);
                  return (
                    <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-4 font-bold text-[#242054]">{grade.courseCode}</td>
                      <td className="py-4 text-blue-800">{grade.courseName}</td>
                      <td className="py-4 text-[#55508a]">{courseDetail?.lecturer || 'Ta Dinh Quy'}</td>
                      <td className="py-4 font-bold text-[#242054] text-center">
                        <span className="bg-[#f0edf9] text-[#242054] px-2.5 py-1 rounded-lg text-xs font-bold">
                          {grade.midterm ?? '-'}
                        </span>
                      </td>
                      <td className="py-4 font-bold text-[#242054] text-center">
                        <span className="bg-[#f0edf9] text-[#242054] px-2.5 py-1 rounded-lg text-xs font-bold">
                          {grade.final ?? '-'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
