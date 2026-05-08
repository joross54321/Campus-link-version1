import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  User as UserIcon, 
  BookOpen, 
  ClipboardList, 
  History, 
  GraduationCap,
  LogOut,
  Settings,
  ShieldCheck,
  Bell,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { User } from '../types';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LayoutProps {
  user: User;
  onLogout: () => void;
}

export default function Layout({ user, onLogout }: LayoutProps) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const studentNav = [
    { title: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { title: 'Enrollment', icon: ClipboardList, path: '/enrollment' },
    { title: 'Study Load', icon: BookOpen, path: '/load' },
    { title: 'Academic History', icon: History, path: '/history' },
    { title: 'Grades', icon: GraduationCap, path: '/grades' },
    { title: 'Profile', icon: UserIcon, path: '/profile' },
  ];

  const facultyNav = [
    { title: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { title: 'Faculty Portal', icon: ClipboardList, path: '/faculty' },
    { title: 'Profile', icon: UserIcon, path: '/profile' },
  ];

  const registrarNav = [
    { title: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { title: 'Registrar Panel', icon: ShieldCheck, path: '/registrar' },
    { title: 'System Settings', icon: Settings, path: '/settings' },
    { title: 'Profile', icon: UserIcon, path: '/profile' },
  ];

  const navItems = user.role === 'student' ? studentNav : 
                   user.role === 'professor' ? facultyNav : registrarNav;

  return (
    <div className="min-h-screen bg-slate-50 flex overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-isat-navy text-white flex flex-col shadow-2xl z-20"
      >
        <div className="h-20 flex items-center px-6 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
            <div className="w-10 h-10 bg-isat-gold rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-isat-gold/20">
              <GraduationCap className="text-isat-navy" size={24} />
            </div>
            <AnimatePresence>
              {isSidebarOpen && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="font-display font-bold text-xl tracking-tight"
                >
                  CampusLink
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all group relative",
                isActive 
                  ? "bg-isat-gold text-isat-navy font-bold shadow-lg shadow-isat-gold/10" 
                  : "text-blue-100/60 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon size={22} className={cn("shrink-0 transition-transform", "group-hover:scale-110")} />
              <AnimatePresence>
                {isSidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="whitespace-nowrap overflow-hidden transition-all duration-300"
                  >
                    {item.title}
                  </motion.span>
                )}
              </AnimatePresence>
              {!isSidebarOpen && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-isat-navy text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {item.title}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-white/10">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-blue-100/60 hover:bg-red-500/10 hover:text-red-400 transition-all group"
          >
            <LogOut size={22} className="shrink-0" />
            <AnimatePresence>
              {isSidebarOpen && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="whitespace-nowrap overflow-hidden"
                >
                  Sign Out
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 z-10 sticky top-0">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
            >
              {isSidebarOpen ? <Menu size={24} /> : <Menu size={24} />}
            </button>
            <div className="flex items-center gap-2 text-sm text-slate-400">
               <span className="font-semibold text-slate-600">ISAT U</span>
               <ChevronRight size={14} />
               <span className="font-medium">Portal</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col items-end mr-2">
              <span className="text-sm font-bold text-slate-800 leading-tight">
                {user.firstName} {user.lastName}
              </span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-isat-navy bg-isat-navy/5 px-2 py-0.5 rounded">
                {user.role}
              </span>
            </div>
            
            <button className="relative p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
              <Bell size={22} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="w-10 h-10 bg-slate-100 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-400 font-bold hover:border-isat-navy transition-colors cursor-pointer">
              {user.firstName[0]}{user.lastName[0]}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-8 relative scroll-smooth bg-slate-50/50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
