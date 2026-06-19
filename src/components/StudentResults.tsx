import { User, StudentGrade, Course } from '../types';
import { Award, Book, ShieldAlert, GraduationCap, CheckCircle2 } from 'lucide-react';

interface StudentResultsProps {
  student: User;
  grades: StudentGrade[];
  courses: Course[];
}

export default function StudentResults({ student, grades, courses }: StudentResultsProps) {
  // Find current active student's scores
  const studentGrades = grades.filter((g) => g.studentId === student.studentId);

  // Calculate cumulative standing description based on GPA
  const getStanding = (gpa: number) => {
    if (gpa >= 3.6) return 'Excellent';
    if (gpa >= 3.2) return 'Very good';
    if (gpa >= 2.5) return 'Good';
    return 'Satisfactory';
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Three Core summary columns from image */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Cumulative GPA Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between h-40">
          <div>
            <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider mb-2 block">
              Cumulative GPA
            </span>
            <p className="text-4xl font-extrabold text-[#242054] mb-1">
              {student.cumulativeGpa}
            </p>
          </div>
          <p className="text-xs text-gray-400 font-bold">{student.cumulativeGpa}/4.00 Scale</p>
        </div>

        {/* Accumulated credits Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between h-40">
          <div>
            <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider mb-2 block">
              Accumulated credits
            </span>
            <p className="text-4xl font-extrabold text-[#242054] mb-1">
              {student.accumulatedCredits}
            </p>
          </div>
          <p className="text-xs text-gray-400 font-bold">{student.accumulatedCredits}/130 Credits</p>
        </div>

        {/* Accumulated standing Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between h-40">
          <div>
            <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider mb-2 block">
              Accumulated standing
            </span>
            <p className="text-4xl font-extrabold text-[#242054] mb-1">
              {getStanding(student.cumulativeGpa || 3.62)}
            </p>
          </div>
          <p className="text-xs text-xs font-bold text-emerald-500 flex items-center gap-1">
            <CheckCircle2 size={12} /> Eligible for high honors
          </p>
        </div>
      </div>

      {/* Classroom transcript list table block */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-extrabold text-[#242054]">
              Official Academic Transcript
            </h3>
            <p className="text-xs text-gray-400 mt-1 font-semibold">Listing all recorded classes, term structures, and letter assessments</p>
          </div>
          <span className="bg-purple-100 text-purple-800 text-[10px] font-extrabold tracking-wider uppercase py-1 px-3.5 rounded-full select-none">
            Verified by Administration
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-[#4c487c] font-bold text-xs uppercase tracking-wider">
                <th className="pb-3.5">Course Code</th>
                <th className="pb-3.5">Subject Name</th>
                <th className="pb-3.5 text-center">Attendance</th>
                <th className="pb-3.5 text-center">Midterm</th>
                <th className="pb-3.5 text-center">Final Exam</th>
                <th className="pb-3.5 text-center">Total Grade</th>
                <th className="pb-3.5 text-center">Letter Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm font-semibold text-slate-700">
              {studentGrades.map((grade, index) => {
                const getLetterBadgeStyle = (letter: string) => {
                  if (letter.startsWith('A')) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
                  if (letter.startsWith('B')) return 'bg-blue-50 text-blue-700 border-blue-200';
                  if (letter.startsWith('C')) return 'bg-amber-50 text-amber-700 border-amber-200';
                  return 'bg-rose-50 text-rose-700 border-rose-200';
                };

                return (
                  <tr key={index} className="hover:bg-gray-50/30 transition-colors">
                    <td className="py-4 font-bold text-[#242054]">{grade.courseCode}</td>
                    <td className="py-4 text-[#55508a]">{grade.courseName}</td>
                    <td className="py-4 text-center font-mono font-bold text-slate-600">{grade.attendance}</td>
                    <td className="py-4 text-center font-mono font-bold text-slate-600">{grade.midterm}</td>
                    <td className="py-4 text-center font-mono font-bold text-slate-600">{grade.final}</td>
                    <td className="py-4 text-center font-mono font-bold text-[#242054]">{grade.totalGrade.toFixed(1)}</td>
                    <td className="py-4 text-center">
                      <span className={`inline-block w-8 py-0.5 border rounded-lg text-xs font-bold text-center ${getLetterBadgeStyle(grade.letterGrade)}`}>
                        {grade.letterGrade}
                      </span>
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
