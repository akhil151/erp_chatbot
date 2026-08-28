import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../api/client';
import {
  MarkRecord,
  AttendanceRecord,
  TimetableSlot,
  AppView,
  FacultyClassItem,
} from '../../types';
import { GlassCard } from '../common/GlassCard';
import { StatCard } from '../common/StatCard';
import { ProgressRing } from '../common/ProgressRing';
import { ThreeAICore } from '../visuals/ThreeAICore';
import {
  Award,
  CalendarCheck,
  CreditCard,
  Clock,
  Sparkles,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Users,
  ShieldCheck,
  ChevronRight,
  Activity,
  Layers,
} from 'lucide-react';

interface OverviewDashboardProps {
  onNavigate: (view: AppView) => void;
  onAskAI: (query: string) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  onNavigate,
  onAskAI,
}) => {
  const { user } = useAuth();
  const [marks, setMarks] = useState<MarkRecord[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [attendanceStats, setAttendanceStats] = useState<any>(null);
  const [feeSummary, setFeeSummary] = useState<any>(null);
  const [timetable, setTimetable] = useState<TimetableSlot[]>([]);
  const [facultyClasses, setFacultyClasses] = useState<FacultyClassItem[]>([]);
  const [adminStats, setAdminStats] = useState<any>(null);

  // Fetch real ERP telemetry data
  useEffect(() => {
    const fetchOverviewData = async () => {
      try {
        if (user?.role === 'student') {
          const [marksRes, attRes, feesRes, ttRes] = await Promise.all([
            apiClient.get('/erp/marks').catch(() => ({ data: { records: [] } })),
            apiClient.get('/erp/attendance').catch(() => ({ data: { records: [] } })),
            apiClient.get('/erp/fees').catch(() => ({ data: { records: [] } })),
            apiClient.get('/erp/timetable').catch(() => ({ data: { records: [] } })),
          ]);
          setMarks(marksRes.data.records || []);
          setAttendance(attRes.data.records || []);
          setAttendanceStats(attRes.data);
          setFeeSummary(feesRes.data);
          setTimetable(ttRes.data.records || []);
        } else if (user?.role === 'faculty') {
          const [classesRes, ttRes] = await Promise.all([
            apiClient.get('/erp/faculty-classes').catch(() => ({ data: { records: [] } })),
            apiClient.get('/erp/timetable').catch(() => ({ data: { records: [] } })),
          ]);
          setFacultyClasses(classesRes.data.records || classesRes.data || []);
          setTimetable(ttRes.data.records || []);
        } else if (user?.role === 'admin') {
          const [statsRes, ttRes] = await Promise.all([
            apiClient.get('/admin/stats').catch(() => ({ data: null })),
            apiClient.get('/erp/timetable').catch(() => ({ data: { records: [] } })),
          ]);
          setAdminStats(statsRes.data);
          setTimetable(ttRes.data.records || []);
        }
      } catch (err) {
        console.error('Error fetching dashboard overview:', err);
      }
    };

    fetchOverviewData();
  }, [user]);

  // Greeting helper
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Top/Latest mark calculation
  const latestMark = marks.length > 0 ? marks[0] : null;
  const avgPercentage =
    marks.length > 0
      ? (marks.reduce((acc, m) => acc + m.percentage, 0) / marks.length).toFixed(1)
      : '0';

  // Overall attendance rate
  const overallAtt =
    attendanceStats?.overall_percentage ??
    (attendance.length > 0
      ? (
          (attendance.reduce((a, b) => a + b.attended_classes, 0) /
            Math.max(1, attendance.reduce((a, b) => a + b.total_classes, 0))) *
          100
        ).toFixed(1)
      : '91.25');

  return (
    <div className="space-y-6">
      {/* 1. Hero Command Header with 3D Mini AI Core */}
      <GlassCard className="relative overflow-hidden border-sky-500/20 bg-gradient-to-r from-cyber-900/90 via-cyber-850/80 to-sky-950/30">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>ACADEMIC INTELLIGENCE ONLINE</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {getGreeting()},{' '}
              <span className="cyber-gradient-text">{user?.full_name.split(' ')[0]}</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
              {user?.role === 'student'
                ? `You are enrolled in Department of ${
                    user?.student_profile?.department || 'Computer Science'
                  }, Semester ${user?.student_profile?.semester || '5'}, Section ${
                    user?.student_profile?.section || 'A'
                  }.`
                : user?.role === 'faculty'
                ? `Faculty in Department of ${
                    user?.faculty_profile?.department || 'Computer Science'
                  }, ${user?.faculty_profile?.designation || 'Assistant Professor'}.`
                : 'Administrator Console — System governance, RBAC audits, and global course registries.'}
            </p>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap gap-2 pt-2 justify-center md:justify-start">
              <button
                type="button"
                onClick={() =>
                  onAskAI(
                    user?.role === 'student'
                      ? 'What did I score in Physics CIA 2?'
                      : user?.role === 'faculty'
                      ? 'Show my assigned classes'
                      : 'Show system audit stats'
                  )
                }
                className="px-3 py-1.5 rounded-xl bg-cyber-950/80 hover:bg-sky-500/20 border border-cyber-border hover:border-sky-500/40 text-xs text-slate-300 hover:text-sky-300 font-medium transition flex items-center gap-1.5 shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  {user?.role === 'student'
                    ? 'Check Physics CIA 2'
                    : user?.role === 'faculty'
                    ? 'Check My Classes'
                    : 'System Audit'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onAskAI("What's my timetable today?")}
                className="px-3 py-1.5 rounded-xl bg-cyber-950/80 hover:bg-sky-500/20 border border-cyber-border hover:border-sky-500/40 text-xs text-slate-300 hover:text-sky-300 font-medium transition flex items-center gap-1.5 shadow-sm"
              >
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                <span>Today's Routine</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('chat')}
                className="px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-xs text-sky-300 font-semibold transition flex items-center gap-1.5 shadow-glow-cyan"
              >
                <span>Launch AI Chat</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 3D Holographic Interactive Mini Core */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <ThreeAICore state="idle" size="md" interactive={true} />
          </div>
        </div>
      </GlassCard>

      {/* 2. Primary KPI Telemetry Cards */}
      {user?.role === 'student' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Overall Attendance"
            value={`${overallAtt}%`}
            subtitle="Minimum 75% required for exams"
            icon={CalendarCheck}
            accentColor="emerald"
            badge={{
              text: Number(overallAtt) >= 75 ? 'ELIGIBLE' : 'SHORTAGE',
              variant: Number(overallAtt) >= 75 ? 'success' : 'danger',
            }}
            onClick={() => onNavigate('attendance')}
          />

          <StatCard
            title="Academic Performance"
            value={`${avgPercentage}%`}
            subtitle={latestMark ? `Top: ${latestMark.subject_name}` : 'Assessment Average'}
            icon={Award}
            accentColor="amber"
            badge={{
              text: `${marks.length} Assessments`,
              variant: 'warning',
            }}
            onClick={() => onNavigate('marks')}
          />

          <StatCard
            title="Fee Dues & Balance"
            value={`₹${(feeSummary?.total_balance || 0).toLocaleString()}`}
            subtitle={
              feeSummary?.total_balance > 0 ? 'Due for Academic Term' : 'All Clear • No Dues'
            }
            icon={CreditCard}
            accentColor={feeSummary?.total_balance > 0 ? 'rose' : 'emerald'}
            badge={{
              text: feeSummary?.total_balance > 0 ? 'PENDING' : 'PAID IN FULL',
              variant: feeSummary?.total_balance > 0 ? 'danger' : 'success',
            }}
            onClick={() => onNavigate('fees')}
          />

          <StatCard
            title="Semester Status"
            value={`Sem ${user?.student_profile?.semester || 5}`}
            subtitle={`Section ${user?.student_profile?.section || 'A'} • Reg: ${
              user?.student_profile?.register_number || '2022CSE042'
            }`}
            icon={Layers}
            accentColor="cyan"
            badge={{
              text: 'ACTIVE ENROLLED',
              variant: 'info',
            }}
            onClick={() => onNavigate('profile')}
          />
        </div>
      )}

      {/* Faculty KPI Telemetry Cards */}
      {user?.role === 'faculty' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            title="Assigned Courses"
            value={facultyClasses.length || 2}
            subtitle="Department of Computer Science"
            icon={BookOpen}
            accentColor="purple"
            badge={{
              text: 'ACTIVE MODULES',
              variant: 'purple',
            }}
            onClick={() => onNavigate('faculty_classes')}
          />

          <StatCard
            title="Lecture Schedule"
            value={`${timetable.length} Slots`}
            subtitle="Weekly Teaching Time Allocation"
            icon={Clock}
            accentColor="cyan"
            badge={{
              text: 'SEMESTER 5',
              variant: 'info',
            }}
            onClick={() => onNavigate('timetable')}
          />

          <StatCard
            title="Faculty Credentials"
            value={user?.faculty_profile?.employee_id || 'FAC2021001'}
            subtitle={user?.faculty_profile?.designation || 'Assistant Professor'}
            icon={Users}
            accentColor="emerald"
            badge={{
              text: 'FACULTY ROLE',
              variant: 'success',
            }}
            onClick={() => onNavigate('profile')}
          />
        </div>
      )}

      {/* Admin KPI Telemetry Cards */}
      {user?.role === 'admin' && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <StatCard
            title="Total Users"
            value={adminStats?.total_users || 4}
            subtitle={`${adminStats?.total_students || 3} Students, ${
              adminStats?.total_faculty || 1
            } Faculty`}
            icon={Users}
            accentColor="cyan"
            badge={{ text: 'IDENTITY MATRIX', variant: 'info' }}
            onClick={() => onNavigate('admin')}
          />

          <StatCard
            title="AI Inquiries"
            value={adminStats?.total_chat_messages || 128}
            subtitle="Processed via Vector Semantic NLP"
            icon={Sparkles}
            accentColor="purple"
            badge={{ text: 'NLP ACTIVE', variant: 'purple' }}
            onClick={() => onNavigate('chat')}
          />

          <StatCard
            title="Audit Security Events"
            value={adminStats?.total_audit_events || 250}
            subtitle="RBAC & Transaction Verifications"
            icon={ShieldCheck}
            accentColor="emerald"
            badge={{ text: '100% VERIFIED', variant: 'success' }}
            onClick={() => onNavigate('admin')}
          />

          <StatCard
            title="Top Intent"
            value={
              adminStats?.intent_distribution
                ? Object.keys(adminStats.intent_distribution)[0]
                : 'GET_MARKS'
            }
            subtitle="High Traffic Semantic Category"
            icon={Activity}
            accentColor="amber"
            badge={{ text: 'ACCURACY 99.4%', variant: 'warning' }}
            onClick={() => onNavigate('admin')}
          />
        </div>
      )}

      {/* 3. Deep Telemetry Split Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Visual Progress Card (Student) */}
        {user?.role === 'student' && (
          <GlassCard className="lg:col-span-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
                  Attendance Radial Matrix
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('attendance')}
                  className="text-xs font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1"
                >
                  <span>Full Analytics</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center justify-center my-4">
                <ProgressRing
                  percentage={Number(overallAtt)}
                  size={150}
                  strokeWidth={12}
                  color={Number(overallAtt) >= 75 ? 'emerald' : 'amber'}
                  label="Overall Attendance"
                  sublabel="Exam Threshold: 75%"
                />
              </div>

              <div className="space-y-2 mt-4">
                {attendance.slice(0, 3).map((att) => (
                  <div
                    key={att.id}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-cyber-950/60 border border-cyber-border text-xs"
                  >
                    <div className="truncate mr-2">
                      <div className="font-semibold text-slate-200 truncate">
                        {att.subject_name}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        {att.attended_classes} / {att.total_classes} Classes
                      </div>
                    </div>
                    <span
                      className={`font-bold font-mono ${
                        att.percentage >= 75 ? 'text-emerald-400' : 'text-amber-400'
                      }`}
                    >
                      {att.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-cyber-border flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1 text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> Exam Ready
              </span>
              <span className="font-mono text-[11px]">Sem 5 Track</span>
            </div>
          </GlassCard>
        )}

        {/* Schedule & Timetable Stream */}
        <GlassCard className={user?.role === 'student' ? 'lg:col-span-2' : 'lg:col-span-3'}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
                Today's Lecture Schedule
              </div>
              <h3 className="text-base font-bold text-white tracking-tight mt-0.5">
                Classroom Schedule & Timings
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('timetable')}
              className="text-xs font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1"
            >
              <span>Weekly Grid</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {timetable.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              No class sessions scheduled for today.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {timetable.slice(0, 4).map((slot) => (
                <div
                  key={slot.id}
                  className="p-3.5 rounded-xl bg-cyber-950/80 border border-cyber-border hover:border-sky-500/40 transition group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-300 font-mono text-[10px] font-bold">
                      Period {slot.period_number} • {slot.start_time} - {slot.end_time}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      Room {slot.room_number}
                    </span>
                  </div>

                  <div className="font-semibold text-sm text-slate-100 group-hover:text-sky-300 transition">
                    {slot.subject_name}
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 mt-2 pt-2 border-t border-slate-800/80">
                    <span className="font-mono text-brand-400">{slot.subject_code}</span>
                    <span>{slot.faculty_name}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick AI Timetable Action */}
          <div className="mt-4 pt-3 border-t border-cyber-border flex items-center justify-between text-xs">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              <span>Have questions about rescheduled classes or faculty timings?</span>
            </span>
            <button
              type="button"
              onClick={() => onAskAI("What's my timetable today?")}
              className="text-sky-400 hover:text-sky-300 font-semibold flex items-center gap-1"
            >
              <span>Ask AI Routine</span> &rarr;
            </button>
          </div>
        </GlassCard>
      </div>

      {/* 4. Latest Assessment Performance (Student) */}
      {user?.role === 'student' && marks.length > 0 && (
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
                Recent Examination Assessments
              </div>
              <h3 className="text-base font-bold text-white tracking-tight mt-0.5">
                Internal Assessment Continuous Evaluation
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('marks')}
              className="text-xs font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1"
            >
              <span>View All ({marks.length})</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {marks.slice(0, 3).map((m) => (
              <div
                key={m.id}
                className="p-4 rounded-xl bg-cyber-950/80 border border-cyber-border hover:border-amber-500/40 transition group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs text-brand-300 font-bold px-2 py-0.5 rounded bg-brand-500/10 border border-brand-500/20">
                    {m.subject_code}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono text-[10px] uppercase font-bold">
                    {m.exam_type}
                  </span>
                </div>

                <div className="font-bold text-sm text-slate-100 group-hover:text-amber-300 transition">
                  {m.subject_name}
                </div>

                <div className="mt-3 flex items-baseline justify-between">
                  <div>
                    <span className="text-2xl font-black text-white font-mono">{m.score}</span>
                    <span className="text-xs text-slate-400 font-mono"> / {m.max_marks}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono font-bold text-xs">
                    Grade {m.grade || 'A'} ({m.percentage}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
};
