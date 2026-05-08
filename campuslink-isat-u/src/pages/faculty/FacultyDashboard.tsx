import { 
  Users, 
  FileSpreadsheet, 
  Send, 
  CheckCircle2, 
  Clock, 
  Search, 
  ChevronRight,
  BookOpen,
  GraduationCap
} from 'lucide-react';
import { User, Course, Grade } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface FacultyDashboardProps {
  user: User;
}

export default function FacultyDashboard({ user }: FacultyDashboardProps) {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);

  // Mock sections handled by the prof
  const sections = [
    { id: 'sec1', code: 'IT-311', title: 'Advanced Web Development', counts: 35, year: '3', schedule: 'MW 8:00AM - 9:30AM' },
    { id: 'sec2', code: 'IT-211', title: 'Web Development 1', counts: 42, year: '2', schedule: 'TTH 1:30PM - 3:00PM' },
  ];

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
           <div className="flex items-center gap-2 text-isat-navy font-bold text-xs uppercase tracking-widest bg-isat-navy/5 px-3 py-1 rounded-full w-fit mb-3 border border-isat-navy/10">
             Faculty Grade Entry Portal
           </div>
           <h1 className="text-4xl font-display font-bold">Class Management</h1>
           <p className="text-slate-500 mt-2 font-medium">Input numeric marks and submit sections for Registrar verification.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sections List */}
        <div className="lg:col-span-4 space-y-4">
           <h3 className="font-display font-bold text-lg text-slate-800 px-1 mb-4 flex items-center gap-2">
             <BookOpen size={20} className="text-isat-navy" /> Assigned Sections
           </h3>
           {sections.map((section) => (
             <button
              key={section.id}
              onClick={() => setSelectedSection(section.id)}
              className={cn(
                "w-full text-left p-5 rounded-2xl border-2 transition-all group flex items-start justify-between",
                selectedSection === section.id 
                  ? "border-isat-navy bg-isat-navy/5 shadow-lg shadow-isat-navy/5" 
                  : "border-white bg-white hover:border-slate-200 shadow-sm"
              )}
             >
                <div className="flex-1 min-w-0">
                   <div className="flex items-center gap-2 mb-1">
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider",
                        selectedSection === section.id ? "bg-isat-navy text-white" : "bg-slate-100 text-slate-500"
                      )}>
                        {section.code}
                      </span>
                      <span className="text-[10px] font-bold text-isat-gold bg-isat-gold/10 px-2 py-0.5 rounded">
                        YR {section.year}
                      </span>
                   </div>
                   <h4 className="font-bold text-slate-800 mb-1 group-hover:text-isat-navy transition-colors truncate">
                     {section.title}
                   </h4>
                   <div className="flex items-center gap-3 text-[10px] font-semibold text-slate-400">
                      <span className="flex items-center gap-1"><Users size={12} /> {section.counts} Students</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {section.schedule}</span>
                   </div>
                </div>
                <ChevronRight size={20} className={cn(
                  "shrink-0 transition-transform mt-2",
                  selectedSection === section.id ? "text-isat-navy translate-x-1" : "text-slate-300"
                )} />
             </button>
           ))}
        </div>

        {/* Grade Entry Table */}
        <div className="lg:col-span-8">
           <AnimatePresence mode="wait">
             {selectedSection ? (
               <motion.div 
                key={selectedSection}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden"
               >
                  <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <div>
                      <h3 className="text-2xl font-display font-bold">Grade Entry Sheet</h3>
                      <p className="text-sm text-slate-500">A.Y. 2023-2024 • 2nd Semester</p>
                    </div>
                    <button className="bg-isat-navy text-white px-6 py-3 rounded-xl font-bold flex items-center gap-3 hover:bg-isat-navy/90 transition-all shadow-lg active:scale-95">
                      <Send size={18} /> Submit to Registrar
                    </button>
                  </div>

                  <div className="p-6 overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest w-1/3">Student Name</th>
                          <th className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Student ID</th>
                          <th className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Numeric Grade</th>
                          <th className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {[
                          { name: 'John Doe', id: '2021-12345', grade: 1.25, status: 'Draft' },
                          { name: 'Jane Smith', id: '2021-00923', grade: 1.5, status: 'Draft' },
                          { name: 'Michael Chen', id: '2021-11223', grade: 0.0, status: 'Not Entered' },
                          { name: 'Sarah Wilson', id: '2021-33445', grade: 2.0, status: 'Draft' },
                        ].map((student, idx) => (
                          <tr key={idx} className="group hover:bg-slate-50/50">
                            <td className="px-4 py-4">
                              <span className="font-bold text-slate-800 block text-sm">{student.name}</span>
                            </td>
                            <td className="px-4 py-4">
                              <span className="text-xs font-semibold text-slate-400">{student.id}</span>
                            </td>
                            <td className="px-4 py-4 text-center">
                               <input 
                                type="number" 
                                step="0.25"
                                defaultValue={student.grade === 0 ? '' : student.grade}
                                className="w-16 px-2 py-1.5 border border-slate-200 rounded-lg text-center font-bold text-isat-navy focus:ring-2 focus:ring-isat-navy outline-none" 
                                placeholder="--"
                               />
                            </td>
                            <td className="px-4 py-4 text-right">
                               <span className={cn(
                                "text-[10px] font-bold px-2 py-1 rounded inline-flex items-center gap-1",
                                student.status === 'Draft' ? "bg-amber-50 text-amber-600" : "bg-slate-100 text-slate-400"
                               )}>
                                 {student.status === 'Draft' ? <Clock size={10} /> : <div className="w-1 h-1 rounded-full bg-slate-400" />}
                                 {student.status}
                               </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium px-8">
                     <div className="flex items-center gap-4">
                        <span>Total: 4</span>
                        <span>Entered: 3</span>
                        <span>Pending: 1</span>
                     </div>
                     <span className="italic">Auto-saved to draft at 12:45 PM</span>
                  </div>
               </motion.div>
             ) : (
               <div className="h-[400px] bg-white rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
                  <FileSpreadsheet size={64} className="mb-4 opacity-20" />
                  <p className="text-xl font-display font-medium">Select a section to begin grade entry</p>
                  <p className="text-sm">Click on any section from the left sidebar to load its student roster.</p>
               </div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
