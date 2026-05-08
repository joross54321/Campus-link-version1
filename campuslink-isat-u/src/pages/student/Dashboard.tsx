import { 
  BookOpen, 
  Clock, 
  Calendar, 
  AlertCircle, 
  ArrowRight, 
  FileText, 
  Award,
  Zap,
  GraduationCap,
  History,
  User as UserIcon
} from 'lucide-react';
import { User, AcademicTerm } from '../../types';
import { getActiveTerm, getSemesterDisplay } from '../../services/academicService';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

interface DashboardProps {
  user: User;
}

export default function Dashboard({ user }: DashboardProps) {
  const navigate = useNavigate();
  const [activeTerm, setActiveTerm] = useState<AcademicTerm | null>(null);

  useEffect(() => {
    const fetchTerm = async () => {
      const term = await getActiveTerm();
      setActiveTerm(term);
    };
    fetchTerm();
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="max-w-6xl mx-auto text-slate-800">
      {/* Welcome Banner */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-isat-navy rounded-3xl p-8 mb-8 overflow-hidden text-white shadow-2xl shadow-isat-navy/20"
      >
        <div className="absolute top-0 right-0 w-1/3 h-full bg-isat-gold/5 skew-x-12 transform translate-x-1/2"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-isat-gold font-bold uppercase tracking-wider text-xs mb-3 bg-white/10 w-fit px-3 py-1 rounded-full border border-white/5 backdrop-blur-sm">
              <Zap size={14} /> Active Academic Term
            </div>
            <h1 className="text-4xl font-display font-bold mb-2">
              Welcome, {user.firstName}!
            </h1>
            <p className="text-blue-100/70 max-w-lg font-medium text-lg">
              {activeTerm ? (
                <>You are currently logged into the {getSemesterDisplay(activeTerm.semester)} of A.Y. {activeTerm.schoolYear}.</>
              ) : (
                <>Loading active academic term...</>
              )}
            </p>
          </div>
          <div className="flex flex-col items-end shrink-0">
             <div className="text-right mb-4 hidden md:block">
               <div className="text-3xl font-display font-bold text-isat-gold tracking-tight">18 Units</div>
               <div className="text-sm text-blue-100/60 font-semibold uppercase tracking-widest">Currently Enrolled</div>
             </div>
             <button 
              onClick={() => navigate('/enrollment')}
              className="bg-isat-gold text-isat-navy px-8 py-3.5 rounded-xl font-bold flex items-center gap-3 hover:bg-isat-gold-dark transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-isat-gold/20 font-display"
             >
               Launch Enrollment Wizard <ArrowRight size={20} />
             </button>
          </div>
        </div>
      </motion.div>
...

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
      >
        {/* Quick Summaries */}
        <motion.div variants={item} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-blue-50 text-isat-navy rounded-xl group-hover:bg-isat-navy group-hover:text-white transition-colors">
              <BookOpen size={24} />
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">Active Term</span>
          </div>
          <h3 className="text-slate-500 font-bold text-sm uppercase tracking-wider mb-1">Status</h3>
          <p className="text-2xl font-display font-bold text-slate-800">Regular Student</p>
          <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>ISAT U ID</span>
            <span>{user.studentId}</span>
          </div>
        </motion.div>

        <motion.div variants={item} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Clock size={24} />
            </div>
          </div>
          <h3 className="text-slate-500 font-bold text-sm uppercase tracking-wider mb-1">Total Units</h3>
          <p className="text-2xl font-display font-bold text-slate-800">21 / {user.maxUnits || 26} Units</p>
          <div className="mt-4 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-isat-gold h-full rounded-full" style={{ width: '82%' }}></div>
          </div>
        </motion.div>

        <motion.div variants={item} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <Award size={24} />
            </div>
          </div>
          <h3 className="text-slate-500 font-bold text-sm uppercase tracking-wider mb-1">Academic Standing</h3>
          <p className="text-2xl font-display font-bold text-slate-800">1.45 GPA</p>
          <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>Rank</span>
            <span>Top 5% of Dept.</span>
          </div>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-xl font-display font-bold">Quick Actions</h2>
            <AlertCircle size={18} className="text-slate-300" />
          </div>
          <div className="grid grid-cols-2 p-3 gap-3">
            {[
              { title: 'My Study Load', icon: BookOpen, path: '/load', color: 'bg-blue-500' },
              { title: 'Grade Center', icon: GraduationCap, path: '/grades', color: 'bg-purple-500' },
              { title: 'Academic History', icon: History, path: '/history', color: 'bg-amber-500' },
              { title: 'Update Profile', icon: UserIcon, path: '/profile', color: 'bg-emerald-500' },
            ].map((action) => (
              <button
                key={action.path}
                onClick={() => navigate(action.path)}
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-all text-left border border-transparent hover:border-slate-100 group"
              >
                <div className={`p-2.5 rounded-lg ${action.color} text-white shadow-lg shadow-${action.color.split('-')[1]}-500/20 group-hover:scale-110 transition-transform`}>
                  <action.icon size={20} />
                </div>
                <span className="font-semibold text-slate-700 text-sm">{action.title}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Announcements/Alerts */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-xl font-display font-bold">University Notices</h2>
            <Calendar size={18} className="text-slate-300" />
          </div>
          <div className="p-6 space-y-6">
            <div className="flex gap-4 group cursor-pointer">
              <div className="shrink-0 w-12 h-12 bg-isat-gold/10 text-isat-gold rounded-xl flex items-center justify-center font-bold text-lg">
                15
              </div>
              <div>
                <h4 className="font-bold text-slate-800 group-hover:text-isat-navy transition-colors">Midterm Grade Locking Policy</h4>
                <p className="text-sm text-slate-500 mt-1">Please be advised that the 'Request Drop' feature will be locked on May 8th.</p>
                <div className="mt-2 flex items-center gap-2 text-xs font-bold text-red-500 uppercase tracking-tighter">
                  <Clock size={12} /> Deadline in 7 days
                </div>
              </div>
            </div>

            <div className="flex gap-4 group cursor-pointer">
              <div className="shrink-0 w-12 h-12 bg-blue-50 text-isat-navy rounded-xl flex items-center justify-center font-bold text-lg">
                22
              </div>
              <div>
                <h4 className="font-bold text-slate-800 group-hover:text-isat-navy transition-colors">Capstone 1 Defense Schedule</h4>
                <p className="text-sm text-slate-500 mt-1">Schedules for proposal defense have been posted in the College Bulletin.</p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-slate-50 border-t border-slate-100">
             <button className="w-full py-2.5 text-sm font-bold text-isat-navy hover:text-blue-800 transition-colors">
               View All Announcements
             </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
