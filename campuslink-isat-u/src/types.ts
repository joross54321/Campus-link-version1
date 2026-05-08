export type UserRole = 'student' | 'professor' | 'registrar';
export type EnrollmentStatus = 'pending' | 'approved' | 'rejected';
export type GradeStatus = 'draft' | 'posted';
export type Semester = '1st' | '2nd' | 'Summer';

export interface User {
  id: string;
  studentId: string;
  surname: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  college?: string;
  program?: string;
  yearLevel?: number;
  address?: string;
  contact?: string;
  email?: string;
  maxUnits?: number;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  units: number;
  prerequisites: string[]; // array of course codes
  semester: number;
  yearLevel: number;
  college: string;
  program: string;
  slots: number;
  enrolled: number;
}

export interface AcademicTerm {
  id: string;
  schoolYear: string;
  semester: Semester;
  midtermDate: string; // ISO string
  isActive: boolean;
}

export interface Enrollment {
  id: string;
  userId: string;
  termId: string;
  courseIds: string[];
  status: EnrollmentStatus;
  submittedAt: string;
}

export interface Grade {
  id: string;
  userId: string;
  courseId: string;
  termId: string;
  numericGrade: number;
  status: GradeStatus;
  professorId: string;
  updatedAt: string;
}
