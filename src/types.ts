export type Role = 'Admin' | 'Teacher' | 'Student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
  // Student attributes
  studentId?: string;
  classification?: string;
  accumulatedCredits?: number;
  totalCreditsLimit?: number;
  cumulativeGpa?: number;
  currentCoursesCount?: number;
  scholarshipGrade?: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  lecturer: string;
  time: string; // e.g. T2: 13:00 - 15:00
  room: string;
  enrolled: number;
  limit: number;
  semester: string;
  year: string;
}

export interface StudentGrade {
  id: string;
  studentId: string;
  studentName: string;
  courseCode: string;
  courseName: string;
  attendance: number;
  midterm: number;
  final: number;
  totalGrade: number;
  letterGrade: string;
}

export interface ScheduleItem {
  id: string;
  courseCode: string;
  courseName: string;
  lecturer: string;
  room: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  period: 1 | 2 | 3 | 4; // Period 1 (7:30 - 10:00), Period 2 (10:15 - 12:45), Period 3 (1:00 - 3:30), Period 4 (3:45 - 6:15)
}

export interface RecentActivity {
  id: string;
  studentId: string;
  fullName: string;
  activity: string;
}

export interface AcademicCalendarItem {
  id: string;
  title: string;
  badgeType: 'urgent' | 'info' | 'success';
}
