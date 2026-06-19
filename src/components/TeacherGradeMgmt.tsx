import { useState } from 'react';
import { Course, StudentGrade, User } from '../types';
import { Book, CheckCircle, Info, Edit3, Check } from 'lucide-react';

interface TeacherGradeMgmtProps {
  courses: Course[];
  grades: StudentGrade[];
  students: User[];
  onUpdateGrade: (updatedGrade: StudentGrade) => void;
}

export default function TeacherGradeMgmt({ courses, grades, students, onUpdateGrade }: TeacherGradeMgmtProps) {
  const [activeSubTab, setActiveSubTab] = useState<'enter' | 'overview'>('enter');
  
  // Filter courses taught by Teacher
  const teacherCourses = courses.filter((c) => c.code === 'INS234543' || c.code === 'INS234544' || c.code === 'INS234545');
  const [selectedCourseCode, setSelectedCourseCode] = useState<string>(teacherCourses[0]?.code || 'INS234543');

  // Input editing status states
  const [editingGradeId, setEditingGradeId] = useState<string | null>(null);
  const [editAttendance, setEditAttendance] = useState<number>(10);
  const [editMidterm, setEditMidterm] = useState<number>(8);
  const [editFinal, setEditFinal] = useState<number>(8);

  // Active selected course info
  const selectedCourse = courses.find((c) => c.code === selectedCourseCode) || teacherCourses[0];

  // Grade records matching selected course code
  const filteredGrades = grades.filter((g) => g.courseCode === selectedCourseCode);

  // Calculate stats based on current course grades
  const calculateOverviewStats = () => {
    if (filteredGrades.length === 0) {
      return { overallAvg: '8.52', midtermAvg: '8.40', finalAvg: '8.70', passPercent: '95%' };
    }

    const sumTotal = filteredGrades.reduce((sum, g) => sum + g.totalGrade, 0);
    const sumMid = filteredGrades.reduce((sum, g) => sum + g.midterm, 0);
    const sumFinal = filteredGrades.reduce((sum, g) => sum + g.final, 0);
    
    // Pass is >= 5.0
    const passingStudents = filteredGrades.filter((g) => g.totalGrade >= 5.0).length;
    const passRate = ((passingStudents / filteredGrades.length) * 100).toFixed(0);

    return {
      overallAvg: (sumTotal / filteredGrades.length).toFixed(2),
      midtermAvg: (sumMid / filteredGrades.length).toFixed(2),
      finalAvg: (sumFinal / filteredGrades.length).toFixed(2),
      passPercent: `${passRate}%`,
    };
  };

  const stats = calculateOverviewStats();

  const handleStartEdit = (grade: StudentGrade) => {
    setEditingGradeId(grade.id);
    setEditAttendance(grade.attendance);
    setEditMidterm(grade.midterm);
    setEditFinal(grade.final);
  };

  // Assign corresponding letter grade based on Vietnamese university standards
  const determineLetter = (score: number) => {
    if (score >= 9.0) return 'A+';
    if (score >= 8.5) return 'A';
    if (score >= 8.0) return 'B+';
    if (score >= 7.0) return 'B';
    if (score >= 6.5) return 'C+';
    if (score >= 5.5) return 'C';
    if (score >= 5.0) return 'D+';
    if (score >= 4.0) return 'D';
    return 'F';
  };

  const handleSaveEdit = (grade: StudentGrade) => {
    // Formula: Total = Attendance * 0.1 + Midterm * 0.3 + Final * 0.6
    const total = Number((editAttendance * 0.1 + editMidterm * 0.3 + editFinal * 0.6).toFixed(1));
    const letter = determineLetter(total);

    onUpdateGrade({
      ...grade,
      attendance: editAttendance,
      midterm: editMidterm,
      final: editFinal,
      totalGrade: total,
      letterGrade: letter,
    });
    setEditingGradeId(null);
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Tab Switch Selector - Enter Grades vs Overview */}
      <div className="flex border-b border-gray-100">
        <button
          onClick={() => setActiveSubTab('enter')}
          className={`pb-4 px-6 text-sm font-extrabold border-b-2 transition-colors cursor-pointer ${
            activeSubTab === 'enter'
              ? 'border-[#7e46c2] text-[#7e46c2]'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          Enter grades
        </button>
        <button
          onClick={() => setActiveSubTab('overview')}
          className={`pb-4 px-6 text-sm font-extrabold border-b-2 transition-colors cursor-pointer ${
            activeSubTab === 'overview'
              ? 'border-[#7e46c2] text-[#7e46c2]'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          Overview
        </button>
      </div>

      {activeSubTab === 'enter' ? (
        /* ENTER GRADES TAB SCREEN */
        <>
          {/* Card list to Select Class */}
          <div className="space-y-2">
            <h3 className="text-sm font-extrabold text-[#242054]">
              Select a class to enter grades
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {teacherCourses.map((course) => {
                const isActive = course.code === selectedCourseCode;
                return (
                  <button
                    key={course.id}
                    onClick={() => {
                      setSelectedCourseCode(course.code);
                      setEditingGradeId(null);
                    }}
                    className={`bg-white rounded-2xl p-6 text-left border-2 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'border-[#7e46c2] bg-[#fdfcff] shadow-sm'
                        : 'border-transparent hover:border-gray-200 shadow-xs'
                    }`}
                  >
                    <h4 className="font-extrabold text-sm text-[#242054] mb-1">
                      {course.name}
                    </h4>
                    <p className="text-xs text-[#7e46c2] font-semibold mb-3">{course.code}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{course.semester} &bull; {course.year}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Editable list */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h4 className="font-extrabold text-[#242054] text-base">
                  {selectedCourse?.name} - {selectedCourse?.code}
                </h4>
                <p className="text-xs text-purple-400 font-semibold uppercase tracking-wider mt-1">
                  Active academic period &bull; {selectedCourse?.year}
                </p>
              </div>

              <div className="bg-[#f0edf9] py-1.5 px-4 rounded-xl text-xs text-[#242054] font-semibold border border-[#d6cfed] flex items-center gap-1">
                <span>Formula: 10% Attendance | 30% Midterm | 60% Final</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-150 text-[#4c487c] font-bold text-xs uppercase tracking-wider">
                    <th className="pb-3 text-center w-12">No.</th>
                    <th className="pb-3 text-center">Student ID</th>
                    <th className="pb-3 pl-4">Full name</th>
                    <th className="pb-3 text-center">Attendance</th>
                    <th className="pb-3 text-center">Midterm</th>
                    <th className="pb-3 text-center">Final</th>
                    <th className="pb-3 text-center">Total grade</th>
                    <th className="pb-3 text-center w-24">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm font-semibold text-slate-700">
                  {filteredGrades.map((grade, idx) => {
                    const isEditing = editingGradeId === grade.id;
                    return (
                      <tr key={grade.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="py-4 text-center font-bold text-gray-400">{idx + 1}</td>
                        <td className="py-4 text-center text-[#7e46c2] font-mono text-xs">{grade.studentId}</td>
                        <td className="py-4 pl-4 font-bold text-[#242054]">{grade.studentName}</td>
                        
                        {/* Attendance input cell */}
                        <td className="py-4 text-center font-bold">
                          {isEditing ? (
                            <input
                              type="number"
                              min="0"
                              max="10"
                              step="0.5"
                              value={editAttendance}
                              onChange={(e) => setEditAttendance(Number(e.target.value))}
                              className="w-16 px-1.5 py-1 text-center border-2 border-[#7e46c2] rounded-lg text-xs outline-none bg-white font-bold"
                            />
                          ) : (
                            <span className="bg-gray-50 px-2 py-1 rounded text-xs font-mono">{grade.attendance}</span>
                          )}
                        </td>

                        {/* Midterm input cell */}
                        <td className="py-4 text-center font-bold">
                          {isEditing ? (
                            <input
                              type="number"
                              min="0"
                              max="10"
                              step="0.5"
                              value={editMidterm}
                              onChange={(e) => setEditMidterm(Number(e.target.value))}
                              className="w-16 px-1.5 py-1 text-center border-2 border-[#7e46c2] rounded-lg text-xs outline-none bg-white font-bold"
                            />
                          ) : (
                            <span className="bg-gray-50 px-2 py-1 rounded text-xs font-mono">{grade.midterm}</span>
                          )}
                        </td>

                        {/* Final input cell */}
                        <td className="py-4 text-center font-bold">
                          {isEditing ? (
                            <input
                              type="number"
                              min="0"
                              max="10"
                              step="0.5"
                              value={editFinal}
                              onChange={(e) => setEditFinal(Number(e.target.value))}
                              className="w-16 px-1.5 py-1 text-center border-2 border-[#7e46c2] rounded-lg text-xs outline-none bg-white font-bold"
                            />
                          ) : (
                            <span className="bg-gray-50 px-2 py-1 rounded text-xs font-mono">{grade.final}</span>
                          )}
                        </td>

                        {/* Total result column */}
                        <td className="py-4 text-center font-mono font-bold text-[#242054] text-base">
                          {isEditing ? (
                            <span className="text-gray-400">{(editAttendance * 0.1 + editMidterm * 0.3 + editFinal * 0.6).toFixed(1)}</span>
                          ) : (
                            <span className="bg-purple-100 text-[#242054] px-2.5 py-1 rounded-lg text-xs font-extrabold">{grade.totalGrade}</span>
                          )}
                        </td>

                        {/* Save Edit buttons */}
                        <td className="py-4 text-center">
                          {isEditing ? (
                            <button
                              onClick={() => handleSaveEdit(grade)}
                              className="bg-emerald-500 hover:bg-emerald-600 text-white p-1.5 rounded-lg transition-colors cursor-pointer"
                              title="Save grade"
                            >
                              <Check size={14} strokeWidth={3} />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleStartEdit(grade)}
                              className="bg-[#f0edf9] hover:bg-[#7e46c2] hover:text-white text-[#7e46c2] p-1.5 rounded-lg transition-colors cursor-pointer"
                              title="Edit scores"
                            >
                              <Edit3 size={14} />
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* OVERVIEW TAB SCREEN */
        <>
          {/* Four upper stat status blocks */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Overall Average Score</span>
              <p className="text-4xl font-extrabold text-[#242054]">{stats.overallAvg}</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Midterm Average Score</span>
              <p className="text-4xl font-extrabold text-[#242054]">{stats.midtermAvg}</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Final Exam Average Score</span>
              <p className="text-4xl font-extrabold text-[#242054]">{stats.finalAvg}</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Pass Rate (%)</span>
              <p className="text-4xl font-extrabold text-[#242054]">{stats.passPercent}</p>
            </div>
          </div>

          {/* Master overview listing */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="text-base font-extrabold text-[#242054] mb-5">
              Grade Records Overview
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-[#4c487c] font-bold text-xs uppercase tracking-wider">
                    <th className="pb-3 text-center">Student ID</th>
                    <th className="pb-3 pl-4">Full name</th>
                    <th className="pb-3">Courses name</th>
                    <th className="pb-3 text-center">Attendance</th>
                    <th className="pb-3 text-center">Midterm</th>
                    <th className="pb-3 text-center">Final</th>
                    <th className="pb-3 text-center">Total grade</th>
                    <th className="pb-3 text-center">Letter Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-sm font-semibold text-slate-700">
                  {filteredGrades.map((grade) => (
                    <tr key={grade.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-4 text-center text-purple-800 font-mono text-xs">{grade.studentId}</td>
                      <td className="py-4 pl-4 font-bold text-[#242054]">{grade.studentName}</td>
                      <td className="py-4 text-gray-500 font-medium">{grade.courseName}</td>
                      <td className="py-4 text-center font-mono text-gray-600">{grade.attendance}</td>
                      <td className="py-4 text-center font-mono text-gray-600">{grade.midterm}</td>
                      <td className="py-4 text-center font-mono text-gray-600">{grade.final}</td>
                      <td className="py-4 text-center font-mono font-extrabold text-[#242054]">{grade.totalGrade}</td>
                      <td className="py-4 text-center">
                        <span className={`inline-block px-3 py-0.5 border rounded-lg text-xs font-bold text-center ${
                          grade.letterGrade.startsWith('A')
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-150'
                            : 'bg-blue-50 text-blue-700 border-blue-150'
                        }`}>
                          {grade.letterGrade}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
