import React from 'react';
import { LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  category?: string;
  title: string;
  description?: string;
  icon?: LucideIcon;
  badge?: string;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  category,
  title,
  description,
  icon: Icon,
  badge,
  actions,
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-cyber-border">
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          {category && (
            <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-sky-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              {category}
            </span>
          )}
          {badge && (
            <span className="px-2 py-0.5 rounded-md bg-brand-500/10 border border-brand-500/30 text-[10px] font-mono text-brand-300">
              {badge}
            </span>
          )}
        </div>

        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
          {Icon && <Icon className="w-6 h-6 text-sky-400 flex-shrink-0" />}
          <span className="cyber-gradient-text">{title}</span>
        </h1>

        {description && (
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            {description}
          </p>
        )}
      </div>

      {actions && <div className="flex items-center gap-2.5 flex-shrink-0">{actions}</div>}
    </div>
  );
};
