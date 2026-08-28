import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { AppView } from '../../types';
import {
  LayoutDashboard,
  Bot,
  Award,
  CalendarCheck,
  CreditCard,
  Clock,
  BookOpen,
  Users,
  ShieldCheck,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
} from 'lucide-react';

interface SidebarProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onViewChange,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onMobileClose,
}) => {
  const { user } = useAuth();

  if (!user) return null;

  interface NavItem {
    id: AppView;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    roles?: ('student' | 'faculty' | 'admin')[];
    badge?: string;
    badgeColor?: string;
  }

  const navItems: NavItem[] = [
    {
      id: 'overview',
      label: 'Command Center',
      icon: LayoutDashboard,
    },
    {
      id: 'chat',
      label: 'AI Chat Core',
      icon: Bot,
      badge: 'AI',
      badgeColor: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    },
    {
      id: 'marks',
      label: 'Marks & Grades',
      icon: Award,
    },
    {
      id: 'attendance',
      label: 'Attendance',
      icon: CalendarCheck,
    },
    {
      id: 'fees',
      label: 'Fees & Dues',
      icon: CreditCard,
      roles: ['student', 'admin'],
    },
    {
      id: 'timetable',
      label: 'Timetable',
      icon: Clock,
    },
    {
      id: 'subjects',
      label: 'Course Catalog',
      icon: BookOpen,
    },
    {
      id: 'faculty_classes',
      label: 'Faculty Batches',
      icon: Users,
      roles: ['faculty', 'admin'],
    },
    {
      id: 'admin',
      label: 'Security & Audits',
      icon: ShieldCheck,
      roles: ['admin'],
      badge: 'ADMIN',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    },
    {
      id: 'profile',
      label: 'Academic Dossier',
      icon: UserCheck,
    },
  ];

  const filteredItems = navItems.filter((item) => {
    if (!item.roles) return true;
    return item.roles.includes(user.role);
  });

  const handleItemClick = (view: AppView) => {
    onViewChange(view);
    onMobileClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onMobileClose}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:static top-0 bottom-0 left-0 z-50 flex flex-col bg-cyber-950/95 lg:bg-cyber-950/80 backdrop-blur-2xl border-r border-cyber-border transition-all duration-300 ease-in-out ${
          collapsed ? 'w-20' : 'w-64'
        } ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 border-b border-cyber-border flex items-center justify-between">
          <div
            onClick={() => handleItemClick('overview')}
            className="flex items-center gap-3 cursor-pointer select-none group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 p-0.5 flex items-center justify-center shadow-glow-cyan flex-shrink-0 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-cyber-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-sky-400" />
              </div>
            </div>

            {!collapsed && (
              <div className="overflow-hidden">
                <div className="font-bold text-sm text-white tracking-wider flex items-center gap-1.5 font-mono">
                  <span>CAMPUS</span>
                  <span className="text-sky-400">AI</span>
                </div>
                <div className="text-[10px] text-slate-400 tracking-tight truncate">
                  Intelligent ERP Command
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleCollapse}
            className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 border border-transparent hover:border-cyber-border transition"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items List */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1.5">
          {!collapsed && (
            <div className="px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-widest text-slate-400">
              Navigation
            </div>
          )}

          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleItemClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group relative ${
                  isActive
                    ? 'bg-sky-500/15 text-white border border-sky-500/35 shadow-glow-cyan'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent'
                } ${collapsed ? 'justify-center' : 'justify-between'}`}
                title={collapsed ? item.label : undefined}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 flex-shrink-0 transition-colors ${
                      isActive
                        ? 'text-sky-400'
                        : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </div>

                {!collapsed && item.badge && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-mono border font-bold ${
                      item.badgeColor || 'bg-sky-500/20 text-sky-300 border-sky-500/30'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}

                {/* Active Indicator Bar */}
                {isActive && (
                  <span className="absolute left-0 inset-y-2 w-1 rounded-r bg-sky-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* System Status Telemetry Footer */}
        <div className="p-3 border-t border-cyber-border bg-cyber-900/60">
          {!collapsed ? (
            <div className="p-2.5 rounded-xl bg-cyber-950 border border-cyber-border space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400 -ml-3.5" />
                  <span className="font-mono text-slate-300">AI Core Active</span>
                </span>
                <span className="text-[10px] font-mono text-sky-400">v1.0.0</span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span className="flex items-center gap-1">
                  <Zap className="w-3 h-3 text-amber-400" /> Latency
                </span>
                <span className="text-emerald-400">~18ms</span>
              </div>
            </div>
          ) : (
            <div className="flex justify-center" title="AI Core Online: Latency ~18ms">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
