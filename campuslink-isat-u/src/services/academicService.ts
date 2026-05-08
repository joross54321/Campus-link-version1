import { AcademicTerm, Semester, Course, Enrollment, Grade } from '../types';
import { isBefore, subWeeks, parseISO } from 'date-fns';
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  doc, 
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
  orderBy,
  limit
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

/**
 * Fetch the active academic term from Firestore
 */
export const getActiveTerm = async (): Promise<AcademicTerm | null> => {
  const path = 'academicTerms';
  try {
    const q = query(collection(db, path), where('isActive', '==', true), limit(1));
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) return null;
    
    const termDoc = querySnapshot.docs[0];
    return { id: termDoc.id, ...termDoc.data() } as AcademicTerm;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
};

/**
 * Fetch all available courses
 */
export const getCourses = async (): Promise<Course[]> => {
  const path = 'courses';
  try {
    const querySnapshot = await getDocs(collection(db, path));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Course[];
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return [];
  }
};

/**
 * Submit enrollment for a student
 */
export const submitEnrollment = async (userId: string, termId: string, courseIds: string[]): Promise<void> => {
  const path = 'enrollments';
  try {
    const enrollmentId = `${userId}_${termId}`;
    const enrollmentData = {
      userId,
      termId,
      courseIds,
      status: 'pending',
      submittedAt: serverTimestamp()
    };
    await setDoc(doc(db, path, enrollmentId), enrollmentData);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
};

/**
 * Fetch student enrollment
 */
export const getStudentEnrollment = async (userId: string, termId: string): Promise<Enrollment | null> => {
  const path = `enrollments/${userId}_${termId}`;
  try {
    const enrollmentDoc = await getDoc(doc(db, 'enrollments', `${userId}_${termId}`));
    if (!enrollmentDoc.exists()) return null;
    return { id: enrollmentDoc.id, ...enrollmentDoc.data() } as Enrollment;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
};

/**
 * Fetch student grades
 */
export const getStudentGrades = async (userId: string): Promise<Grade[]> => {
  const path = 'grades';
  try {
    const q = query(collection(db, path), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Grade[];
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return [];
  }
};

/**
 * Business Rule: "Request Drop" functionality must be programmatically 
 * locked exactly one week before the scheduled Midterm date.
 */
export const isDropLocked = (term: AcademicTerm): boolean => {
  if (!term.midtermDate) return false;
  const midtermDate = parseISO(term.midtermDate);
  const lockoutDate = subWeeks(midtermDate, 1);
  const now = new Date();
  
  return !isBefore(now, lockoutDate);
};

export const getSemesterDisplay = (semester: Semester) => {
  switch (semester) {
    case '1st': return 'First Semester';
    case '2nd': return 'Second Semester';
    case 'Summer': return 'Summer Class';
    default: return semester;
  }
};
