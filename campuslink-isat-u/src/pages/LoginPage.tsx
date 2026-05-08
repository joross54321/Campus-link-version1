import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, UserRole } from '../types';
import { GraduationCap, ShieldCheck, UserCog, Lock, User as UserIcon, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [studentId, setStudentId] = useState('');
  const [surname, setSurname] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setIsLoggingIn(true);
    setError('');
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const fbUser = result.user;

      // Check if user exists in Firestore
      const userDoc = await getDoc(doc(db, 'users', fbUser.uid));
      
      if (userDoc.exists()) {
        const userData = { id: fbUser.uid, ...userDoc.data() } as User;
        onLogin(userData);
        navigate('/dashboard');
      } else {
        // For demo purposes, if it's the first time, create a student profile
        // In a real system, the registrar would have pre-enrolled them.
        const newStudent: User = {
          id: fbUser.uid,
          studentId: studentId || `2024-${Math.floor(10000 + Math.random() * 90000)}`,
          surname: surname || fbUser.displayName?.split(' ').pop() || 'Student',
          firstName: fbUser.displayName?.split(' ')[0] || 'New',
          lastName: fbUser.displayName?.split(' ').slice(1).join(' ') || 'Student',
          role: 'student',
          college: 'College of Arts and Sciences',
          program: 'BS Computer Science',
          yearLevel: 1,
          maxUnits: 26,
          email: fbUser.email || ''
        };

        await setDoc(doc(db, 'users', fbUser.uid), {
          studentId: newStudent.studentId,
          surname: newStudent.surname,
          firstName: newStudent.firstName,
          lastName: newStudent.lastName,
          role: newStudent.role,
          college: newStudent.college,
          program: newStudent.program,
          yearLevel: newStudent.yearLevel,
          maxUnits: newStudent.maxUnits,
          email: newStudent.email
        });

        onLogin(newStudent);
        navigate('/dashboard');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to sign in with Google');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleMockLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId || !surname) {
      setError('Please provide both ID and Surname (for demo linkage).');
      return;
    }
    // In this updated version, we encourage Google login for the actual Auth session
    handleGoogleLogin();
  };

  return (
    <div className="min-h-screen flex bg-isat-navy text-slate-800">
      {/* Left Side: Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-12 text-white border-r border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,204,0,0.1)_0%,transparent_70%)] animate-pulse"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="z-10 text-center"
        >
          <div className="w-24 h-24 bg-isat-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl relative">
            <GraduationCap size={48} className="text-isat-navy" />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
              <ShieldCheck size={18} className="text-emerald-600" />
            </div>
          </div>
          <h1 className="text-5xl font-display font-bold mb-4">CampusLink</h1>
          <p className="text-isat-gold text-2xl font-medium mb-8">ISAT U Enrollment Portal</p>
          <div className="max-w-md mx-auto text-blue-100/80 leading-relaxed text-lg">
            Empowering students and faculty with high-density academic management, 
            intelligent enrollment logic, and real-time oversight.
          </div>
        </motion.div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 bg-white">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden text-center mb-12">
             <div className="w-16 h-16 bg-isat-navy rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap size={32} className="text-isat-gold" />
            </div>
            <h1 className="text-3xl font-display font-bold text-isat-navy">CampusLink</h1>
          </div>

          <h2 className="text-3xl font-display font-bold text-slate-800 mb-2">Portal Access</h2>
          <p className="text-slate-500 mb-8 font-medium">Verify your student identity to continue.</p>

          <form onSubmit={handleMockLogin} className="space-y-6">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 text-red-700 text-sm font-medium flex items-center gap-3 overflow-hidden"
                >
                  <div className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 font-display">Student / User ID (Optional for Linkage)</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-isat-navy transition-colors">
                  <UserIcon size={20} />
                </div>
                <input 
                  type="text" 
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-isat-navy focus:border-transparent transition-all font-medium text-slate-800"
                  placeholder="e.g. 2021-XXXXX"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 font-display">Surname (Optional for Linkage)</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-isat-navy transition-colors">
                  <Lock size={20} />
                </div>
                <input 
                  type="password" 
                  value={surname}
                  onChange={(e) => setSurname(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-isat-navy focus:border-transparent transition-all font-medium text-slate-800"
                  placeholder="Your Surname"
                />
              </div>
            </div>

            <button 
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoggingIn}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 rounded-xl border border-slate-200 transition-all flex items-center justify-center gap-3 text-lg mt-2 overflow-hidden relative"
            >
              {isLoggingIn ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-slate-400 border-t-slate-800 rounded-full animate-spin"></div>
                  Signing in...
                </div>
              ) : (
                <>
                  <img src="https://www.google.com/favicon.ico" className="w-5 h-5 mr-2" alt="Google" />
                  Sign In with Google
                </>
              )}
            </button>

            <div className="flex items-center gap-4 my-8">
              <div className="h-px bg-slate-200 flex-1"></div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">or secure ID entry</span>
              <div className="h-px bg-slate-200 flex-1"></div>
            </div>

            <button 
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-isat-navy text-white font-bold py-4 rounded-xl shadow-lg shadow-isat-navy/20 hover:bg-isat-navy/90 hover:shadow-xl active:scale-[0.98] transition-all flex items-center justify-center gap-3 text-lg"
            >
              <LogIn size={20} />
              Verify & Enter Portal
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col gap-4 text-center">
            <p className="text-sm text-slate-400 font-medium">Internal System Access Only</p>
            <div className="flex justify-center gap-6">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold bg-slate-100 px-3 py-1.5 rounded-full">
                <UserCog size={14} /> Registrar
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold bg-slate-100 px-3 py-1.5 rounded-full">
                <GraduationCap size={14} /> Faculty
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
