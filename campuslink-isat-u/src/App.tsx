import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './lib/firebase';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/student/Dashboard';
import Profile from './pages/student/Profile';
import EnrollmentWizard from './pages/student/EnrollmentWizard';
import StudyLoad from './pages/student/StudyLoad';
import AcademicHistory from './pages/student/AcademicHistory';
import GradeCenter from './pages/student/GradeCenter';
import FacultyDashboard from './pages/faculty/FacultyDashboard';
import RegistrarPanel from './pages/registrar/RegistrarPanel';
import SystemSettings from './pages/registrar/SystemSettings';
import Layout from './components/Layout';
import { User } from './types';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', fbUser.uid));
          if (userDoc.exists()) {
            setUser({ id: fbUser.uid, ...userDoc.data() } as User);
          } else {
            // Check localStorage fallback for demo/development if profile not in Firestore yet
            const savedUser = localStorage.getItem('campuslink_user');
            if (savedUser) {
              const parsed = JSON.parse(savedUser);
              if (parsed.id === fbUser.uid) {
                setUser(parsed);
              }
            }
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-isat-navy">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-isat-gold"></div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={user ? <Navigate to="/dashboard" /> : <LoginPage onLogin={setUser} />} 
        />
        
        <Route element={user ? <Layout user={user} onLogout={async () => {
          await auth.signOut();
          setUser(null);
          localStorage.removeItem('campuslink_user');
        }} /> : <Navigate to="/login" />}>
          <Route path="/dashboard" element={<Dashboard user={user!} />} />
          <Route path="/profile" element={<Profile user={user!} />} />
          
          {/* Student Specific */}
          {user?.role === 'student' && (
            <>
              <Route path="/enrollment/*" element={<EnrollmentWizard user={user!} />} />
              <Route path="/load" element={<StudyLoad user={user!} />} />
              <Route path="/history" element={<AcademicHistory user={user!} />} />
              <Route path="/grades" element={<GradeCenter user={user!} />} />
            </>
          )}

          {/* Faculty Specific */}
          {user?.role === 'professor' && (
            <Route path="/faculty" element={<FacultyDashboard user={user!} />} />
          )}

          {/* Registrar Specific */}
          {user?.role === 'registrar' && (
            <>
              <Route path="/registrar" element={<RegistrarPanel user={user!} />} />
              <Route path="/settings" element={<SystemSettings user={user!} />} />
            </>
          )}

          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}
