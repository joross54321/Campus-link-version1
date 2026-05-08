import { 
  History, 
  Search, 
  Filter, 
  BookOpen, 
  Calendar, 
  Download,
  Info
} from 'lucide-react';
import { User, Course } from '../../types';
import { motion } from 'motion/react';
import { useState } from 'react';
import { cn } from '../../lib/utils';

interface AcademicHistoryProps {
  user: User;
}

export default function AcademicHistory({ user }: AcademicHistoryProps) {
  // Mock historical record
  const records = [
    { 
      year: '2022-2023', 
      semester: '1st', 
      gpa: 1.45,
      subjects: [
        { code: 'ENG-101', title: 'Technical Communication', units: 3, grade: 1.25 },
        { code: 'MATH-101', title: 'Calculus 1', units: 5, grade: 1.75 },
        { code: 'PE-101', title: 'Physical Fitness', units: 2, grade: 1.0 },
      ]
    },
    { 
      year: '2022-2023', 
      semester: '2nd', 
      gpa: 1.35,
      subjects: [
        { code: 'IT-102', title: 'Fundamentals of Programming', units: 3, grade: 1.25 },
        { code: 'MATH-102', title: 'Discrete Structure', units: 3, grade: 1.5 },
        { code: 'ENG-102', title: 'Purposive Communication', units: 3, grade: 1.25 },
      ]
    },
    { 
      year: '2023-2024', 
      semester: '1st', 
      gpa: 1.55,
      subjects: [
        { code: 'IT-211', title: 'Web Development 1', units: 3, grade: 1.25 },
        { code: 'IT-212', title: 'Networking 1', units: 3, grade: 1.5 },
        { code: 'IT-213', title: 'Object Oriented Programming', units: 3, grade: 1.75 },
      ]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
           <div className="flex items-center gap-2 text-isat-navy font-bold text-xs uppercase tracking-widest bg-isat-navy/5 px-3 py-1 rounded-full w-fit mb-3 border border-isat-navy/10">
             Historical Academic Preview
           </div>
           <h1 className="text-4xl font-display font-bold">Academic History</h1>
           <p className="text-slate-500 mt-2 font-medium">A chronological record of all subjects and certifications attained.</p>
        </div>
        <button className="bg-isat-navy text-white px-8 py-3.5 rounded-xl font-bold flex items-center gap-3 shadow-xl shadow-isat-navy/10 hover:bg-isat-navy/90 hover:scale-[1.02] transition-all">
          <Download size={20} /> Request Transcript (TOR)
        </button>
      </div>

      <div className="space-y-12">
        {records.reverse().map((record, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group"
          >
             <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-isat-navy text-isat-gold rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                   <Calendar size={24} />
                </div>
                <div>
                   <h3 className="text-2xl font-display font-bold text-slate-800">A.Y. {record.year}</h3>
                   <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-isat-navy uppercase tracking-widest">{record.semester} Semester</span>
                      <span className="w-1 h-1 bg-slate-300 rounded-full" />
                      <span className="text-xs font-bold text-emerald-600">Term GPA: {record.gpa.toFixed(2)}</span>
                   </div>
                </div>
             </div>

             <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden shadow-slate-200/30">
                <div className="overflow-x-auto">
                   <table className="w-full text-left">
                      <thead>
                         <tr className="bg-slate-50/50 border-b border-slate-100">
                            <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Code</th>
                            <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Subject Title</th>
                            <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Units</th>
                            <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Numeric Grade</th>
                         </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                         {record.subjects.map((subject, j) => (
                           <tr key={j} className="hover:bg-slate-50/50 transition-colors">
                              <td className="px-8 py-4 font-bold text-isat-navy text-sm font-display tracking-tight">{subject.code}</td>
                              <td className="px-8 py-4 text-sm font-semibold text-slate-700">{subject.title}</td>
                              <td className="px-8 py-4 text-sm font-bold text-slate-500 text-center">{subject.units.toFixed(1)}</td>
                              <td className="px-8 py-4 text-right">
                                 <span className={cn(
                                   "font-display font-bold text-lg",
                                   subject.grade <= 1.5 ? "text-emerald-600" : "text-amber-600"
                                 )}>
                                    {subject.grade.toFixed(2)}
                                 </span>
                              </td>
                           </tr>
                         ))}
                      </tbody>
                   </table>
                </div>
                <div className="p-5 bg-isat-navy/5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-isat-navy px-8">
                   <div className="flex gap-6">
                      <span>Total Units: {record.subjects.reduce((sum, s) => sum + s.units, 0).toFixed(1)}</span>
                      <span>Passed Subjects: {record.subjects.length}</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <Info size={14} /> Official record archived
                   </div>
                </div>
             </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
