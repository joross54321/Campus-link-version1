import { 
  Settings, 
  RefreshCcw, 
  Calendar, 
  ShieldAlert, 
  Clock, 
  CheckCircle2,
  AlertTriangle,
  History,
  Database,
  Loader2
} from 'lucide-react';
import { User } from '../../types';
import { getActiveTerm, getSemesterDisplay } from '../../services/academicService';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { doc, getDoc, setDoc, writeBatch } from 'firebase/firestore';
import { db } from '../../lib/firebase';

interface SystemSettingsProps {
  user: User;
}

export default function SystemSettings({ user }: SystemSettingsProps) {
  const [activeTerm, setActiveTerm] = useState<any>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);

  useEffect(() => {
    const fetchTerm = async () => {
      const term = await getActiveTerm();
      setActiveTerm(term || { semester: '2nd', schoolYear: '2023-2024', midtermDate: '2026-05-15T00:00:00Z' });
    };
    fetchTerm();
  }, []);

  const handleSemesterTransition = () => {
    if (confirm('Are you sure you want to transition to the next semester? This will archive all current enrollments and update student year levels.')) {
      setIsTransitioning(true);
      setTimeout(() => {
        setIsTransitioning(false);
        alert('Semester transition complete. Active Term updated to 1st Semester A.Y. 2024-2025');
      }, 2000);
    }
  };

  const handleSeedData = async () => {
    setIsSeeding(true);
    try {
      const batch = writeBatch(db);

      // Seed Active Term
      const termRef = doc(db, 'academicTerms', 'term-2023-2');
      batch.set(termRef, {
        schoolYear: '2023-2024',
        semester: '2nd',
        midtermDate: '2026-05-15T00:00:00Z',
        isActive: true
      });

      // Seed Courses
      const courses = [
        { id: 'c1', code: 'IT-311', title: 'Advanced Web Development', units: 3, prerequisites: ['IT-211'], semester: 1, yearLevel: 3, college: 'CAS', program: 'BSCS', slots: 40, enrolled: 35 },
        { id: 'c2', code: 'IT-312', title: 'Network Administration', units: 3, prerequisites: ['IT-212'], semester: 1, yearLevel: 3, college: 'CAS', program: 'BSCS', slots: 40, enrolled: 40 },
        { id: 'c3', code: 'IT-313', title: 'Software Engineering', units: 3, prerequisites: [], semester: 1, yearLevel: 3, college: 'CAS', program: 'BSCS', slots: 40, enrolled: 12 },
        { id: 'c4', code: 'MATH-301', title: 'Discrete Mathematics', units: 3, prerequisites: [], semester: 1, yearLevel: 3, college: 'CAS', program: 'BSCS', slots: 50, enrolled: 28 },
        { id: 'c5', code: 'IT-411', title: 'Artificial Intelligence', units: 3, prerequisites: ['MATH-301'], semester: 2, yearLevel: 4, college: 'CAS', program: 'BSCS', slots: 30, enrolled: 5 },
      ];

      courses.forEach(course => {
        const ref = doc(db, 'courses', course.id);
        batch.set(ref, course);
      });

      await batch.commit();
      alert('Data seeded successfully! Refreshing page...');
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert('Failed to seed data.');
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto pb-20 text-slate-800">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
           <div className="flex items-center gap-2 text-isat-navy font-bold text-xs uppercase tracking-widest bg-isat-navy/5 px-3 py-1 rounded-full w-fit mb-3 border border-isat-navy/10">
             Internal Systems Control
           </div>
           <h1 className="text-4xl font-display font-bold">System Settings</h1>
           <p className="text-slate-500 mt-2 font-medium">Configure university-wide business rules and automate academic transitions.</p>
        </div>
        
        <button 
          onClick={handleSeedData}
          disabled={isSeeding}
          className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-5 py-3 rounded-xl transition-all font-display border border-slate-200"
        >
          {isSeeding ? <Loader2 size={20} className="animate-spin" /> : <Database size={20} />}
          Seed App Data
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Term Control Card */}
        <div className="lg:col-span-12">
           <div className="bg-isat-navy text-white rounded-3xl p-10 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-isat-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                 <div className="flex-1">
                    <div className="flex items-center gap-4 mb-6">
                       <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                          <RefreshCcw size={32} className={isTransitioning ? "animate-spin" : ""} />
                       </div>
                       <div>
                          <h2 className="text-3xl font-display font-bold">Semester Transition</h2>
                          <p className="text-blue-100/60 font-medium">Automated switch for new enrollment cycles</p>
                       </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-8">
                       <div className="space-y-1">
                          <span className="text-[10px] font-bold text-blue-100/40 uppercase tracking-widest">Active Period</span>
                          <div className="font-bold text-xl text-isat-gold">{activeTerm ? getSemesterDisplay(activeTerm.semester) : '...'} Semester</div>
                          <div className="text-sm font-medium text-white/60">A.Y. {activeTerm?.schoolYear || '...'}</div>
                       </div>
                       <div className="space-y-1">
                          <span className="text-[10px] font-bold text-blue-100/40 uppercase tracking-widest">Enrollment Status</span>
                          <div className="font-bold text-xl text-emerald-400 flex items-center gap-2">
                             <CheckCircle2 size={20} /> Open
                          </div>
                          <div className="text-sm font-medium text-white/60">Accepting Student Loads</div>
                       </div>
                    </div>
                 </div>

                 <button 
                  onClick={handleSemesterTransition}
                  disabled={isTransitioning}
                  className="bg-isat-gold text-isat-navy px-10 py-5 rounded-2xl font-bold text-lg shadow-xl shadow-isat-gold/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-4 border-b-4 border-isat-gold-dark ring-4 ring-isat-gold/20"
                 >
                   {isTransitioning ? 'Processing Transition...' : 'Initialize New Semester'}
                   <RefreshCcw size={24} />
                 </button>
              </div>
           </div>
        </div>
...

        {/* Midterm Lockout Logic */}
        <div className="lg:col-span-7">
           <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden h-full">
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                 <h3 className="text-xl font-display font-bold font-bold">Academic Integrity Controls</h3>
                 <ShieldAlert size={20} className="text-isat-navy" />
              </div>
              <div className="p-8 space-y-8">
                 <div>
                    <div className="flex items-center justify-between mb-4">
                       <div className="flex items-center gap-3">
                          <div className="p-2.5 bg-red-50 text-red-600 rounded-xl">
                            <Clock size={20} />
                          </div>
                          <div>
                             <h4 className="font-bold text-slate-800">Midterm Drop Lockout</h4>
                             <p className="text-sm text-slate-400">Lock the 'Request Drop' button one week prior to midterm</p>
                          </div>
                       </div>
                       <div className="flex items-center">
                          <div className="w-12 h-6 bg-emerald-500 rounded-full relative flex items-center px-1 cursor-pointer">
                             <div className="w-4 h-4 bg-white rounded-full translate-x-6"></div>
                          </div>
                       </div>
                    </div>
                    
                    <div className="p-5 bg-slate-50 rounded-2xl mt-4 space-y-4">
                       <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-slate-600">A.Y. 2023-2024 (2nd Sem) Midterm Date</span>
                          <span className="font-bold text-slate-800">May 15, 2026</span>
                       </div>
                       <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-slate-600 text-red-500">Programmatic Lockout Date</span>
                          <span className="font-bold font-bold text-red-600 underline">May 08, 2026</span>
                       </div>
                    </div>
                 </div>

                 <div className="pt-4 border-t border-slate-50">
                    <h4 className="font-bold text-slate-800 mb-4">Enrollment Parameters</h4>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-4 border border-slate-100 rounded-xl">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Default Max Units</span>
                          <div className="text-2xl font-display font-bold text-isat-navy">26.0</div>
                       </div>
                       <div className="p-4 border border-slate-100 rounded-xl">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Summer Max Units</span>
                          <div className="text-2xl font-display font-bold text-isat-navy">9.0</div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Activity Log */}
        <div className="lg:col-span-5">
           <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden h-full">
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                 <h3 className="text-xl font-display font-bold">System Activity Log</h3>
                 <History size={20} className="text-slate-300" />
              </div>
              <div className="p-8 space-y-6">
                 {[
                   { action: 'Semester Transition', user: 'Registrar Admin', time: '12 mins ago', icon: RefreshCcw, color: 'text-blue-500' },
                   { action: 'Midterm Date Updated', user: 'Registrar Admin', time: '2 hours ago', icon: Calendar, color: 'text-amber-500' },
                   { action: 'Global Grade Post', user: 'Registrar Admin', time: 'Yesterday', icon: CheckCircle2, color: 'text-emerald-500' },
                   { action: 'Lockout Rule Alert', user: 'System Bot', time: '2 days ago', icon: AlertTriangle, color: 'text-red-500' },
                 ].map((log, i) => (
                   <div key={i} className="flex gap-4 group">
                      <div className={cn("p-2.5 rounded-lg bg-slate-50 transition-colors group-hover:bg-slate-100", log.color)}>
                        <log.icon size={18} />
                      </div>
                      <div>
                        <h5 className="font-bold text-slate-800 flex items-center gap-2">
                           {log.action}
                           <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded uppercase">Success</span>
                        </h5>
                        <p className="text-xs text-slate-500 mt-1">Initiated by {log.user} • {log.time}</p>
                      </div>
                   </div>
                 ))}
                 <button className="w-full mt-4 py-3 bg-slate-50 text-slate-500 rounded-xl font-bold text-sm hover:bg-slate-100 transition-all">
                    View Full Audit Trail
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
