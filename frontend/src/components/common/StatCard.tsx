import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  badge?: {
    text: string;
    variant: 'success' | 'warning' | 'danger' | 'info' | 'purple';
  };
  accentColor?: 'cyan' | 'emerald' | 'amber' | 'rose' | 'purple';
  onClick?: () => void;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  badge,
  accentColor = 'cyan',
  onClick,
  className = '',
}) => {
  const accentStyles = {
    cyan: {
      iconBg: 'bg-sky-500/10 border-sky-500/25 text-sky-400',
      glow: 'hover:border-sky-500/30 hover:shadow-glow-cyan',
      bar: 'bg-sky-400',
    },
    emerald: {
      iconBg: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400',
      glow: 'hover:border-emerald-500/30 hover:shadow-glow-emerald',
      bar: 'bg-emerald-400',
    },
    amber: {
      iconBg: 'bg-amber-500/10 border-amber-500/25 text-amber-400',
      glow: 'hover:border-amber-500/30 hover:shadow-glow-amber',
      bar: 'bg-amber-400',
    },
    rose: {
      iconBg: 'bg-rose-500/10 border-rose-500/25 text-rose-400',
      glow: 'hover:border-rose-500/30 hover:shadow-glow-rose',
      bar: 'bg-rose-400',
    },
    purple: {
      iconBg: 'bg-purple-500/10 border-purple-500/25 text-purple-400',
      glow: 'hover:border-purple-500/30 hover:shadow-glow-cyan',
      bar: 'bg-purple-400',
    },
  }[accentColor];

  const badgeStyles = {
    success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    danger: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    info: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
    purple: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
  }[badge?.variant || 'info'];

  return (
    <div
      onClick={onClick}
      className={`group relative rounded-2xl bg-cyber-900/75 backdrop-blur-xl border border-cyber-border p-5 transition-all duration-300 ${
        onClick ? 'cursor-pointer hover:-translate-y-0.5' : ''
      } ${accentStyles.glow} shadow-glass ${className}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            {title}
          </div>
          <div className="text-2xl font-bold text-white tracking-tight font-mono">
            {value}
          </div>
          {subtitle && (
            <div className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
              {subtitle}
            </div>
          )}
        </div>

        <div
          className={`p-3 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${accentStyles.iconBg}`}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {badge && (
        <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badgeStyles}`}
          >
            {badge.text}
          </span>
          {onClick && (
            <span className="text-[11px] font-mono text-sky-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
              Details &rarr;
            </span>
          )}
        </div>
      )}
    </div>
  );
};
