import React, { useState, useEffect, useRef } from 'react';
import { useAuth, DEMO_ACCOUNTS } from '../../context/AuthContext';
import { AppView } from '../../types';
import { RoleBadge } from '../auth/RoleBadge';
import {
  Menu,
  Sparkles,
  User,
  LogOut,
  ChevronDown,
  Search,
  Check,
  Shield,
  Layers,
  GraduationCap,
  BookOpen,
} from 'lucide-react';

interface TopBarProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  onOpenMobileMenu: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentView,
  onViewChange,
  onOpenMobileMenu,
}) => {
  const { user, logout, quickLogin } = useAuth();
  const [showPersonaMenu, setShowPersonaMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const personaRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (personaRef.current && !personaRef.current.contains(event.target as Node)) {
        setShowPersonaMenu(false);
      }
      if (userRef.current && !userRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  const viewTitles: Record<AppView, { title: string; category: string }> = {
    overview: { title: 'Command Center', category: 'Overview & Telemetry' },
    chat: { title: 'AI Academic Assistant', category: 'Conversational Intelligence' },
    marks: { title: 'Examination & Assessment Records', category: 'Academic Telemetry' },
    attendance: { title: 'Attendance Analytics', category: 'Academic Telemetry' },
    fees: { title: 'Fee Ledger & Financial Dues', category: 'Finance & Accounts' },
    timetable: { title: 'Master Schedule & Timetable', category: 'Academic Operations' },
    subjects: { title: 'Curriculum & Course Catalog', category: 'Academic Operations' },
    faculty_classes: { title: 'Assigned Teaching Batches', category: 'Faculty Portal' },
    admin: { title: 'System Security & Audit Trail', category: 'Governance & RBAC' },
    profile: { title: 'Academic Dossier', category: 'Identity & Access' },
  };

  const currentInfo = viewTitles[currentView] || { title: 'College ERP', category: 'Command Center' };

  return (
    <header className="h-16 border-b border-cyber-border bg-cyber-950/80 backdrop-blur-xl sticky top-0 z-30 px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile Toggle & Breadcrumbs */}
      <div className="flex items-center gap-3 sm:gap-4 overflow-hidden">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 border border-cyber-border transition"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 overflow-hidden">
          <span className="hidden sm:inline-block text-[11px] font-mono font-semibold text-slate-400 uppercase tracking-wider">
            {currentInfo.category}
          </span>
          <span className="hidden sm:inline-block text-slate-600">/</span>
          <h2 className="text-sm sm:text-base font-bold text-white tracking-tight truncate">
            {currentInfo.title}
          </h2>
        </div>
      </div>

      {/* Center: Quick AI Prompt Launcher */}
      <div className="hidden md:flex flex-1 max-w-md mx-2">
        <button
          type="button"
          onClick={() => onViewChange('chat')}
          className="w-full flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-cyber-900/80 hover:bg-cyber-850 border border-cyber-border hover:border-sky-500/40 text-left text-xs transition group shadow-inner"
        >
          <div className="flex items-center gap-2 text-slate-400 group-hover:text-slate-200 truncate">
            <Search className="w-3.5 h-3.5 text-sky-400" />
            <span className="truncate">Ask AI: marks, attendance, schedule, fees...</span>
          </div>
          <span className="flex items-center gap-1 font-mono text-[10px] bg-cyber-950 px-1.5 py-0.5 rounded border border-cyber-border text-slate-400">
            <span>AI Core</span>
          </span>
        </button>
      </div>

      {/* Right: Persona Switcher, User Menu & Logout */}
      <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
        {/* Quick Role / Persona Switcher Dropdown */}
        <div className="relative" ref={personaRef}>
          <button
            type="button"
            onClick={() => setShowPersonaMenu(!showPersonaMenu)}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-cyber-900 hover:bg-cyber-850 border border-cyber-border hover:border-sky-500/30 transition text-xs group"
            title="Switch demo persona account"
          >
            <Layers className="w-3.5 h-3.5 text-sky-400 group-hover:rotate-45 transition-transform" />
            <div className="text-left hidden sm:block">
              <div className="font-semibold text-slate-200 leading-none truncate max-w-[100px]">
                {user.full_name.split(' ')[0]}
              </div>
              <div className="text-[9px] text-slate-400 font-mono capitalize">{user.role}</div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-0.5" />
          </button>

          {showPersonaMenu && (
            <div className="absolute right-0 mt-2 w-72 p-2 rounded-2xl bg-cyber-950 border border-cyber-border shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-2 border-b border-cyber-border mb-1">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Instant Persona Switcher</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Switch roles instantly to test RBAC & view custom records.
                </p>
              </div>

              <div className="space-y-1">
                {(Object.keys(DEMO_ACCOUNTS) as Array<keyof typeof DEMO_ACCOUNTS>).map((key) => {
                  const acc = DEMO_ACCOUNTS[key];
                  const isCurrent = user.email === acc.email;
                  const Icon =
                    acc.role === 'student'
                      ? GraduationCap
                      : acc.role === 'faculty'
                      ? BookOpen
                      : Shield;

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        quickLogin(key);
                        setShowPersonaMenu(false);
                      }}
                      className={`w-full p-2.5 rounded-xl text-left text-xs transition flex items-center justify-between ${
                        isCurrent
                          ? 'bg-sky-500/20 text-white font-semibold border border-sky-500/40 shadow-glow-cyan'
                          : 'hover:bg-cyber-850 text-slate-300 hover:text-white border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`p-1.5 rounded-lg ${
                            acc.role === 'student'
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : acc.role === 'faculty'
                              ? 'bg-indigo-500/10 text-indigo-400'
                              : 'bg-amber-500/10 text-amber-400'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <div className="font-semibold">{acc.label.split('(')[0]}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{acc.email}</div>
                        </div>
                      </div>
                      {isCurrent && <Check className="w-4 h-4 text-sky-400" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Flyout */}
        <div className="relative" ref={userRef}>
          <button
            type="button"
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-cyber-900 hover:bg-cyber-850 border border-cyber-border transition"
          >
            <div className="w-7 h-7 rounded-lg bg-sky-500/20 border border-sky-500/30 text-sky-300 flex items-center justify-center font-bold text-xs">
              {user.full_name.charAt(0)}
            </div>
            <div className="hidden xl:block text-left">
              <div className="text-xs font-semibold text-slate-200 truncate max-w-[120px]">
                {user.full_name}
              </div>
            </div>
            <RoleBadge role={user.role} showIcon={false} />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-64 p-2 rounded-2xl bg-cyber-950 border border-cyber-border shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="p-3 border-b border-cyber-border mb-1">
                <div className="font-semibold text-xs text-white">{user.full_name}</div>
                <div className="text-[11px] text-slate-400 font-mono truncate">{user.email}</div>
                <div className="mt-2">
                  <RoleBadge role={user.role} />
                </div>
              </div>

              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    onViewChange('profile');
                    setShowUserMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-cyber-850 transition"
                >
                  <User className="w-3.5 h-3.5 text-sky-400" />
                  <span>Academic Dossier</span>
                </button>

                <button
                  type="button"
                  onClick={logout}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-500/10 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
