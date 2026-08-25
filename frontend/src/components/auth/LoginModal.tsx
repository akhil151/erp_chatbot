import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Lock, Mail, GraduationCap, BookOpen, ShieldCheck, AlertCircle, Sparkles } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose?: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen }) => {
  const { login, quickLogin, isLoading } = useAuth();
  const [email, setEmail] = useState('arun.student@college.edu');
  const [password, setPassword] = useState('Password@123');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || 'Login failed');
    }
  };

  const handleQuick = async (role: 'student' | 'student2' | 'faculty' | 'admin') => {
    setError(null);
    try {
      await quickLogin(role);
    } catch (err: any) {
      setError(err.message || 'Quick login failed');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-md p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl relative overflow-hidden">
        {/* Decorative ambient gradient */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="text-center mb-6 relative">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/30 text-brand-400 mb-3">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">College ERP AI Portal</h2>
          <p className="text-sm text-slate-400 mt-1">Authenticate to access ERP records & conversational assistant</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Quick Demo Accounts Selection */}
        <div className="mb-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>1-Click Demo Personas</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuick('student')}
              disabled={isLoading}
              className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700/80 hover:border-emerald-500/40 text-left transition text-xs group"
            >
              <GraduationCap className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition" />
              <div>
                <div className="font-semibold text-slate-200">Arun (Student)</div>
                <div className="text-[10px] text-slate-400">CSE Sem 5A</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleQuick('student2')}
              disabled={isLoading}
              className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700/80 hover:border-emerald-500/40 text-left transition text-xs group"
            >
              <GraduationCap className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition" />
              <div>
                <div className="font-semibold text-slate-200">Priya (Student)</div>
                <div className="text-[10px] text-slate-400">CSE Sem 5A</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleQuick('faculty')}
              disabled={isLoading}
              className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700/80 hover:border-indigo-500/40 text-left transition text-xs group"
            >
              <BookOpen className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition" />
              <div>
                <div className="font-semibold text-slate-200">Dr. Rajesh</div>
                <div className="text-[10px] text-slate-400">Faculty (CSE)</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleQuick('admin')}
              disabled={isLoading}
              className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700/80 hover:border-amber-500/40 text-left transition text-xs group"
            >
              <ShieldCheck className="w-4 h-4 text-amber-400 group-hover:scale-110 transition" />
              <div>
                <div className="font-semibold text-slate-200">Dean Office</div>
                <div className="text-[10px] text-slate-400">Administrator</div>
              </div>
            </button>
          </div>
        </div>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-slate-800"></div>
          <span className="flex-shrink mx-2 text-[11px] text-slate-500 uppercase">Or sign in manually</span>
          <div className="flex-grow border-t border-slate-800"></div>
        </div>

        {/* Manual Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-3 mt-2">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@college.edu"
                className="w-full pl-9 pr-3 py-2 bg-slate-800/90 border border-slate-700 rounded-lg text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2 bg-slate-800/90 border border-slate-700 rounded-lg text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 px-4 rounded-lg bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white font-medium text-sm transition shadow-lg shadow-brand-500/20 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};
