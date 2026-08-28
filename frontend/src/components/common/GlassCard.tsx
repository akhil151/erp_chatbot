import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'none' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'purple';
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hover = true,
  glow = 'none',
  onClick,
}) => {
  const glowStyles = {
    none: '',
    cyan: 'border-cyan-500/30 hover:shadow-glow-cyan',
    emerald: 'border-emerald-500/30 hover:shadow-glow-emerald',
    amber: 'border-amber-500/30 hover:shadow-glow-amber',
    rose: 'border-rose-500/30 hover:shadow-glow-rose',
    purple: 'border-purple-500/30 hover:shadow-glow-cyan',
  }[glow];

  return (
    <div
      onClick={onClick}
      className={`relative rounded-2xl bg-cyber-900/70 backdrop-blur-xl border border-cyber-border p-5 transition-all duration-300 ${
        hover ? 'hover:border-cyber-border-active hover:bg-cyber-850/80 hover:-translate-y-0.5 shadow-glass' : 'shadow-glass'
      } ${glowStyles} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Subtle top inner highlight line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/20 to-transparent pointer-events-none" />
      {children}
    </div>
  );
};
