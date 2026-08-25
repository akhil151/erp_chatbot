import React, { useState } from 'react';
import { useAuth, DEMO_ACCOUNTS } from '../../context/AuthContext';
import { RoleBadge } from '../auth/RoleBadge';
import { GraduationCap, MessageSquare, LayoutDashboard, Shield, LogOut, ChevronDown, UserCircle } from 'lucide-react';

interface NavbarProps {
  currentView: 'chat' | 'dashboard' | 'admin';
  onViewChange: (view: 'chat' | 'dashboard' | 'admin') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onViewChange }) => {
  const { user, logout, quickLogin } = useAuth();
  const [showSwitchMenu, setShowSwitchMenu] = useState(false);

  if (!user) return null;

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-6 flex items-center justify-between">
      {/* Brand Identity */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-sm text-white tracking-tight flex items-center gap-1.5">
              <span>CampusAI</span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">
                ERP Bot
              </span>
            </div>
            <div className="text-[10px] text-slate-400">College ERP Intelligent Assistant</div>
          </div>
        </div>

        {/* View Switcher Navigation */}
        <nav className="hidden sm:flex items-center space-x-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => onViewChange('chat')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              currentView === 'chat'
                ? 'bg-brand-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>AI Chatbot</span>
          </button>

          <button
            type="button"
            onClick={() => onViewChange('dashboard')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              currentView === 'dashboard'
                ? 'bg-brand-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Academic Portal</span>
          </button>

          {user.role === 'admin' && (
            <button
              type="button"
              onClick={() => onViewChange('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                currentView === 'admin'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'text-amber-400/80 hover:text-amber-300 hover:bg-amber-500/10'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin & Audits</span>
            </button>
          )}
        </nav>
      </div>

      {/* User Actions & Role Switcher */}
      <div className="flex items-center gap-3">
        {/* Quick Role Switcher Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowSwitchMenu(!showSwitchMenu)}
            className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 transition"
          >
            <UserCircle className="w-4 h-4 text-brand-400" />
            <div className="text-left hidden md:block">
              <div className="text-xs font-semibold text-slate-200 truncate max-w-[120px]">
                {user.full_name}
              </div>
              <div className="text-[10px] text-slate-400">Switch Persona</div>
            </div>
            <RoleBadge role={user.role} showIcon={false} />
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-0.5" />
          </button>

          {showSwitchMenu && (
            <div className="absolute right-0 mt-2 w-64 p-2 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50">
              <div className="px-2 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Switch Test Account
              </div>
              {(Object.keys(DEMO_ACCOUNTS) as Array<keyof typeof DEMO_ACCOUNTS>).map((key) => {
                const acc = DEMO_ACCOUNTS[key];
                return (
                  <button
                    key={key}
                    onClick={() => {
                      quickLogin(key);
                      setShowSwitchMenu(false);
                    }}
                    className={`w-full p-2 rounded-lg text-left text-xs transition flex items-center justify-between ${
                      user.email === acc.email
                        ? 'bg-brand-500/20 text-brand-300 font-semibold border border-brand-500/30'
                        : 'hover:bg-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    <div>
                      <div>{acc.label}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{acc.email}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Logout Button */}
        <button
          type="button"
          onClick={logout}
          className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/10 hover:text-rose-400 text-slate-400 border border-slate-700 transition"
          title="Sign Out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
