import { useState } from 'react';
import { 
  User as UserIcon, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Edit3, 
  Lock,
  Camera,
  ChevronRight,
  Save,
  X
} from 'lucide-react';
import { User } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { doc, updateDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';

interface ProfileProps {
  user: User;
}

export default function Profile({ user }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    address: user.address || '',
    contact: user.contact || '',
    email: user.email || ''
  });

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateDoc(doc(db, 'users', user.id), {
        ...formData
      });
      // We rely on App.tsx onAuthStateChanged to refresh the user state (if it includes profile sync)
      // or we just window.location.reload() for simplicity in this demo if state management is local
      setIsEditing(false);
      window.location.reload(); 
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${user.id}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto pb-20 text-slate-800">
      <div className="mb-10">
         <h1 className="text-4xl font-display font-bold">Profile Settings</h1>
         <p className="text-slate-500 mt-2 font-medium">Manage your personal information and account security.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Avatar & Basic Info */}
        <div className="lg:col-span-4 space-y-6">
           <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
              <div className="h-32 bg-isat-navy relative">
                 <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
                    <div className="relative group">
                       <div className="w-32 h-32 bg-slate-100 rounded-3xl border-4 border-white shadow-xl flex items-center justify-center text-3xl font-bold font-display text-slate-400 group-hover:border-isat-gold transition-all overflow-hidden">
                          {user.firstName[0]}{user.lastName[0]}
                       </div>
                       <button className="absolute bottom-1 right-1 p-2 bg-isat-gold text-isat-navy rounded-xl shadow-lg border-2 border-white hover:scale-110 active:scale-95 transition-all">
                          <Camera size={18} />
                       </button>
                    </div>
                 </div>
              </div>
              <div className="pt-20 pb-8 px-8 text-center">
                 <h2 className="text-2xl font-display font-bold text-slate-800">{user.firstName} {user.lastName}</h2>
                 <p className="text-sm font-bold text-isat-navy uppercase tracking-widest bg-isat-navy/5 px-3 py-1 rounded-full w-fit mx-auto mt-2">
                    {user.role}
                 </p>
                 
                 <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                       <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Student ID</div>
                       <div className="text-sm font-bold text-slate-800">{user.studentId}</div>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                       <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Status</div>
                       <div className="text-sm font-bold text-emerald-600">Active</div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-slate-900 rounded-3xl p-8 text-white">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                 <ShieldCheck size={20} className="text-isat-gold" /> Verification
              </h3>
              <div className="space-y-4">
                 <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Email Verified</span>
                    <span className="font-bold text-emerald-400">Yes</span>
                 </div>
                 <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Identity Document</span>
                    <span className="font-bold text-emerald-400">Verified</span>
                 </div>
                 <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Registrar Validation</span>
                    <span className="font-bold text-isat-gold">Complete</span>
                 </div>
              </div>
           </div>
        </div>

        {/* Right Column: Detailed Forms */}
        <div className="lg:col-span-8 space-y-6">
           <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-10">
              <div className="flex items-center justify-between mb-10">
                 <h3 className="text-2xl font-display font-bold">Personal Information</h3>
                 <div className="flex gap-2">
                    {isEditing ? (
                       <>
                          <button 
                            onClick={() => setIsEditing(false)}
                            className="flex items-center gap-2 text-slate-500 font-bold text-sm bg-slate-100 px-4 py-2 rounded-xl hover:bg-slate-200 transition-all font-display"
                          >
                             <X size={18} /> Cancel
                          </button>
                          <button 
                            onClick={handleSave}
                            disabled={isSaving}
                            className="flex items-center gap-2 text-white font-bold text-sm bg-emerald-600 px-4 py-2 rounded-xl hover:bg-emerald-700 transition-all font-display disabled:opacity-50"
                          >
                             {isSaving ? <span className="animate-pulse">Saving...</span> : <><Save size={18} /> Save Changes</>}
                          </button>
                       </>
                    ) : (
                       <button 
                        onClick={() => setIsEditing(true)}
                        className="flex items-center gap-2 text-isat-navy font-bold text-sm bg-isat-navy/5 px-4 py-2 rounded-xl hover:bg-isat-navy/10 transition-all font-display"
                       >
                          <Edit3 size={18} /> Edit Profile
                       </button>
                    )}
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-6">
                    <div>
                       <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">College Affiliation</label>
                       <div className="font-bold text-slate-800">{user.college || 'Not Assigned'}</div>
                    </div>
                    <div>
                       <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Academic Program</label>
                       <div className="font-bold text-slate-800">{user.program || 'Not Assigned'}</div>
                    </div>
                    <div>
                       <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Year Level</label>
                       <div className="font-bold text-slate-800">YR {user.yearLevel || '--'}</div>
                    </div>
                 </div>

                 <div className="space-y-6">
                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                       <div className="p-2.5 bg-white text-isat-navy rounded-xl shadow-sm">
                         <Mail size={18} />
                       </div>
                       <div className="flex-1">
                          <span className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Email Address</span>
                          {isEditing ? (
                            <input 
                              type="email" 
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                              className="w-full text-sm font-bold text-slate-700 bg-white border border-slate-200 rounded px-2 py-1 focus:ring-1 focus:ring-isat-navy focus:outline-none"
                            />
                          ) : (
                            <span className="text-sm font-bold text-slate-700">{user.email || 'None'}</span>
                          )}
                       </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                       <div className="p-2.5 bg-white text-isat-navy rounded-xl shadow-sm">
                         <Phone size={18} />
                       </div>
                       <div className="flex-1">
                          <span className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Contact Number</span>
                          {isEditing ? (
                            <input 
                              type="text" 
                              value={formData.contact}
                              onChange={(e) => setFormData({...formData, contact: e.target.value})}
                              className="w-full text-sm font-bold text-slate-700 bg-white border border-slate-200 rounded px-2 py-1 focus:ring-1 focus:ring-isat-navy focus:outline-none"
                            />
                          ) : (
                            <span className="text-sm font-bold text-slate-700">{user.contact || 'None'}</span>
                          )}
                       </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                       <div className="p-2.5 bg-white text-isat-navy rounded-xl shadow-sm">
                         <MapPin size={18} />
                       </div>
                       <div className="flex-1">
                          <span className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Physical Address</span>
                          {isEditing ? (
                            <input 
                              type="text" 
                              value={formData.address}
                              onChange={(e) => setFormData({...formData, address: e.target.value})}
                              className="w-full text-sm font-bold text-slate-700 bg-white border border-slate-200 rounded px-2 py-1 focus:ring-1 focus:ring-isat-navy focus:outline-none"
                            />
                          ) : (
                            <span className="text-sm font-bold text-slate-700">{user.address || 'None'}</span>
                          )}
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-10">
              <h3 className="text-2xl font-display font-bold mb-8">Security & Access</h3>
              <div className="space-y-4">
                 <button className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-isat-navy transition-all">
                    <div className="flex items-center gap-4">
                       <div className="p-2.5 bg-white text-slate-400 rounded-xl group-hover:text-isat-navy">
                          <Lock size={18} />
                       </div>
                       <div className="text-left font-display">
                          <div className="font-bold text-slate-800">Change Password</div>
                          <div className="text-xs text-slate-400">Surname is used as initial password</div>
                       </div>
                    </div>
                    <ChevronRight size={20} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
