import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ThreeBackground } from '../visuals/ThreeBackground';
import { ThreeAICore } from '../visuals/ThreeAICore';
import { AIOrbState } from '../../types';
import {
  Lock,
  Mail,
  GraduationCap,
  BookOpen,
  ShieldCheck,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff,
  Cpu,
  Database,
  KeyRound,
} from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose?: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen }) => {
  const { login, quickLogin, isLoading } = useAuth();
  const [email, setEmail] = useState('arun.student@college.edu');
  const [password, setPassword] = useState('Password@123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiState, setAiState] = useState<AIOrbState>('idle');
  const [isSuccessTransition, setIsSuccessTransition] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setAiState('processing');

    try {
      await login(email, password);
      setAiState('success');
      setIsSuccessTransition(true);
    } catch (err: any) {
      setAiState('error');
      setError(err.message || 'Authentication failed. Please verify your credentials.');
      setTimeout(() => setAiState('idle'), 2500);
    }
  };

  const handleQuick = async (role: 'student' | 'student2' | 'faculty' | 'admin') => {
    setError(null);
    setAiState('processing');
    try {
      await quickLogin(role);
      setAiState('success');
      setIsSuccessTransition(true);
    } catch (err: any) {
      setAiState('error');
      setError(err.message || 'Quick login failed');
      setTimeout(() => setAiState('idle'), 2500);
    }
  };

  const handleInputFocus = () => {
    if (aiState !== 'processing') {
      setAiState('input');
    }
  };

  const handleInputBlur = () => {
    if (aiState === 'input') {
      setAiState('idle');
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-cyber-950 text-slate-100 overflow-hidden transition-all duration-700 ${
        isSuccessTransition ? 'scale-105 opacity-0' : 'opacity-100'
      }`}
    >
      {/* 3D Ambient Constellation Layer */}
      <ThreeBackground intensity="immersive" />

      {/* Main Grid Container */}
      <div className="w-full h-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between p-4 sm:p-8 lg:p-12 relative z-10">
        {/* Left Column: AI Spatial Core & Intelligence Features */}
        <div className="hidden lg:flex flex-col items-start justify-center flex-1 pr-12 select-none">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400 mb-6 shadow-glow-cyan">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
            <span>AI-POWERED ACADEMIC INTELLIGENCE MATRIX</span>
          </div>

          <h1 className="text-4xl xl:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            College ERP
            <br />
            <span className="cyber-gradient-text">Neural Command Center</span>
          </h1>

          <p className="text-sm text-slate-400 max-w-lg mb-8 leading-relaxed">
            Unified academic operating system powered by semantic NLP intent classification,
            multi-turn context memory, and cryptographic role-based access control.
          </p>

          {/* 3D Holographic AI Orb Hero */}
          <div className="relative my-2 w-full flex items-center justify-center">
            <ThreeAICore state={aiState} size="lg" interactive={true} />
            <div className="absolute -bottom-4 text-center">
              <span className="text-[11px] font-mono text-sky-400 bg-cyber-900/90 px-3 py-1 rounded-full border border-sky-500/30 shadow-glass">
                Core State: <strong className="text-white uppercase">{aiState}</strong>
              </span>
            </div>
          </div>

          {/* Feature Pills */}
          <div className="grid grid-cols-2 gap-3 mt-10 w-full max-w-lg">
            <div className="p-3 rounded-xl bg-cyber-900/60 border border-cyber-border flex items-center gap-3">
              <Cpu className="w-4 h-4 text-sky-400 flex-shrink-0" />
              <div className="text-xs">
                <div className="font-semibold text-white">Semantic AI NLP</div>
                <div className="text-[10px] text-slate-400 font-mono">Real-time Intent Vectors</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-cyber-900/60 border border-cyber-border flex items-center gap-3">
              <Database className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <div className="text-xs">
                <div className="font-semibold text-white">Direct ERP Telemetry</div>
                <div className="text-[10px] text-slate-400 font-mono">Marks, Attendance, Fees</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sleek Authentication Terminal */}
        <div className="w-full max-w-md my-auto">
          <div className="relative rounded-3xl bg-cyber-900/80 backdrop-blur-2xl border border-cyber-border-active p-6 sm:p-8 shadow-2xl overflow-hidden">
            {/* Top Glowing Beam */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500" />

            {/* Mobile Header (Shown on smaller screens) */}
            <div className="lg:hidden text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-sky-400 mb-3 shadow-glow-cyan">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-white">College ERP AI Portal</h2>
              <p className="text-xs text-slate-400 mt-1">AI-Powered Academic Intelligence</p>
            </div>

            {/* Desktop Header */}
            <div className="hidden lg:block mb-6">
              <h2 className="text-2xl font-bold text-white tracking-tight">Welcome Back</h2>
              <p className="text-xs text-slate-400 mt-1">
                Enter your credentials or choose a 1-click test persona.
              </p>
            </div>

            {/* Error Notification */}
            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2.5 animate-shake">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            {/* Quick 1-Click Demo Personas */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-[11px] font-mono font-semibold text-slate-400 mb-2.5 uppercase tracking-wider">
                <span className="flex items-center gap-1.5 text-sky-400">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> 1-Click Personas
                </span>
                <span className="text-[10px] text-slate-400 font-normal">Instant Demo</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuick('student')}
                  disabled={isLoading}
                  className="p-2.5 rounded-xl bg-cyber-950/80 hover:bg-cyber-850 border border-cyber-border hover:border-emerald-500/50 text-left transition group relative overflow-hidden"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition">
                      <GraduationCap className="w-3.5 h-3.5" />
                    </div>
                    <div className="truncate">
                      <div className="font-semibold text-xs text-slate-200 group-hover:text-emerald-300 transition">
                        Arun (Student)
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">CSE Sem 5A</div>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuick('student2')}
                  disabled={isLoading}
                  className="p-2.5 rounded-xl bg-cyber-950/80 hover:bg-cyber-850 border border-cyber-border hover:border-emerald-500/50 text-left transition group relative overflow-hidden"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition">
                      <GraduationCap className="w-3.5 h-3.5" />
                    </div>
                    <div className="truncate">
                      <div className="font-semibold text-xs text-slate-200 group-hover:text-emerald-300 transition">
                        Priya (Student)
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">CSE Sem 5A</div>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuick('faculty')}
                  disabled={isLoading}
                  className="p-2.5 rounded-xl bg-cyber-950/80 hover:bg-cyber-850 border border-cyber-border hover:border-indigo-500/50 text-left transition group relative overflow-hidden"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition">
                      <BookOpen className="w-3.5 h-3.5" />
                    </div>
                    <div className="truncate">
                      <div className="font-semibold text-xs text-slate-200 group-hover:text-indigo-300 transition">
                        Dr. Rajesh
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">Faculty (CSE)</div>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuick('admin')}
                  disabled={isLoading}
                  className="p-2.5 rounded-xl bg-cyber-950/80 hover:bg-cyber-850 border border-cyber-border hover:border-amber-500/50 text-left transition group relative overflow-hidden"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                    <div className="truncate">
                      <div className="font-semibold text-xs text-slate-200 group-hover:text-amber-300 transition">
                        Dean Office
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">Admin Access</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Divider */}
            <div className="relative flex py-2 items-center mb-4">
              <div className="flex-grow border-t border-cyber-border"></div>
              <span className="flex-shrink mx-3 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                Or Manual Login
              </span>
              <div className="flex-grow border-t border-cyber-border"></div>
            </div>

            {/* Manual Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Academic Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    placeholder="user@college.edu"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cyber-950/90 border border-cyber-border text-xs text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-cyber-950/90 border border-cyber-border text-xs text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 active:from-sky-600 active:to-indigo-700 text-white font-bold text-xs transition shadow-glow-cyan disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Authenticating Neural Core...</span>
                  </>
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" />
                    <span>AUTHENTICATE & ENTER ERP</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 text-center text-[11px] text-slate-400 font-mono">
              Role-Based Access Control • TLS 1.3 Encryption
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
