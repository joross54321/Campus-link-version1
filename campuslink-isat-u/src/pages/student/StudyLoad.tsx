import { 
  BookOpen, 
  Trash2, 
  AlertCircle, 
  Clock, 
  ShieldAlert, 
  CheckCircle2, 
  Download,
  Info
} from 'lucide-react';
import { User, Course, AcademicTerm } from '../../types';
import { getActiveTerm, isDropLocked, getSemesterDisplay } from '../../services/academicService';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface StudyLoadProps {
  user: User;
}

export default function StudyLoad({ user }: StudyLoadProps) {
  const [activeTerm, setActiveTerm] = useState<AcademicTerm | null>(null);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const fetchTerm = async () => {
      const term = await getActiveTerm();
      if (term) {
        setActiveTerm(term);
        setLocked(isDropLocked(term));
      }
    };
    fetchTerm();
  }, []);

  // Mock enrolled courses
  const enrolledCourses: (Course & { status: 'enrolled' | 'pending' })[] = [
    { id: 'c1', code: 'IT-311', title: 'Advanced Web Development', units: 3, prerequisites: [], semester: 1, yearLevel: 3, college: 'CAS', program: 'BSCS', slots: 40, enrolled: 35, status: 'enrolled' },
    { id: 'c3', code: 'IT-313', title: 'Software Engineering', units: 3, prerequisites: [], semester: 1, yearLevel: 3, college: 'CAS', program: 'BSCS', slots: 40, enrolled: 12, status: 'enrolled' },
    { id: 'c4', code: 'MATH-301', title: 'Discrete Mathematics', units: 3, prerequisites: [], semester: 1, yearLevel: 3, college: 'CAS', program: 'BSCS', slots: 50, enrolled: 28, status: 'enrolled' },
    { id: 'c5', code: 'ENG-102', title: 'Technical Writing', units: 3, prerequisites: [], semester: 1, yearLevel: 3, college: 'CAS', program: 'BSCS', slots: 50, enrolled: 28, status: 'pending' },
  ];

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
           <div className="flex items-center gap-2 text-isat-navy font-bold text-xs uppercase tracking-widest bg-isat-navy/5 px-3 py-1 rounded-full w-fit mb-3 border border-isat-navy/10">
             Official Registration Record
           </div>
           <h1 className="text-4xl font-display font-bold">My Study Load</h1>
           <p className="text-slate-500 mt-2 font-medium">
             {activeTerm ? (
               <>Viewing registered subjects for {getSemesterDisplay(activeTerm.semester)} A.Y. {activeTerm.schoolYear}</>
             ) : (
               <>Loading academic term...</>
             )}
           </p>
        </div>
        <button className="bg-isat-navy text-white px-8 py-3.5 rounded-xl font-bold flex items-center gap-3 shadow-xl shadow-isat-navy/10 hover:bg-isat-navy/90 hover:scale-[1.02] transition-all font-display">
          <Download size={20} /> Export Certificate (e-COR)
        </button>
      </div>

      {locked && activeTerm && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-50 border-2 border-amber-200 p-6 rounded-2xl mb-8 flex gap-4"
        >
          <div className="shrink-0 w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
            <Clock size={24} />
          </div>
          <div>
            <h3 className="font-bold text-amber-800 text-lg">Drop Functionality Locked</h3>
            <p className="text-amber-700/80 font-medium">
              Academic regulations forbid dropping subjects one week before the Midterm date ({new Date(activeTerm.midtermDate).toLocaleDateString()}). 
              Please contact the Registrar for manual appeals.
            </p>
          </div>
        </motion.div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden shadow-slate-200/40">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Course Code</th>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Descriptive Title</th>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Units</th>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {enrolledCourses.map((course) => (
                <tr key={course.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-5">
                    <span className="font-bold text-isat-navy font-display">{course.code}</span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800">{course.title}</span>
                      <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Schedule: Mon/Wed 8:00 AM - 9:30 AM</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="font-bold text-slate-700">{course.units}</span>
                  </td>
                  <td className="px-8 py-5">
                    {course.status === 'enrolled' ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold border border-emerald-100">
                        <CheckCircle2 size={12} /> Registered
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold border border-blue-100">
                        <Clock size={12} /> Pending Approval
                      </span>
                    )}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button 
                      disabled={locked}
                      className={`p-2.5 rounded-lg transition-all ${
                        locked 
                          ? 'text-slate-300 cursor-not-allowed' 
                          : 'text-red-400 hover:bg-red-50 hover:text-red-500 hover:scale-110'
                      }`}
                      title={locked ? "Drop Locked (Midterm Lockout)" : "Drop Subject"}
                    >
                      <Trash2 size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-8 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
           <div className="flex items-center gap-6">
              <div className="flex flex-col">
                 <span className="text-[10px] uppercase font-bold text-slate-400">Total Enrolled Units</span>
                 <span className="text-2xl font-display font-bold text-isat-navy">12.0</span>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div className="flex flex-col">
                 <span className="text-[10px] uppercase font-bold text-slate-400">Total Billable</span>
                 <span className="text-2xl font-display font-bold text-isat-navy">₱ 4,800.00</span>
              </div>
           </div>

           <div className="flex items-center gap-3 text-sm font-semibold text-slate-400 max-w-sm text-right">
              <Info size={16} className="shrink-0" />
              Dropping subjects may affect your regular status and graduation schedule.
           </div>
        </div>
      </div>
    </div>
  );
}
