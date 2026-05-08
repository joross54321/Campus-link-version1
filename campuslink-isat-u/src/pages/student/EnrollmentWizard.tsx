import { useState, useEffect } from 'react';
import { useNavigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Building2, 
  BookOpen, 
  UserCircle, 
  ChevronRight, 
  Search, 
  Info,
  CheckCircle2,
  Lock,
  ArrowRight,
  ArrowLeft,
  SearchX,
  XCircle,
  Clock
} from 'lucide-react';
import { User, Course } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { getCourses, submitEnrollment, getActiveTerm } from '../../services/academicService';

interface EnrollmentWizardProps {
  user: User;
}

export default function EnrollmentWizard({ user }: EnrollmentWizardProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedCourseIds, setSelectedCourseIds] = useState<string[]>([]);
  
  // Steps progress
  const steps = [
    { id: 1, title: 'Program Details', path: '/enrollment/step1' },
    { id: 2, title: 'Course Selection', path: '/enrollment/step2' },
    { id: 3, title: 'Confirmation', path: '/enrollment/step3' }
  ];

  const currentStep = steps.find(s => location.pathname === s.path) || steps[0];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header & Steps */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-8 text-slate-800">
           <div>
             <h1 className="text-3xl font-display font-bold mb-2">Enrollment Wizard</h1>
             <p className="text-slate-500 font-medium">Standardized registration process</p>
           </div>
           <Link to="/dashboard" className="flex items-center gap-2 text-slate-500 hover:text-isat-navy font-bold transition-colors">
             <ArrowLeft size={18} /> Exit to Dashboard
           </Link>
        </div>

        <div className="flex items-center justify-between relative px-2 text-slate-800">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0 mx-8"></div>
          {steps.map((step) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-md group relative",
                currentStep.id === step.id 
                  ? "bg-isat-navy text-white ring-4 ring-isat-navy/10 scale-110" 
                  : currentStep.id > step.id 
                    ? "bg-emerald-500 text-white" 
                    : "bg-white text-slate-400 border-2 border-slate-200"
              )}>
                {currentStep.id > step.id ? <CheckCircle2 size={20} /> : step.id}
              </div>
              <span className={cn(
                "absolute -bottom-7 text-xs font-bold uppercase tracking-wider whitespace-nowrap",
                currentStep.id === step.id ? "text-isat-navy" : "text-slate-400"
              )}>
                {step.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 min-h-[500px] overflow-hidden flex flex-col text-slate-800">
        <Routes>
          <Route path="/" element={<Step1 user={user} onNext={() => navigate('/enrollment/step2')} />} />
          <Route path="/step1" element={<Step1 user={user} onNext={() => navigate('/enrollment/step2')} />} />
          <Route path="/step2" element={<Step2 user={user} selectedIds={selectedCourseIds} onUpdate={setSelectedCourseIds} onNext={() => navigate('/enrollment/step3')} />} />
          <Route path="/step3" element={<Step3 user={user} selectedIds={selectedCourseIds} />} />
        </Routes>
      </div>
    </div>
  );
}

function Step1({ user, onNext }: { user: User, onNext: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-10 flex-1 flex flex-col"
    >
      <div className="mb-10">
        <div className="flex items-center gap-3 text-isat-gold font-bold text-sm mb-2 uppercase tracking-tight">
          <Building2 size={18} /> Section 1 of 3
        </div>
        <h2 className="text-2xl font-display font-bold">Confirm Academic Details</h2>
        <p className="text-slate-500 mt-2">Verify your current program and college affiliation before selecting subjects.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-auto">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-600 mb-3 uppercase tracking-wider">Assigned College</label>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-4">
               <div className="w-12 h-12 bg-isat-navy text-isat-gold rounded-lg flex items-center justify-center shrink-0">
                 <Building2 size={24} />
               </div>
               <div>
                  <div className="font-bold text-slate-800">{user.college}</div>
                  <div className="text-xs text-slate-400 font-medium">Verified Registration</div>
               </div>
            </div>
          </div>

          <div>
             <label className="block text-sm font-bold text-slate-600 mb-3 uppercase tracking-wider">Degree Program</label>
             <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 text-slate-600 rounded-lg flex items-center justify-center shrink-0">
                  <BookOpen size={24} />
                </div>
                <div>
                   <div className="font-bold text-slate-800">{user.program}</div>
                   <div className="text-xs text-slate-400 font-medium">Current Selection</div>
                </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
           <div className="p-6 border-2 border-slate-100 rounded-2xl flex flex-col items-center justify-center text-center">
              <span className="text-xs font-bold text-slate-400 uppercase mb-2">Year Level</span>
              <span className="text-4xl font-display font-bold text-isat-navy">0{user.yearLevel}</span>
           </div>
           <div className="p-6 border-2 border-slate-100 rounded-2xl flex flex-col items-center justify-center text-center">
              <span className="text-xs font-bold text-slate-400 uppercase mb-2">Max Units</span>
              <span className="text-4xl font-display font-bold text-isat-navy">{user.maxUnits}</span>
           </div>
           <div className="col-span-2 p-4 bg-isat-navy/5 rounded-xl flex gap-3 text-sm text-isat-navy font-medium">
              <Info size={20} className="shrink-0" />
              If any of this information is incorrect, please contact the Registrar's Office before proceeding.
           </div>
        </div>
      </div>

      <div className="flex justify-end pt-8 mt-8 border-t border-slate-100">
        <button 
          onClick={onNext}
          className="bg-isat-navy text-white px-10 py-3.5 rounded-xl font-bold flex items-center gap-3 hover:bg-isat-navy/90 transition-all shadow-lg active:scale-95"
        >
          Continue to Course Selection <ArrowRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}

function Step2({ user, selectedIds, onUpdate, onNext }: { user: User, selectedIds: string[], onUpdate: (ids: string[]) => void, onNext: () => void }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalUnits, setTotalUnits] = useState(0);

  useEffect(() => {
    const fetchCourses = async () => {
      const data = await getCourses();
      setCourses(data);
      setLoading(false);
      
      // Calculate initial units if selectedIds has data
      const selected = data.filter(c => selectedIds.includes(c.id));
      setTotalUnits(selected.reduce((acc, curr) => acc + curr.units, 0));
    };
    fetchCourses();
  }, []);

  // Mock passed subjects for prerequisite check
  const passedSubjects = ['IT-211', 'IT-212'];

  const toggleCourse = (course: Course) => {
    if (selectedIds.includes(course.id)) {
      onUpdate(selectedIds.filter(id => id !== course.id));
      setTotalUnits(prev => prev - course.units);
    } else {
      // Check units cap
      if (totalUnits + course.units > (user.maxUnits || 26)) {
        alert('Maximum unit capacity reached');
        return;
      }
      // Prerequisite check
      const missingPrereqs = (course.prerequisites || []).filter(p => !passedSubjects.includes(p));
      if (missingPrereqs.length > 0) {
        return;
      }

      onUpdate([...selectedIds, course.id]);
      setTotalUnits(prev => prev + course.units);
    }
  };

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase()) || 
    c.code.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="p-20 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-isat-navy"></div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex-1 flex flex-col h-full"
    >
      <div className="p-10 pb-0 shrink-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
           <div>
             <h2 className="text-2xl font-display font-bold">Select Subjects</h2>
             <p className="text-slate-500">Pick courses that align with your curriculum and schedules.</p>
           </div>
           <div className="bg-isat-navy text-white px-6 py-3 rounded-2xl flex items-center gap-6 shadow-xl shadow-isat-navy/10 border border-white/10">
              <div className="flex flex-col">
                 <span className="text-[10px] uppercase font-bold text-blue-100/50">Units Enrolled</span>
                 <span className="text-xl font-display font-bold text-isat-gold">{totalUnits} / {user.maxUnits || 26}</span>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="flex flex-col">
                 <span className="text-[10px] uppercase font-bold text-blue-100/50">Subjects</span>
                 <span className="text-xl font-display font-bold">{selectedIds.length}</span>
              </div>
           </div>
        </div>

        <div className="relative mb-6">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
           <input 
            type="text" 
            placeholder="Search subject code or title..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-isat-navy focus:border-transparent transition-all font-medium"
           />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-10 pb-10 min-h-0 space-y-4">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => {
            const isFull = (course.enrolled || 0) >= (course.slots || 40);
            const isSelected = selectedIds.includes(course.id);
            const missingPrereqs = (course.prerequisites || []).filter(p => !passedSubjects.includes(p));
            const isLocked = missingPrereqs.length > 0;
            const isAdvanced = course.yearLevel > (user.yearLevel || 0);

            return (
              <div 
                key={course.id}
                onClick={() => !isLocked && !isFull && toggleCourse(course)}
                className={cn(
                  "p-5 rounded-2xl border-2 transition-all cursor-pointer group flex items-center justify-between gap-6",
                  isSelected 
                    ? "border-isat-navy bg-isat-navy/5 shadow-md" 
                    : "border-slate-100 hover:border-slate-200 hover:bg-slate-50",
                  isLocked && "opacity-60 cursor-not-allowed bg-slate-50 grayscale",
                  isFull && !isSelected && "opacity-80 cursor-not-allowed"
                )}
              >
                <div className="flex-1 min-w-0">
                   <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs font-bold font-display px-2.5 py-0.5 bg-slate-200 text-slate-600 rounded uppercase tracking-wider group-hover:bg-isat-navy group-hover:text-white transition-colors">
                        {course.code}
                      </span>
                      {isAdvanced && (
                        <span className="text-[10px] font-bold bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full border border-amber-100">
                          Advanced Enrollment
                        </span>
                      )}
                      {isFull && (
                        <span className="text-[10px] font-bold bg-red-50 text-red-600 px-2 py-0.5 rounded-full border border-red-100">
                          Section Full
                        </span>
                      )}
                   </div>
                   <h4 className="font-bold text-lg text-slate-800">{course.title}</h4>
                   <div className="flex items-center gap-4 mt-2 text-xs font-semibold text-slate-500">
                      <span className="flex items-center gap-1.5"><Clock size={14} /> {course.units} Units</span>
                      <span className="flex items-center gap-1.5"><ChevronRight size={14} /> Year {course.yearLevel} • Sem {course.semester}</span>
                      <span className="flex items-center gap-1.5">
                        <UserCircle size={14} /> {course.enrolled || 0}/{course.slots || 40} Enrolled
                      </span>
                   </div>

                   {isLocked && (
                     <div className="mt-3 flex items-center gap-2 text-xs font-bold text-red-500 bg-red-50 p-2 rounded-lg border border-red-100 w-fit">
                       <Lock size={12} /> Prerequisite Not Met: {missingPrereqs.join(', ')}
                     </div>
                   )}
                </div>

                <div className="shrink-0">
                   {isSelected ? (
                     <div className="w-10 h-10 bg-isat-navy text-white rounded-full flex items-center justify-center shadow-lg transform scale-110">
                       <CheckCircle2 size={24} />
                     </div>
                   ) : (
                     <div className={cn(
                      "w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-400 group-hover:border-isat-navy group-hover:text-isat-navy transition-all",
                      isLocked && "group-hover:border-slate-200 group-hover:text-slate-400"
                     )}>
                       {isLocked ? <Lock size={20} /> : <div className="w-4 h-4 rounded-full bg-slate-200 hidden group-hover:block" />}
                     </div>
                   )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
             <SearchX size={64} className="mb-4 text-slate-200" />
             <p className="text-xl font-display font-medium">No subjects found</p>
          </div>
        )}
      </div>

      <div className="p-10 border-t border-slate-100 flex items-center justify-between shrink-0 bg-slate-50/50">
        <button 
          onClick={() => navigate('/enrollment/step1')}
          className="px-8 py-3.5 rounded-xl font-bold flex items-center gap-3 text-slate-500 hover:text-slate-800 transition-all font-display"
        >
          <ArrowLeft size={20} /> Back
        </button>
        <button 
          onClick={() => selectedIds.length > 0 && onNext()}
          disabled={selectedIds.length === 0}
          className={cn(
            "px-10 py-3.5 rounded-xl font-bold flex items-center gap-3 transition-all shadow-lg active:scale-95",
            selectedIds.length > 0 
              ? "bg-isat-navy text-white hover:bg-isat-navy/90" 
              : "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
          )}
        >
          Review Selection <ArrowRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}

function Step3({ user, selectedIds }: { user: User, selectedIds: string[] }) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      const term = await getActiveTerm();
      if (term) {
        await submitEnrollment(user.id, term.id, selectedIds);
        setIsSuccess(true);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to submit enrollment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-10 flex-1 flex flex-col items-center justify-center text-center"
      >
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-8 animate-bounce">
           <CheckCircle2 size={48} />
        </div>
        <h2 className="text-4xl font-display font-bold text-slate-800 mb-4">Enrollment Initialized</h2>
        <p className="text-slate-500 max-w-md text-lg mb-10">
          Your subject selection has been submitted to the Registrar. 
          Expect a review within 24-48 hours.
        </p>

        <div className="flex flex-col gap-4 w-full max-w-sm">
           <button 
            onClick={() => navigate('/load')}
            className="w-full bg-isat-navy text-white py-4 rounded-2xl font-bold shadow-xl shadow-isat-navy/10 hover:scale-[1.02] active:scale-95 transition-all"
           >
             View Pending Study Load
           </button>
           <button 
            onClick={() => navigate('/dashboard')}
            className="w-full bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all font-display"
           >
             Return to Dashboard
           </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-10 flex-1 flex flex-col items-center justify-center text-center"
    >
      <div className="w-20 h-20 bg-isat-gold/10 text-isat-gold rounded-full flex items-center justify-center mb-6">
         <Info size={40} />
      </div>
      <h2 className="text-3xl font-display font-bold text-isat-navy mb-4">Ready to Submit?</h2>
      <p className="text-slate-500 max-w-md mb-8 italic">
        "I hereby confirm that the subjects selected above are correct and align with my curriculum. 
        I understand that changes after submission require Registrar approval."
      </p>
      
      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 w-full max-w-md mb-10 text-left">
         <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Summary</h4>
         <div className="space-y-3">
            <div className="flex justify-between font-bold">
               <span className="text-slate-500">Selected Subjects</span>
               <span className="text-isat-navy">{selectedIds.length} Items</span>
            </div>
            <div className="flex justify-between font-bold">
               <span className="text-slate-500">Total Units</span>
               <span className="text-isat-gold">Verified in next step</span>
            </div>
         </div>
      </div>

      <div className="flex gap-4 w-full max-w-md">
         <button 
          onClick={() => navigate('/enrollment/step2')}
          className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-200 transition-all"
         >
           Review Again
         </button>
         <button 
          onClick={handleFinalSubmit}
          disabled={isSubmitting}
          className="flex-1 bg-emerald-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all disabled:opacity-50"
         >
           {isSubmitting ? 'Submitting...' : 'Confirm Enrollment'}
         </button>
      </div>
    </motion.div>
  );
}
