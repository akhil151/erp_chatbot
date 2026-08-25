import React from 'react';
import { UserRole } from '../../types';
import { Sparkles, ArrowRight, Award, Calendar, CreditCard, Clock, BookOpen, Users } from 'lucide-react';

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
            title: 'Examination Marks',
            query: 'What did I score in Physics CIA 2?',
            badge: 'Physics CIA 2',
            color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
          },
          {
            icon: Calendar,
            title: 'Attendance Check',
            query: 'What is my attendance percentage?',
            badge: 'Overall & Subjects',
            color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
          },
          {
            icon: CreditCard,
            title: 'Fee Dues & Balance',
            query: 'Show my pending fees',
            badge: 'Fall 2025 Due',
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
            title: 'Teaching Allocations',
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
            icon: Users,
            title: 'System Access',
            query: 'Show my admin profile',
            badge: 'Audit & RBAC',
            color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
          },
        ];
    }
  };

  const suggestions = getSuggestions();

  return (
    <div className="my-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-400 mb-3 uppercase tracking-wider">
        <Sparkles className="w-3.5 h-3.5 text-brand-400" />
        <span>Suggested Queries for your Role</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {suggestions.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelect(item.query)}
              className="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-left transition flex items-center justify-between group shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg border ${item.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-200 group-hover:text-brand-300 transition">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono line-clamp-1">
                    "{item.query}"
                  </div>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-brand-400 group-hover:translate-x-0.5 transition flex-shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
