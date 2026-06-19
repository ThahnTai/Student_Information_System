import { useState } from 'react';
import { Course, User, StudentGrade } from '../types';
import { Search, CheckCircle, Info, Plus } from 'lucide-react';

interface StudentCourseRegProps {
  student: User;
  courses: Course[];
  grades: StudentGrade[];
  onAddCourse: (course: Course) => void;
}

export default function StudentCourseReg({ student, courses, grades, onAddCourse }: StudentCourseRegProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  // Filter out courses that the student is already registered for (active list in grades)
  const registeredCourseCodes = grades
    .filter((g) => g.studentId === student.studentId)
    .map((g) => g.courseCode);

  // Filter available courses based on search
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.lecturer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const handleRegister = (course: Course) => {
    onAddCourse(course);
    setShowSuccess(true);
  };

  const totalRegisteredCredits = grades
    .filter((g) => g.studentId === student.studentId)
    .reduce((sum, g) => {
      // Find course credits
      const detail = courses.find((c) => c.code === g.courseCode);
      return sum + (detail ? detail.credits : 3);
    }, 0);

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {showSuccess ? (
        /* Image 5 SUCCESS DISPLAY SCREEN */
        <div className="flex justify-center items-center py-10">
          <div className="bg-[#cfcded] rounded-3xl p-12 max-w-2xl w-full text-center shadow-xl border border-purple-200 animate-scale-in">
            {/* Green Check Circle */}
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-md border-[6px] border-emerald-400">
                <CheckCircle size={56} className="text-emerald-500 fill-emerald-100" />
              </div>
            </div>

            <h2 className="text-2xl font-extrabold text-[#242054] mb-4">
              Course Registration Successful
            </h2>

            <div className="space-y-2 text-[#464175] font-semibold text-sm mb-8">
              <p>Semester 1 / Academic year 2025 - 2026</p>
              <p>Time: 15/6 - 30/6</p>
              <p className="bg-white/50 py-2.5 px-4 rounded-xl mt-4 font-normal text-xs text-[#524b8f]">
                The system has successfully recorded your course registration.
              </p>
            </div>

            <button
              onClick={() => setShowSuccess(false)}
              className="px-8 py-3 bg-[#1e148a] text-white rounded-full font-bold shadow-md hover:bg-[#3427be] active:translate-y-[1px] transition-all cursor-pointer text-sm"
            >
              OK, register more courses
            </button>
          </div>
        </div>
      ) : (
        /* Image 6 COURSE REGISTRATION LIST SCREEN */
        <>
          {/* Lavender Header banner */}
          <div className="bg-[#cfcded] rounded-3xl p-8 text-[#242054] shadow-sm relative overflow-hidden flex flex-col justify-center border border-purple-100">
            <h2 className="text-2xl font-extrabold text-[#242054] mb-2">
              Course registration
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-xs text-[#524b8f] font-bold">
              <span>Semester 1 / Academic year 2025 - 2026</span>
              <span className="hidden sm:inline">&bull;</span>
              <span>Time: 15/6 - 30/6</span>
            </div>
          </div>

          {/* Three KPI Summary status cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Registered Credit Score indicator */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
              <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider mb-2 block">Selected course</span>
              <p className="text-4xl font-extrabold text-[#242054]">{totalRegisteredCredits} Credits</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
              <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider mb-2 block">Total credits limit</span>
              <p className="text-4xl font-extrabold text-[#242054]">24 Credits</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
              <span className="text-xs font-bold text-[#4c487c] uppercase tracking-wider mb-2 block">Available courses</span>
              <p className="text-4xl font-extrabold text-[#242054]">
                {filteredCourses.filter((c) => !registeredCourseCodes.includes(c.code)).length} Courses
              </p>
            </div>
          </div>

          {/* Search box input in image */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-xl font-medium text-slate-700 outline-none shadow-sm focus:ring-2 focus:ring-purple-400 placeholder-purple-300"
              placeholder="Search courses, courses code, lecturer"
            />
            <Search className="absolute left-4 top-3.5 text-purple-300" size={18} />
          </div>

          {/* Grid list representing subjects */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const isRegistered = registeredCourseCodes.includes(course.code);
              return (
                <div
                  key={course.id}
                  className={`bg-white rounded-2xl p-6 border transition-all duration-200 flex flex-col justify-between relative overflow-hidden ${
                    isRegistered
                      ? 'border-purple-300 shadow-sm bg-purple-50/20'
                      : 'border-gray-100 hover:shadow-md hover:-translate-y-0.5'
                  }`}
                >
                  <div className="space-y-4">
                    {/* Tags line */}
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1.5">
                        <span className="bg-[#e4e1f7] text-[#4a3ab0] px-2 py-0.5 rounded-lg text-[10px] font-bold">
                          {course.code}
                        </span>
                        <span className="bg-[#f3eff7] text-[#864fb0] px-2 py-0.5 rounded-lg text-[10px] font-bold">
                          {course.credits} credits
                        </span>
                      </div>

                      {/* Register Button */}
                      {isRegistered ? (
                        <div className="bg-emerald-100 text-emerald-800 font-bold text-xs py-1 px-3.5 rounded-full flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          Added
                        </div>
                      ) : (
                        <button
                          onClick={() => handleRegister(course)}
                          className="bg-[#eddcf0] hover:bg-purple-200 text-[#7a328c] px-4.5 py-1 rounded-full text-xs font-bold font-sans transition-all cursor-pointer flex items-center gap-0.5"
                        >
                          <Plus size={12} strokeWidth={3} /> Add
                        </button>
                      )}
                    </div>

                    {/* Course Title */}
                    <div>
                      <h4 className="font-extrabold text-base text-[#242054] mb-1 line-clamp-2">
                        {course.name}
                      </h4>
                      <p className="text-xs text-blue-700 font-semibold">{course.lecturer}</p>
                    </div>

                    {/* Class Details metadata */}
                    <div className="space-y-1.5 text-xs text-gray-500 font-semibold border-t border-gray-100 pt-3">
                      <p className="flex justify-between">
                        <span>Time:</span>
                        <span className="text-gray-800 font-bold">{course.time}</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Room:</span>
                        <span className="text-gray-800 font-bold">{course.room}</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Enrolled State:</span>
                        <span className="text-gray-800 font-bold">
                          {course.enrolled + (isRegistered ? 1 : 0)}/{course.limit} student
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
              <Info className="mx-auto text-gray-300 mb-2" size={32} />
              <p className="text-gray-400 font-bold text-sm">No courses matched your query.</p>
              <p className="text-xs text-gray-300 mt-1">Try keywords like &quot;programming&quot;, &quot;algorithm&quot;, or &quot;project&quot;</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
