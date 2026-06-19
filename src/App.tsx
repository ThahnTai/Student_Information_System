import { useState, useEffect } from 'react';
import { Role, User, Course, StudentGrade, ScheduleItem, RecentActivity, AcademicCalendarItem } from './types';
import {
  INITIAL_STUDENTS,
  INITIAL_COURSES,
  INITIAL_GRADES,
  INITIAL_SCHEDULE,
  INITIAL_ACTIVITIES,
  INITIAL_CALENDAR,
} from './mockData';

// Component Imports
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StudentDashboard from './components/StudentDashboard';
import StudentCourseReg from './components/StudentCourseReg';
import StudentResults from './components/StudentResults';
import StudentSchedule from './components/StudentSchedule';
import TeacherDashboard from './components/TeacherDashboard';
import TeacherGradeMgmt from './components/TeacherGradeMgmt';
import AdminDashboard from './components/AdminDashboard';
import AdminStudentMgmt from './components/AdminStudentMgmt';
import AdminCourseMgmt from './components/AdminCourseMgmt';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentRole, setCurrentRole] = useState<Role | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Unified State Engine
  const [studentsList, setStudentsList] = useState<User[]>([]);
  const [coursesList, setCoursesList] = useState<Course[]>([]);
  const [gradesList, setGradesList] = useState<StudentGrade[]>([]);
  const [scheduleList, setScheduleList] = useState<ScheduleItem[]>([]);
  const [activitiesList, setActivitiesList] = useState<RecentActivity[]>([]);
  const [calendarList, setCalendarList] = useState<AcademicCalendarItem[]>([]);

  // Initialize Lists once on first render
  useEffect(() => {
    setStudentsList(INITIAL_STUDENTS);
    setCoursesList(INITIAL_COURSES);
    setGradesList(INITIAL_GRADES);
    setScheduleList(INITIAL_SCHEDULE);
    setActivitiesList(INITIAL_ACTIVITIES);
    setCalendarList(INITIAL_CALENDAR);
  }, []);

  // Handle active login event
  const handleLogin = (role: Role, userId: string) => {
    let matchedUser: User | undefined;

    if (role === 'Student') {
      matchedUser = studentsList.find((s) => s.studentId === userId);
      if (!matchedUser) {
        // Fallback default
        matchedUser = studentsList[0];
      }
    } else if (role === 'Teacher') {
      matchedUser = {
        id: 'teacher_1',
        name: 'TS Nguyen Quang Huy',
        email: 'huy@lecturers.sis.edu.vn',
        role: 'Teacher',
        avatarUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=150&q=80',
      };
    } else {
      matchedUser = {
        id: 'admin_1',
        name: 'Administrator',
        email: 'admin@sis.edu.vn',
        role: 'Admin',
        avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80',
      };
    }

    // Set States
    setCurrentUser(matchedUser);
    setCurrentRole(role);
    setActiveTab('dashboard'); // Default
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentRole(null);
  };

  // Student specific handlers
  const handleAddCourseForStudent = (course: Course) => {
    if (!currentUser || !currentUser.studentId) return;

    // 1. Create a dynamic Grade entry for current student (with default null grades)
    const newGrade: StudentGrade = {
      id: `g_${Date.now()}`,
      studentId: currentUser.studentId,
      studentName: currentUser.name,
      courseCode: course.code,
      courseName: course.name,
      attendance: 0,
      midterm: 0,
      final: 0,
      totalGrade: 0,
      letterGrade: 'F',
    };

    setGradesList((prev) => [newGrade, ...prev]);

    // 2. Increment enrolled counts in course catalog
    setCoursesList((prev) =>
      prev.map((c) => (c.code === course.code ? { ...c, enrolled: Math.min(c.limit, c.enrolled + 1) } : c))
    );

    // 3. Log a new system activity for Admin tracking
    const newAct: RecentActivity = {
      id: `act_${Date.now()}`,
      studentId: currentUser.studentId,
      fullName: currentUser.name,
      activity: `Registered for course ${course.name}`,
    };
    setActivitiesList((prev) => [newAct, ...prev]);

    // 4. Update local user credits and current course metrics
    const updatedUser = {
      ...currentUser,
      accumulatedCredits: (currentUser.accumulatedCredits || 87) + course.credits,
      currentCoursesCount: (currentUser.currentCoursesCount || 9) + 1,
    };
    setCurrentUser(updatedUser);
    setStudentsList((prev) => prev.map((s) => (s.studentId === currentUser.studentId ? updatedUser : s)));

    // 5. Add to Schedule list so it displays dynamically
    const dayMap: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday')[] = [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ];
    const periodMap: (1 | 2 | 3 | 4)[] = [1, 2, 3, 4];

    const randomDay = dayMap[Math.floor(Math.random() * dayMap.length)];
    const randomPeriod = periodMap[Math.floor(Math.random() * periodMap.length)];

    const newScheduleItem: ScheduleItem = {
      id: `sched_${Date.now()}`,
      courseCode: course.code,
      courseName: course.name,
      lecturer: course.lecturer,
      room: course.room,
      day: randomDay,
      period: randomPeriod,
    };
    setScheduleList((prev) => [newScheduleItem, ...prev]);
  };

  // Teacher specific handlers
  const handleUpdateGrade = (updatedGrade: StudentGrade) => {
    setGradesList((prev) => prev.map((g) => (g.id === updatedGrade.id ? updatedGrade : g)));

    // Optional: Recalculate Student GPA if their active graded courses are updated
    const matchedStudent = studentsList.find((s) => s.studentId === updatedGrade.studentId);
    if (matchedStudent) {
      const studentAllScores = [
        updatedGrade,
        ...gradesList.filter((g) => g.studentId === updatedGrade.studentId && g.id !== updatedGrade.id),
      ];

      // average grade
      const scoreSum = studentAllScores.reduce((sum, g) => sum + g.totalGrade, 0);
      const scoreAvg = scoreSum / studentAllScores.length;

      // Map GPA from 10 scale to 4 scale
      const gpa4Scale = Number(((scoreAvg / 10) * 4).toFixed(2));

      // update
      const updatedStr = {
        ...matchedStudent,
        cumulativeGpa: gpa4Scale,
        classification: gpa4Scale >= 3.6 ? 'Excellent' : gpa4Scale >= 3.2 ? 'Very good' : 'Good',
      };
      setStudentsList((prev) => prev.map((s) => (s.studentId === updatedGrade.studentId ? updatedStr : s)));
    }
  };

  // Admin dynamic Handlers
  const handleAddStudent = (std: User) => {
    setStudentsList((prev) => [std, ...prev]);

    // Append system activity
    const newAct: RecentActivity = {
      id: `act_${Date.now()}`,
      studentId: std.studentId || 'N/A',
      fullName: std.name,
      activity: 'Registered in student registry',
    };
    setActivitiesList((prev) => [newAct, ...prev]);
  };

  const handleDeleteStudent = (stId: string) => {
    const target = studentsList.find((s) => s.id === stId);
    setStudentsList((prev) => prev.filter((s) => s.id !== stId));

    if (target) {
      const newAct: RecentActivity = {
        id: `act_${Date.now()}`,
        studentId: target.studentId || 'N/A',
        fullName: target.name,
        activity: 'Deleted from Student Registry',
      };
      setActivitiesList((prev) => [newAct, ...prev]);
    }
  };

  const handleAddCourse = (course: Course) => {
    setCoursesList((prev) => [course, ...prev]);
  };

  const handleDeleteCourse = (courseId: string) => {
    setCoursesList((prev) => prev.filter((c) => c.id !== courseId));
  };

  const handleUpdateCourse = (updatedCourse: Course) => {
    setCoursesList((prev) => prev.map((c) => (c.id === updatedCourse.id ? updatedCourse : c)));
  };

  // If user is not logged in, render the gorgeous KNOWLEDGE SIS Portal Login page
  if (!currentUser || !currentRole) {
    return <Login onLogin={handleLogin} />;
  }

  // Render correct dashboard active panels based on current Tab view selection
  const renderContent = () => {
    if (currentRole === 'Student') {
      switch (activeTab) {
        case 'dashboard':
          return <StudentDashboard student={currentUser} courses={coursesList} grades={gradesList} />;
        case 'coursereg':
          return (
            <StudentCourseReg
              student={currentUser}
              courses={coursesList}
              grades={gradesList}
              onAddCourse={handleAddCourseForStudent}
            />
          );
        case 'results':
          return <StudentResults student={currentUser} grades={gradesList} courses={coursesList} />;
        case 'schedule':
          return <StudentSchedule schedule={scheduleList} courses={coursesList} />;
        default:
          return <StudentDashboard student={currentUser} courses={coursesList} grades={gradesList} />;
      }
    } else if (currentRole === 'Teacher') {
      switch (activeTab) {
        case 'dashboard':
          return <TeacherDashboard courses={coursesList} grades={gradesList} />;
        case 'grades':
          return (
            <TeacherGradeMgmt
              courses={coursesList}
              grades={gradesList}
              students={studentsList}
              onUpdateGrade={handleUpdateGrade}
            />
          );
        case 'schedule':
          return (
            <StudentSchedule
              title="Lecturer weekly teaching schedule 2025 - 2026"
              schedule={scheduleList}
              courses={coursesList}
            />
          );
        default:
          return <TeacherDashboard courses={coursesList} grades={gradesList} />;
      }
    } else {
      // Admin options
      switch (activeTab) {
        case 'dashboard':
          return (
            <AdminDashboard
              students={studentsList}
              courses={coursesList}
              activities={activitiesList}
              activitiesList={activitiesList}
              setActivitiesList={setActivitiesList}
              calendarList={calendarList}
              setCalendarList={setCalendarList}
            />
          );
        case 'students':
          return (
            <AdminStudentMgmt
              students={studentsList}
              onAddStudent={handleAddStudent}
              onDeleteStudent={handleDeleteStudent}
            />
          );
        case 'courses':
          return (
            <AdminCourseMgmt
              courses={coursesList}
              onAddCourse={handleAddCourse}
              onDeleteCourse={handleDeleteCourse}
              onUpdateCourse={handleUpdateCourse}
            />
          );
        default:
          return (
            <AdminDashboard
              students={studentsList}
              courses={coursesList}
              activities={activitiesList}
              activitiesList={activitiesList}
              setActivitiesList={setActivitiesList}
              calendarList={calendarList}
              setCalendarList={setCalendarList}
            />
          );
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex font-sans">
      {/* Role specific Left sidebar */}
      <Sidebar
        role={currentRole}
        username={currentUser.name}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      />

      {/* Main Workspace Frame container */}
      <div className="flex-1 pl-64 pt-16 min-h-screen flex flex-col">
        {/* Floating Header */}
        <Header user={currentUser} activeTab={activeTab} role={currentRole} onLogout={handleLogout} />

        {/* Floating container body */}
        <main className="flex-grow p-8 max-w-7xl w-full mx-auto pb-16">
          <div className="transition-all duration-300 transform">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
