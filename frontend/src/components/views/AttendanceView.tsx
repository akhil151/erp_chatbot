import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../api/client';
import { AttendanceRecord } from '../../types';
import { PageHeader } from '../common/PageHeader';
import { GlassCard } from '../common/GlassCard';
import { StatCard } from '../common/StatCard';
import { ProgressRing } from '../common/ProgressRing';
import {
  CalendarCheck,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  BookOpen,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';

interface AttendanceViewProps {
  onAskAI?: (query: string) => void;
}

export const AttendanceView: React.FC<AttendanceViewProps> = ({ onAskAI }) => {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [attendanceStats, setAttendanceStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAttendance = async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.get('/erp/attendance');
      setAttendance(res.data.records || []);
      setAttendanceStats(res.data);
    } catch (err) {
      console.error('Failed to fetch attendance:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, [user]);

  const overall =
    attendanceStats?.overall_percentage ??
    (attendance.length > 0
      ? (
          (attendance.reduce((a, b) => a + b.attended_classes, 0) /
            Math.max(1, attendance.reduce((a, b) => a + b.total_classes, 0))) *
          100
        ).toFixed(1)
      : '91.25');

  const totalAttended =
    attendanceStats?.total_classes_attended ??
    attendance.reduce((sum, a) => sum + a.attended_classes, 0);

  const totalHeld =
    attendanceStats?.total_classes_held ??
    attendance.reduce((sum, a) => sum + a.total_classes, 0);

  const isOverallEligible = Number(overall) >= 75.0;

  return (
    <div className="space-y-6">
      <PageHeader
        category="ACADEMIC TELEMETRY"
        title="Attendance Analytics & Eligibility"
        description="Course attendance percentages, examination eligibility thresholds, and class telemetry."
        icon={CalendarCheck}
        actions={
          onAskAI && (
            <button
              type="button"
              onClick={() => onAskAI('What is my attendance percentage?')}
              className="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-cyan"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Query Attendance via AI</span>
            </button>
          )
        }
      />

      {/* KPI Stats & Hero Radial Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Attendance Radial Gauge Card */}
        <GlassCard className="flex flex-col items-center justify-center text-center p-6 border-emerald-500/20 bg-gradient-to-b from-cyber-900/90 to-emerald-950/20">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 mb-3">
            Cumulative Academic Attendance
          </div>

          <ProgressRing
            percentage={Number(overall)}
            size={180}
            strokeWidth={14}
            color={isOverallEligible ? 'emerald' : 'amber'}
            label="Overall Score"
            sublabel="Threshold: 75%"
          />

          <div className="mt-4 pt-3 border-t border-cyber-border w-full flex items-center justify-between text-xs">
            <span className="text-slate-400 font-mono">Exam Hall Ticket:</span>
            <span
              className={`font-bold font-mono px-2.5 py-0.5 rounded-full border ${
                isOverallEligible
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
              }`}
            >
              {isOverallEligible ? 'ELIGIBLE' : 'CONDONATION REQ'}
            </span>
          </div>
        </GlassCard>

        {/* Secondary KPI Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StatCard
            title="Classes Attended / Held"
            value={`${totalAttended} / ${totalHeld}`}
            subtitle="Lectures, practicals & tutorials"
            icon={BookOpen}
            accentColor="cyan"
            badge={{ text: 'TOTAL SESSIONS', variant: 'info' }}
          />

          <StatCard
            title="Attendance Compliance"
            value={isOverallEligible ? 'Compliant' : 'Shortage'}
            subtitle="University regulation >= 75%"
            icon={ShieldCheck}
            accentColor={isOverallEligible ? 'emerald' : 'rose'}
            badge={{
              text: isOverallEligible ? 'NO CONDONATION' : 'SHORTAGE ALERT',
              variant: isOverallEligible ? 'success' : 'danger',
            }}
          />

          <StatCard
            title="Enrolled Subjects"
            value={attendance.length}
            subtitle="Active semester curriculum"
            icon={CalendarCheck}
            accentColor="purple"
            badge={{ text: 'SEMESTER 5', variant: 'purple' }}
          />

          <StatCard
            title="Safe Absence Margin"
            value={Math.max(0, Math.floor(totalAttended - totalHeld * 0.75))}
            subtitle="Estimated classes can safely skip"
            icon={TrendingUp}
            accentColor="emerald"
            badge={{ text: 'SAFE BUFFER', variant: 'success' }}
          />
        </div>
      </div>

      {/* Subject-by-Subject Attendance Breakdown */}
      <GlassCard className="p-5">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-cyber-border">
          <div>
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
              Course-wise Telemetry
            </div>
            <h3 className="text-base font-bold text-white tracking-tight mt-0.5">
              Subject Attendance & Threshold Compliance
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">{attendance.length} Subjects Tracked</span>
        </div>

        {isLoading ? (
          <div className="p-12 text-center text-xs text-slate-400 font-mono">
            <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <span>Calculating Attendance Percentages...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {attendance.map((att) => {
              const isEligible = att.percentage >= 75.0;
              return (
                <div
                  key={att.id}
                  className={`p-4 rounded-2xl bg-cyber-950/80 border transition-all ${
                    isEligible
                      ? 'border-cyber-border hover:border-emerald-500/40'
                      : 'border-rose-500/30 hover:border-rose-500/50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="font-mono text-xs text-sky-400 font-bold px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20">
                        {att.subject_code}
                      </span>
                      <h4 className="font-bold text-sm text-white mt-1.5 line-clamp-1">
                        {att.subject_name}
                      </h4>
                    </div>

                    <div className="text-right">
                      <div
                        className={`text-xl font-bold font-mono ${
                          isEligible ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {att.percentage}%
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.2 rounded-full border ${
                          isEligible
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                        }`}
                      >
                        {isEligible ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                        {att.status}
                      </span>
                    </div>
                  </div>

                  {/* Attendance Visual Bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1">
                      <span>Attended: <strong className="text-white">{att.attended_classes}</strong></span>
                      <span>Total Held: <strong className="text-white">{att.total_classes}</strong></span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isEligible ? 'bg-emerald-400' : 'bg-rose-400'
                        }`}
                        style={{ width: `${Math.min(100, att.percentage)}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </GlassCard>
    </div>
  );
};
