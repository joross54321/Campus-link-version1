import { 
  History, 
  Download, 
  ChevronRight, 
  Search, 
  BookOpen, 
  GraduationCap,
  Calendar,
  Layers,
  Info
} from 'lucide-react';
import { User, Course } from '../../types';
import { motion } from 'motion/react';
import { useState } from 'react';
import { cn } from '../../lib/utils';

interface GradeCenterProps {
  user: User;
}

export default function GradeCenter({ user }: GradeCenterProps) {
  const [filter, setFilter] = useState('all');

  // Mock historical grades
  const grades = [
    { year: '2022-2023', sem: '1st', code: 'IT-211', title: 'Web Development 1', grade: 1.25, instructor: 'Dr. Arnaldo Belandres', status: 'posted' },
    { year: '2022-2023', sem: '1st', code: 'IT-212', title: 'Networking 1', grade: 1.5, instructor: 'Engr. Jomar Abeto', status: 'posted' },
    { year: '2022-2023', sem: '2nd', code: 'IT-221', title: 'Mobile Dev', grade: 1.75, instructor: 'Prof. Mary Ann Ramos', status: 'posted' },
    { year: '2023-2024', sem: '1st', code: 'IT-311', title: 'Advanced Web', grade: 1.25, instructor: 'Dr. Arnaldo Belandres', status: 'posted' },
    { year: '2023-2024', sem: '2nd', code: 'IT-312', title: 'AI Intro', grade: 0.0, instructor: 'Prof. J. Cruz', status: 'pending' },
  ];

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
           <div className="flex items-center gap-2 text-isat-navy font-bold text-xs uppercase tracking-widest bg-isat-navy/5 px-3 py-1 rounded-full w-fit mb-3 border border-isat-navy/10">
             Official Scholastic Records
           </div>
           <h1 className="text-4xl font-display font-bold">Grade Center</h1>
           <p className="text-slate-500 mt-2 font-medium">Verify your official grades as posted by the University Registrar.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold flex items-center gap-3 shadow-sm hover:bg-slate-50 transition-all">
            <Search size={18} /> Search Course
          </button>
          <button className="bg-isat-navy text-white px-8 py-3.5 rounded-xl font-bold flex items-center gap-3 shadow-xl shadow-isat-navy/10 hover:bg-isat-navy/90 hover:scale-[1.02] transition-all">
            <Download size={18} /> Download Transcript
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* GPA Summary Sidebar */}
        <div className="lg:col-span-1 space-y-6">
           <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-isat-navy text-white p-8 rounded-3xl shadow-xl shadow-isat-navy/20 relative overflow-hidden"
           >
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
              <h3 className="text-blue-100/50 text-[10px] font-bold uppercase tracking-widest mb-4">Cumulative GPA</h3>
              <div className="text-5xl font-display font-bold text-isat-gold mb-2">1.45</div>
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold bg-white/10 px-2 py-1 rounded-full w-fit">
                 <GraduationCap size={14} /> MAGNA CUM LAUDE
              </div>
           </motion.div>

           <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Layers size={18} className="text-isat-navy" /> Filter by Term
              </h3>
              <div className="space-y-2">
                {['All Terms', '2023-2024', '2022-2023', '2021-2022'].map(term => (
                  <button 
                    key={term}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all hover:bg-slate-50 flex items-center justify-between group"
                  >
                    {term}
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
           </div>

           <div className="p-6 bg-slate-900 rounded-2xl text-white">
              <div className="flex items-center gap-3 mb-4">
                 <div className="p-2 bg-isat-gold text-isat-navy rounded-lg">
                    <Calendar size={20} />
                 </div>
                 <h4 className="font-bold">Important Dates</h4>
              </div>
              <div className="space-y-4">
                 <div className="border-l-2 border-isat-gold/30 pl-4 py-1">
                    <div className="text-[10px] font-bold text-isat-gold uppercase mb-1">May 20, 2026</div>
                    <div className="text-xs font-medium text-white/80">Final Grade Submission Deadline</div>
                 </div>
                 <div className="border-l-2 border-white/10 pl-4 py-1">
                    <div className="text-[10px] font-bold text-white/40 uppercase mb-1">June 01, 2026</div>
                    <div className="text-xs font-medium text-white/80">Posting of Official Results</div>
                 </div>
              </div>
           </div>
        </div>

        {/* Grade Table Area */}
        <div className="lg:col-span-3 space-y-6">
           <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden shadow-slate-200/30">
              <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
                <h3 className="font-display font-bold text-lg">Detailed Results</h3>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <BookOpen size={14} /> Total Subjects Verified: {grades.filter(g => g.status === 'posted').length}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">A.Y. & Sem</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Course Code</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Instructor</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Grade</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {grades.map((grade, idx) => (
                      <tr key={idx} className="group hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-5">
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-800 text-sm">{grade.year}</span>
                            <span className="text-[10px] font-bold text-isat-navy uppercase">{grade.sem} Semester</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex flex-col">
                            <span className="font-bold text-isat-navy text-sm">{grade.code}</span>
                            <span className="text-xs text-slate-400 font-medium whitespace-nowrap">{grade.title}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="text-xs font-semibold text-slate-600">{grade.instructor}</span>
                        </td>
                        <td className="px-6 py-5 text-center">
                          <span className={cn(
                            "text-lg font-display font-bold",
                            grade.grade === 0 ? "text-slate-200" : 
                            grade.grade <= 1.5 ? "text-emerald-600" : "text-amber-600"
                          )}>
                            {grade.grade === 0 ? 'N/A' : grade.grade.toFixed(2)}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          {grade.status === 'posted' ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded ring-1 ring-emerald-100">
                              <ShieldCheck size={10} /> POSTED
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded ring-1 ring-amber-100">
                              <History size={10} /> PENDING
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
           </div>

           <div className="p-8 bg-blue-50/50 rounded-2xl border border-blue-100 flex gap-4">
              <div className="shrink-0 p-3 bg-isat-navy text-white rounded-xl">
                 <Info size={24} />
              </div>
              <div>
                 <h4 className="font-bold text-isat-navy">Grade Transmutation & Appeals</h4>
                 <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                   Grades shown are official and follow the ISAT U Transmutation Table. 
                   If you believe a numeric entry is incorrect, you must submit a formal appeal to your College Dean 
                   within 5 working days of the "Posted" date.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function ShieldCheck({ size = 12, className = '' }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
