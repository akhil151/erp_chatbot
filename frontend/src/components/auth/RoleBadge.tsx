import React from 'react';
import { UserRole } from '../../types';
import { GraduationCap, BookOpen, ShieldCheck } from 'lucide-react';

interface RoleBadgeProps {
  role: UserRole;
  showIcon?: boolean;
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({ role, showIcon = true }) => {
  const getBadgeStyle = () => {
    switch (role) {
      case 'student':
        return {
          bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
          label: 'Student',
          icon: GraduationCap,
        };
      case 'faculty':
        return {
          bg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
          label: 'Faculty',
          icon: BookOpen,
        };
      case 'admin':
        return {
          bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          label: 'Administrator',
          icon: ShieldCheck,
        };
    }
  };

  const { bg, label, icon: Icon } = getBadgeStyle();

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${bg}`}
    >
      {showIcon && <Icon className="w-3.5 h-3.5" />}
      {label}
    </span>
  );
};
