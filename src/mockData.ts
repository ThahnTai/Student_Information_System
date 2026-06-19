import { Course, StudentGrade, ScheduleItem, RecentActivity, AcademicCalendarItem, User } from './types';

export const INITIAL_STUDENTS: User[] = [
  {
    id: '1',
    studentId: '23070477',
    name: 'Nguyen Ngoc Khanh',
    email: 'khanhphu140@gmail.com',
    role: 'Student',
    classification: 'Very good',
    accumulatedCredits: 87,
    totalCreditsLimit: 130,
    cumulativeGpa: 3.62,
    currentCoursesCount: 9,
    scholarshipGrade: 'Grade A',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '2',
    studentId: '23070478',
    name: 'Mai Ha Anh',
    email: 'haanhm@students.sis.edu.vn',
    role: 'Student',
    classification: 'Very good',
    accumulatedCredits: 90,
    totalCreditsLimit: 130,
    cumulativeGpa: 3.75,
    currentCoursesCount: 8,
    scholarshipGrade: 'Grade A',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '3',
    studentId: '23070479',
    name: 'Nguyen Van Long',
    email: 'longnv@students.sis.edu.vn',
    role: 'Student',
    classification: 'Good',
    accumulatedCredits: 82,
    totalCreditsLimit: 130,
    cumulativeGpa: 3.24,
    currentCoursesCount: 7,
    scholarshipGrade: 'Grade B',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '4',
    studentId: '23070480',
    name: 'Pham Mai Anh',
    email: 'anhpm@students.sis.edu.vn',
    role: 'Student',
    classification: 'Excellent',
    accumulatedCredits: 95,
    totalCreditsLimit: 130,
    cumulativeGpa: 3.92,
    currentCoursesCount: 9,
    scholarshipGrade: 'Grade A+',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '5',
    studentId: '23070481',
    name: 'Mai Tuan Hung',
    email: 'hungmt@students.sis.edu.vn',
    role: 'Student',
    classification: 'Very good',
    accumulatedCredits: 85,
    totalCreditsLimit: 130,
    cumulativeGpa: 3.51,
    currentCoursesCount: 8,
    scholarshipGrade: 'Grade A',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '6',
    studentId: '23070482',
    name: 'Nguyen Hoang Anh',
    email: 'anhnh@students.sis.edu.vn',
    role: 'Student',
    classification: 'Good',
    accumulatedCredits: 78,
    totalCreditsLimit: 130,
    cumulativeGpa: 3.12,
    currentCoursesCount: 6,
    scholarshipGrade: 'Grade B',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '7',
    studentId: '23070483',
    name: 'Trinh Ha Vy',
    email: 'vyth@students.sis.edu.vn',
    role: 'Student',
    classification: 'Very good',
    accumulatedCredits: 88,
    totalCreditsLimit: 130,
    cumulativeGpa: 3.68,
    currentCoursesCount: 9,
    scholarshipGrade: 'Grade A',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'c1',
    code: 'INS350300',
    name: 'Data structure and algorithms',
    credits: 3,
    lecturer: 'Ta Dinh Quy',
    time: 'T2: 13:00 - 15:00',
    room: 'Room 402',
    enrolled: 45,
    limit: 50,
    semester: 'Semester 2',
    year: '2025 - 2026'
  },
  {
    id: 'c2',
    code: 'INS37299',
    name: 'Machine learning foundations',
    credits: 3,
    lecturer: 'Ta Dinh Quy',
    time: 'T3: 10:15 - 12:45',
    room: 'Room 305',
    enrolled: 38,
    limit: 40,
    semester: 'Semester 2',
    year: '2025 - 2026'
  },
  {
    id: 'c3',
    code: 'INS234543',
    name: 'Web programming',
    credits: 3,
    lecturer: 'TS Nguyen Quang Huy',
    time: 'T2: 13:00 - 15:00',
    room: 'Room 402',
    enrolled: 42,
    limit: 50,
    semester: 'Semester 2',
    year: '2025 - 2026'
  },
  {
    id: 'c4',
    code: 'INS234544',
    name: 'IT project',
    credits: 3,
    lecturer: 'TS Nguyen Quang Huy',
    time: 'T4: 07:30 - 10:00',
    room: 'Room 506',
    enrolled: 26,
    limit: 40,
    semester: 'Semester 2',
    year: '2025 - 2026'
  },
  {
    id: 'c5',
    code: 'INS234545',
    name: 'Design wed', // Match Figma spelling exactly or provide a toggle
    credits: 3,
    lecturer: 'TS Nguyen Quang Huy',
    time: 'T5: 13:00 - 15:30',
    room: 'Room 404',
    enrolled: 40,
    limit: 40,
    semester: 'Semester 2',
    year: '2025 - 2026'
  },
  {
    id: 'c6',
    code: 'CS501',
    name: 'Artificial intelligence',
    credits: 3,
    lecturer: 'Ass.Prof Nguyen Lan Anh',
    time: 'T4: 13:00 - 15:00',
    room: 'Room 506',
    enrolled: 35,
    limit: 50,
    semester: 'Semester 2',
    year: '2025 - 2026'
  }
];

export const INITIAL_GRADES: StudentGrade[] = [
  // Grades for Web programming - INS234543
  {
    id: 'g1',
    studentId: '23070477',
    studentName: 'Nguyen Ngoc Khanh',
    courseCode: 'INS234543',
    courseName: 'Web programming',
    attendance: 8,
    midterm: 8,
    final: 8,
    totalGrade: 8,
    letterGrade: 'A'
  },
  {
    id: 'g2',
    studentId: '23070478',
    studentName: 'Mai Ha Anh',
    courseCode: 'INS234543',
    courseName: 'Web programming',
    attendance: 9,
    midterm: 8,
    final: 9,
    totalGrade: 9,
    letterGrade: 'A+'
  },
  {
    id: 'g3',
    studentId: '23070479',
    studentName: 'Nguyen Van Long',
    courseCode: 'INS234543',
    courseName: 'Web programming',
    attendance: 9,
    midterm: 9,
    final: 9,
    totalGrade: 9,
    letterGrade: 'B'
  },
  {
    id: 'g4',
    studentId: '23070480',
    studentName: 'Pham Mai Anh',
    courseCode: 'INS234543',
    courseName: 'Web programming',
    attendance: 6,
    midterm: 7,
    final: 7,
    totalGrade: 6.5,
    letterGrade: 'C'
  },
  {
    id: 'g5',
    studentId: '23070481',
    studentName: 'Mai Tuan Hung',
    courseCode: 'INS234543',
    courseName: 'Web programming',
    attendance: 9,
    midterm: 9,
    final: 9,
    totalGrade: 9,
    letterGrade: 'A'
  },
  {
    id: 'g6',
    studentId: '23070482',
    studentName: 'Nguyen Hoang Anh',
    courseCode: 'INS234543',
    courseName: 'Web programming',
    attendance: 9,
    midterm: 9,
    final: 9,
    totalGrade: 9,
    letterGrade: 'B+'
  },

  // Grades for IT project - INS234544
  {
    id: 'g7',
    studentId: '23070477',
    studentName: 'Nguyen Ngoc Khanh',
    courseCode: 'INS234544',
    courseName: 'IT project',
    attendance: 9,
    midterm: 9,
    final: 9,
    totalGrade: 9,
    letterGrade: 'A'
  },
  {
    id: 'g8',
    studentId: '23070478',
    studentName: 'Mai Ha Anh',
    courseCode: 'INS234544',
    courseName: 'IT project',
    attendance: 8,
    midterm: 8,
    final: 8,
    totalGrade: 8,
    letterGrade: 'B+'
  },
  
  // Grades for Design wed - INS234545
  {
    id: 'g9',
    studentId: '23070477',
    studentName: 'Nguyen Ngoc Khanh',
    courseCode: 'INS234545',
    courseName: 'Design wed',
    attendance: 9,
    midterm: 9,
    final: 9,
    totalGrade: 9,
    letterGrade: 'A'
  },
  {
    id: 'g10',
    studentId: '23070483',
    studentName: 'Trinh Ha Vy',
    courseCode: 'INS234545',
    courseName: 'Design wed',
    attendance: 9,
    midterm: 9,
    final: 9,
    totalGrade: 9,
    letterGrade: 'A'
  },

  // Initial student enrollment history from Image 2 Table ("Current enrolled course")
  // Web/Data structures INS350300
  {
    id: 'g11',
    studentId: '23070477',
    studentName: 'Nguyen Ngoc Khanh',
    courseCode: 'INS350300',
    courseName: 'Data structure and algorithms',
    attendance: 10,
    midterm: 9,
    final: 7,
    totalGrade: 8.2,
    letterGrade: 'B'
  },
  {
    id: 'g12',
    studentId: '23070477',
    studentName: 'Nguyen Ngoc Khanh',
    courseCode: 'INS37299',
    courseName: 'Machine learning foundations',
    attendance: 9,
    midterm: 8,
    final: 8,
    totalGrade: 8.1,
    letterGrade: 'B+'
  }
];

export const INITIAL_SCHEDULE: ScheduleItem[] = [
  {
    id: 's1',
    courseCode: 'CS501',
    courseName: 'Artificial intelligence',
    lecturer: 'Ass.Prof Nguyen Lan Anh',
    room: 'Room 506',
    day: 'Monday',
    period: 1
  },
  {
    id: 's2',
    courseCode: 'CS501',
    courseName: 'Artificial intelligence',
    lecturer: 'Ass.Prof Nguyen Lan Anh',
    room: 'Room 506',
    day: 'Monday',
    period: 3
  },
  {
    id: 's3',
    courseCode: 'CS501',
    courseName: 'Artificial intelligence',
    lecturer: 'Ass.Prof Nguyen Lan Anh',
    room: 'Room 506',
    day: 'Tuesday',
    period: 2
  },
  {
    id: 's4',
    courseCode: 'CS501',
    courseName: 'Artificial intelligence',
    lecturer: 'Ass.Prof Nguyen Lan Anh',
    room: 'Room 506',
    day: 'Thursday',
    period: 1
  },
  {
    id: 's5',
    courseCode: 'CS501',
    courseName: 'Artificial intelligence',
    lecturer: 'Ass.Prof Nguyen Lan Anh',
    room: 'Room 506',
    day: 'Thursday',
    period: 2
  },
  {
    id: 's6',
    courseCode: 'CS501',
    courseName: 'Artificial intelligence',
    lecturer: 'Ass.Prof Nguyen Lan Anh',
    room: 'Room 506',
    day: 'Thursday',
    period: 4
  },
  {
    id: 's7',
    courseCode: 'CS501',
    courseName: 'Artificial intelligence',
    lecturer: 'Ass.Prof Nguyen Lan Anh',
    room: 'Room 506',
    day: 'Friday',
    period: 3
  }
];

export const INITIAL_ACTIVITIES: RecentActivity[] = [
  { id: 'act1', studentId: '23070477', fullName: 'Nguyen Ngoc Khanh', activity: 'Course Registration' },
  { id: 'act2', studentId: '23070477', fullName: 'Nguyen Ngoc Khanh', activity: 'Course Registration' },
  { id: 'act3', studentId: '23070477', fullName: 'Nguyen Ngoc Khanh', activity: 'Course Registration' },
  { id: 'act4', studentId: '23070477', fullName: 'Nguyen Ngoc Khanh', activity: 'Course Registration' },
  { id: 'act5', studentId: '23070477', fullName: 'Nguyen Ngoc Khanh', activity: 'Course Registration' },
  { id: 'act6', studentId: '23070477', fullName: 'Nguyen Ngoc Khanh', activity: 'Course Registration' }
];

export const INITIAL_CALENDAR: AcademicCalendarItem[] = [
  { id: 'cal1', title: 'New Semester Registration Deadline', badgeType: 'urgent' },
  { id: 'cal2', title: 'Voluntary Blood Drive', badgeType: 'info' },
  { id: 'cal3', title: 'Sign Up for Workshop', badgeType: 'success' }
];
