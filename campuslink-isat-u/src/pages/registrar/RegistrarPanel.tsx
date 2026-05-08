import { 
  Users, 
  ShieldCheck, 
  GraduationCap, 
  UserPlus, 
  Search, 
  Filter,
  ArrowUpRight,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Clock,
  ExternalLink
} from 'lucide-react';
import { User } from '../../types';
import { motion } from 'motion/react';
import { useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface RegistrarPanelProps {
  user: User;
}

export default function RegistrarPanel({ user }: RegistrarPanelProps) {
  const [activeTab, setActiveTab] = useState<'queue' | 'students'>('queue');

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
           <div className="flex items-center gap-2 text-isat-navy font-bold text-xs uppercase tracking-widest bg-isat-navy/5 px-3 py-1 rounded-full w-fit mb-3 border border-isat-navy/10">
             Office of the University Registrar
           </div>
           <h1 className="text-4xl font-display font-bold">Oversight Panel</h1>
           <p className="text-slate-500 mt-2 font-medium">Manage student records, audit enrollments, and certify academic results.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-isat-navy text-white px-8 py-3.5 rounded-xl font-bold flex items-center gap-3 shadow-xl shadow-isat-navy/10 hover:bg-isat-navy/90 hover:scale-[1.02] transition-all">
            <UserPlus size={20} /> Provision New Account
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Pending Enrollments', value: '142', subValue: 'Action Required', color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Active Students', value: '2,840', subValue: 'A.Y. 2023-2024', color: 'text-isat-navy', bg: 'bg-isat-navy/5' },
          { label: 'Unposted Grades', value: '12 Sections', subValue: 'From 4 Depts', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Dropped Requests', value: '4', subValue: 'Pending Approval', color: 'text-red-600', bg: 'bg-red-50' },
        ].map((stat, i) => (
          <div key={i} className={cn("p-5 rounded-2xl border border-slate-100 shadow-sm", stat.bg)}>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</div>
            <div className={cn("text-3xl font-display font-bold mb-1", stat.color)}>{stat.value}</div>
            <div className="text-[10px] font-semibold text-slate-500 uppercase">{stat.subValue}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="flex items-center px-8 border-b border-slate-100 overflow-x-auto">
          {[
            { id: 'queue', label: 'Enrollment Queue', icon: Clock },
            { id: 'students', label: 'Student Directory', icon: Users },
            { id: 'grades', label: 'Grade Posting', icon: GraduationCap }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-8 py-6 text-sm font-bold flex items-center gap-3 border-b-2 transition-all whitespace-nowrap",
                activeTab === tab.id 
                  ? "border-isat-navy text-isat-navy" 
                  : "border-transparent text-slate-400 hover:text-slate-600"
              )}
            >
              <tab.icon size={18} /> {tab.label}
              {tab.id === 'queue' && <span className="px-2 py-0.5 bg-isat-navy text-white text-[10px] rounded-full">142</span>}
            </button>
          ))}
        </div>

        <div className="p-8">
           <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div className="relative flex-1 max-w-lg">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder={`Search ${activeTab}...`}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-isat-navy/10 transition-all font-medium text-sm"
                />
              </div>
              <div className="flex items-center gap-2">
                <button className="p-3 bg-slate-50 text-slate-500 rounded-xl hover:bg-slate-100 transition-all border border-slate-100">
                  <Filter size={20} />
                </button>
                <button className="flex items-center gap-2 px-6 py-3.5 bg-slate-50 text-slate-700 rounded-xl hover:bg-slate-100 transition-all border border-slate-100 font-bold text-sm">
                  Batch Action <MoreVertical size={16} />
                </button>
              </div>
           </div>

           <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-50">
                    <th className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Student / ID</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Submitted</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Audit</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                   {[
                     { name: 'Michael Angelo', id: '2021-00213', type: 'Enrollment', date: '2 hours ago', audit: 'Clear' },
                     { name: 'Janine Dela Cruz', id: '2021-99823', type: 'Add/Drop', date: '5 hours ago', audit: 'Conflict' },
                     { name: 'Roberto Tan', id: '2022-00561', type: 'Enrollment', date: 'Yesterday', audit: 'Clear' },
                     { name: 'Elena Gomez', id: '2021-77123', type: 'Enrollment', date: 'Yesterday', audit: 'Clear' },
                   ].map((item, idx) => (
                     <tr key={idx} className="group hover:bg-slate-50/50 transition-colors">
                       <td className="px-4 py-5">
                         <div className="flex flex-col">
                           <span className="font-bold text-slate-800 text-sm">{item.name}</span>
                           <span className="text-[10px] font-bold text-slate-400">{item.id}</span>
                         </div>
                       </td>
                       <td className="px-4 py-5">
                         <span className="text-xs font-bold text-isat-navy/60 bg-isat-navy/5 px-2 py-0.5 rounded">
                           {item.type}
                         </span>
                       </td>
                       <td className="px-4 py-5 font-medium text-slate-500 text-sm">
                         {item.date}
                       </td>
                       <td className="px-4 py-5 text-center">
                          <span className={cn(
                            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold",
                            item.audit === 'Clear' ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-red-50 text-red-600 border border-red-100"
                          )}>
                             {item.audit === 'Clear' ? <CheckCircle2 size={10} /> : <ShieldCheck size={10} />}
                             {item.audit}
                          </span>
                       </td>
                       <td className="px-4 py-5 text-right">
                          <div className="flex items-center justify-end gap-2">
                             <button className="p-2 text-slate-400 hover:text-isat-navy transition-all" title="View Details">
                               <ExternalLink size={20} />
                             </button>
                             <button className="p-2 text-emerald-500 hover:text-emerald-600 transition-all" title="Approve Request">
                               <CheckCircle2 size={24} />
                             </button>
                             <button className="p-2 text-red-400 hover:text-red-500 transition-all" title="Reject Request">
                               <XCircle size={24} />
                             </button>
                          </div>
                       </td>
                     </tr>
                   ))}
                </tbody>
              </table>
           </div>
        </div>
      </div>
    </div>
  );
}
