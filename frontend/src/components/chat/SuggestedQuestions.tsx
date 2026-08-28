import React from 'react';
import { UserRole } from '../../types';
import { Sparkles, ArrowRight, Award, Calendar, CreditCard, Clock, BookOpen, Users, ShieldCheck } from 'lucide-react';

interface SuggestedQuestionsProps {
  role: UserRole;
  onSelect: (question: string) => void;
}

export const SuggestedQuestions: React.FC<SuggestedQuestionsProps> = ({ role, onSelect }) => {
  const getSuggestions = () => {
    switch (role) {
      case 'student':
        return [
          {
            icon: Award,
            title: 'Assessment Marks',
            query: 'What did I score in Physics CIA 2?',
            badge: 'Physics CIA 2',
            color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
          },
          {
            icon: Calendar,
            title: 'Attendance Check',
            query: 'What is my attendance percentage?',
            badge: 'Eligibility Threshold',
            color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
          },
          {
            icon: CreditCard,
            title: 'Fee Dues & Ledger',
            query: 'Show my pending fees',
            badge: 'Balance Dues',
            color: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
          },
          {
            icon: Clock,
            title: 'Class Routine',
            query: "What's my timetable today?",
            badge: 'Daily Schedule',
            color: 'text-sky-400 bg-sky-500/10 border-sky-500/30',
          },
        ];
      case 'faculty':
        return [
          {
            icon: BookOpen,
            title: 'Assigned Batches',
            query: 'Show my assigned classes',
            badge: 'Courses & Batches',
            color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
          },
          {
            icon: Users,
            title: 'Student Roster',
            query: 'List students in my DBMS class',
            badge: 'CSE Sem 5 Section A',
            color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
          },
          {
            icon: Clock,
            title: 'Faculty Timetable',
            query: "Show my timetable for today",
            badge: 'Assigned Slots',
            color: 'text-sky-400 bg-sky-500/10 border-sky-500/30',
          },
          {
            icon: Award,
            title: 'Class Performance',
            query: 'Show marks for DBMS class',
            badge: 'Assessment Overview',
            color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
          },
        ];
      case 'admin':
        return [
          {
            icon: BookOpen,
            title: 'Curriculum Catalog',
            query: 'List all subjects for semester 5',
            badge: 'Department Courses',
            color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
          },
          {
            icon: Clock,
            title: 'Master Schedule',
            query: 'Show timetable for CSE Semester 5',
            badge: 'Timetable Slots',
            color: 'text-sky-400 bg-sky-500/10 border-sky-500/30',
          },
          {
            icon: ShieldCheck,
            title: 'System Access & Audits',
            query: 'Show system audit stats',
            badge: 'Audit & RBAC',
            color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
          },
        ];
    }
  };

  const suggestions = getSuggestions();

  return (
    <div className="my-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-center gap-1.5 text-xs font-mono font-semibold text-slate-400 mb-3 uppercase tracking-wider">
        <Sparkles className="w-3.5 h-3.5 text-sky-400" />
        <span>Suggested AI Telemetry Queries</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {suggestions.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelect(item.query)}
              className="p-3.5 rounded-2xl bg-cyber-900/80 hover:bg-cyber-850 border border-cyber-border hover:border-sky-500/40 text-left transition flex items-center justify-between group shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl border flex-shrink-0 ${item.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-200 group-hover:text-sky-300 transition truncate">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono truncate">
                    "{item.query}"
                  </div>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 transition flex-shrink-0 ml-2" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
