import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../api/client';
import { TimetableSlot } from '../../types';
import { PageHeader } from '../common/PageHeader';
import { GlassCard } from '../common/GlassCard';
import {
  Clock,
  MapPin,
  User,
  Sparkles,
} from 'lucide-react';

interface TimetableViewProps {
  onAskAI?: (query: string) => void;
}

export const TimetableView: React.FC<TimetableViewProps> = ({ onAskAI }) => {
  const { user } = useAuth();
  const [timetable, setTimetable] = useState<TimetableSlot[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Days list
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const todayName = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());
  const initialDay = daysOfWeek.includes(todayName) ? todayName : 'Monday';
  const [selectedDay, setSelectedDay] = useState<string>(initialDay);

  const fetchTimetable = async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.get('/erp/timetable');
      setTimetable(res.data.records || []);
    } catch (err) {
      console.error('Failed to fetch timetable:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTimetable();
  }, [user]);

  // Filter for selected day
  const dailySlots = timetable
    .filter((t) => t.day_of_week.toLowerCase() === selectedDay.toLowerCase())
    .sort((a, b) => a.period_number - b.period_number);

  return (
    <div className="space-y-6">
      <PageHeader
        category="ACADEMIC OPERATIONS"
        title="Weekly Timetable & Schedule"
        description="Daily class timings, lecture hall locations, and assigned faculty instructors."
        icon={Clock}
        actions={
          onAskAI && (
            <button
              type="button"
              onClick={() => onAskAI("What's my timetable today?")}
              className="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-cyan"
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>Ask Schedule via AI</span>
            </button>
          )
        }
      />

      {/* Day Switcher Tabs */}
      <GlassCard className="p-2">
        <div className="flex items-center gap-2 overflow-x-auto">
          {daysOfWeek.map((day) => {
            const isSelected = selectedDay === day;
            const isToday = todayName === day;
            const count = timetable.filter(
              (t) => t.day_of_week.toLowerCase() === day.toLowerCase()
            ).length;

            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 relative ${
                  isSelected
                    ? 'bg-sky-500/20 text-white border border-sky-500/40 shadow-glow-cyan'
                    : 'text-slate-400 hover:text-white hover:bg-cyber-850 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span>{day}</span>
                  {isToday && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  )}
                </div>
                <span className="text-[10px] font-mono font-normal text-slate-400">
                  {count} Lecture{count > 1 ? 's' : ''}
                </span>

                {isSelected && (
                  <span className="absolute bottom-0 inset-x-4 h-0.5 bg-sky-400 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* Daily Schedule Timeline */}
      {isLoading ? (
        <div className="p-12 text-center text-xs text-slate-400 font-mono">
          <div className="w-8 h-8 border-2 border-sky-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <span>Synchronizing Classroom Timetable...</span>
        </div>
      ) : dailySlots.length === 0 ? (
        <GlassCard className="p-12 text-center text-slate-400 text-xs">
          No scheduled classes on {selectedDay}.
        </GlassCard>
      ) : (
        <div className="space-y-3">
          {dailySlots.map((slot) => (
            <GlassCard
              key={slot.id}
              className="p-4 sm:p-5 hover:border-sky-500/40 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
            >
              {/* Period & Timing Indicator */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-sky-400 flex flex-col items-center justify-center flex-shrink-0 group-hover:scale-105 transition shadow-sm">
                  <span className="text-[10px] font-mono uppercase font-bold text-slate-400">Period</span>
                  <span className="text-base font-bold font-mono text-white leading-none">
                    {slot.period_number}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs text-sky-400 font-bold px-2 py-0.2 rounded bg-sky-500/10 border border-sky-500/20">
                      {slot.subject_code}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {slot.start_time} - {slot.end_time}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-sky-300 transition">
                    {slot.subject_name}
                  </h3>
                </div>
              </div>

              {/* Faculty & Room Badge */}
              <div className="flex items-center gap-3 sm:gap-4 justify-between sm:justify-end pt-3 sm:pt-0 border-t sm:border-t-0 border-cyber-border">
                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>{slot.faculty_name}</span>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyber-950 border border-cyber-border text-xs font-mono font-bold text-emerald-400">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Room {slot.room_number}</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
};
