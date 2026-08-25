import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../api/client';
import { MarkRecord, AttendanceRecord, FeeRecord, TimetableSlot, SubjectItem } from '../../types';
import { Award, Calendar, CreditCard, Clock, BookOpen, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const AcademicDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'marks' | 'attendance' | 'fees' | 'timetable' | 'subjects'>('marks');
  const [marks, setMarks] = useState<MarkRecord[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [attendanceStats, setAttendanceStats] = useState<any>(null);
  const [fees, setFees] = useState<FeeRecord[]>([]);
  const [feeSummary, setFeeSummary] = useState<any>(null);
  const [timetable, setTimetable] = useState<TimetableSlot[]>([]);
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        if (activeTab === 'marks') {
          const res = await apiClient.get('/erp/marks');
          setMarks(res.data.records || []);
        } else if (activeTab === 'attendance') {
          const res = await apiClient.get('/erp/attendance');
          setAttendance(res.data.records || []);
          setAttendanceStats(res.data);
        } else if (activeTab === 'fees' && user?.role !== 'faculty') {
          const res = await apiClient.get('/erp/fees');
          setFees(res.data.records || []);
          setFeeSummary(res.data);
        } else if (activeTab === 'timetable') {
          const res = await apiClient.get('/erp/timetable');
          setTimetable(res.data.records || []);
        } else if (activeTab === 'subjects') {
          const res = await apiClient.get('/erp/subjects');
          setSubjects(res.data.records || []);
        }
      } catch (err) {
        console.error('Error fetching ERP dashboard data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [activeTab, user]);

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      {/* Tab Navigation */}
      <div className="flex border-b border-slate-800 space-x-2 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveTab('marks')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
            activeTab === 'marks'
              ? 'bg-brand-500/20 text-brand-300 border border-brand-500/40'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Examination Marks</span>
        </button>

        <button
          onClick={() => setActiveTab('attendance')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
            activeTab === 'attendance'
              ? 'bg-brand-500/20 text-brand-300 border border-brand-500/40'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Attendance Analytics</span>
        </button>

        {user?.role !== 'faculty' && (
          <button
            onClick={() => setActiveTab('fees')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
              activeTab === 'fees'
                ? 'bg-brand-500/20 text-brand-300 border border-brand-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Fees Ledger</span>
          </button>
        )}

        <button
          onClick={() => setActiveTab('timetable')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
            activeTab === 'timetable'
              ? 'bg-brand-500/20 text-brand-300 border border-brand-500/40'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Weekly Timetable</span>
        </button>

        <button
          onClick={() => setActiveTab('subjects')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
            activeTab === 'subjects'
              ? 'bg-brand-500/20 text-brand-300 border border-brand-500/40'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Enrolled Subjects</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="mt-6">
        {isLoading ? (
          <div className="p-12 text-center text-slate-500 text-xs">Loading ERP records...</div>
        ) : (
          <>
            {/* Marks Tab */}
            {activeTab === 'marks' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span>Academic Assessment Records</span>
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">{marks.length} Assessments</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-800/80 text-slate-300 font-semibold border-b border-slate-700">
                      <tr>
                        <th className="px-4 py-3">Subject</th>
                        <th className="px-4 py-3">Code</th>
                        <th className="px-4 py-3">Exam Type</th>
                        <th className="px-4 py-3">Score</th>
                        <th className="px-4 py-3">Max Marks</th>
                        <th className="px-4 py-3">Percentage</th>
                        <th className="px-4 py-3">Grade</th>
                        <th className="px-4 py-3">Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {marks.map((m) => (
                        <tr key={m.id} className="hover:bg-slate-800/40 transition">
                          <td className="px-4 py-3 font-medium text-slate-200">{m.subject_name}</td>
                          <td className="px-4 py-3 font-mono text-brand-300">{m.subject_code}</td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono text-[11px]">
                              {m.exam_type}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-bold text-white">{m.score}</td>
                          <td className="px-4 py-3 text-slate-400">{m.max_marks}</td>
                          <td className="px-4 py-3 font-semibold text-emerald-400">{m.percentage}%</td>
                          <td className="px-4 py-3 font-bold text-amber-400">{m.grade || '-'}</td>
                          <td className="px-4 py-3 text-slate-400 italic">{m.remarks || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Attendance Tab */}
            {activeTab === 'attendance' && (
              <div className="space-y-4">
                {attendanceStats && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-xs text-slate-400">Overall Attendance</div>
                      <div className="text-2xl font-bold text-emerald-400 mt-1">
                        {attendanceStats.overall_percentage}%
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-xs text-slate-400">Classes Attended / Held</div>
                      <div className="text-2xl font-bold text-slate-200 mt-1">
                        {attendanceStats.total_classes_attended} / {attendanceStats.total_classes_held}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-xs text-slate-400">Exam Eligibility</div>
                      <div className="text-sm font-semibold text-emerald-400 mt-2 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> Eligible (Above 75%)
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-800/80 text-slate-300 font-semibold border-b border-slate-700">
                        <tr>
                          <th className="px-4 py-3">Course</th>
                          <th className="px-4 py-3">Code</th>
                          <th className="px-4 py-3">Attended</th>
                          <th className="px-4 py-3">Total Held</th>
                          <th className="px-4 py-3">Percentage</th>
                          <th className="px-4 py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/80">
                        {attendance.map((att) => {
                          const isGood = att.percentage >= 75.0;
                          return (
                            <tr key={att.id} className="hover:bg-slate-800/40 transition">
                              <td className="px-4 py-3 font-medium text-slate-200">{att.subject_name}</td>
                              <td className="px-4 py-3 font-mono text-brand-300">{att.subject_code}</td>
                              <td className="px-4 py-3 font-semibold text-slate-200">{att.attended_classes}</td>
                              <td className="px-4 py-3 text-slate-400">{att.total_classes}</td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2">
                                  <span className={`font-bold ${isGood ? 'text-emerald-400' : 'text-amber-400'}`}>
                                    {att.percentage}%
                                  </span>
                                  <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                    <div
                                      className={`h-full ${isGood ? 'bg-emerald-500' : 'bg-amber-500'}`}
                                      style={{ width: `${Math.min(100, att.percentage)}%` }}
                                    />
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                                    isGood
                                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                      : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                                  }`}
                                >
                                  {isGood ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                                  {att.status}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Fees Tab */}
            {activeTab === 'fees' && (
              <div className="space-y-4">
                {feeSummary && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-xs text-slate-400">Total Billed</div>
                      <div className="text-2xl font-bold text-slate-200 mt-1">
                        ₹{feeSummary.total_due?.toLocaleString()}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-xs text-slate-400">Amount Paid</div>
                      <div className="text-2xl font-bold text-emerald-400 mt-1">
                        ₹{feeSummary.total_paid?.toLocaleString()}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-xs text-slate-400">Outstanding Balance</div>
                      <div className={`text-2xl font-bold mt-1 ${feeSummary.total_balance > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                        ₹{feeSummary.total_balance?.toLocaleString()}
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-800/80 text-slate-300 font-semibold border-b border-slate-700">
                        <tr>
                          <th className="px-4 py-3">Fee Type</th>
                          <th className="px-4 py-3">Term</th>
                          <th className="px-4 py-3">Due Date</th>
                          <th className="px-4 py-3">Amount Due</th>
                          <th className="px-4 py-3">Paid</th>
                          <th className="px-4 py-3">Balance</th>
                          <th className="px-4 py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/80">
                        {fees.map((f) => (
                          <tr key={f.id} className="hover:bg-slate-800/40 transition">
                            <td className="px-4 py-3 font-medium text-slate-200">{f.fee_type}</td>
                            <td className="px-4 py-3 text-slate-400">{f.academic_term}</td>
                            <td className="px-4 py-3 font-mono text-slate-300">{f.due_date}</td>
                            <td className="px-4 py-3 text-slate-300">₹{f.amount_due.toLocaleString()}</td>
                            <td className="px-4 py-3 text-emerald-400 font-semibold">₹{f.amount_paid.toLocaleString()}</td>
                            <td className="px-4 py-3 font-bold text-white">₹{f.balance_amount.toLocaleString()}</td>
                            <td className="px-4 py-3">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                                  f.status === 'PAID'
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                                }`}
                              >
                                {f.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Timetable Tab */}
            {activeTab === 'timetable' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-800/80 text-slate-300 font-semibold border-b border-slate-700">
                      <tr>
                        <th className="px-4 py-3">Day</th>
                        <th className="px-4 py-3">Period</th>
                        <th className="px-4 py-3">Timing</th>
                        <th className="px-4 py-3">Subject</th>
                        <th className="px-4 py-3">Instructor</th>
                        <th className="px-4 py-3">Room</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {timetable.map((t) => (
                        <tr key={t.id} className="hover:bg-slate-800/40 transition">
                          <td className="px-4 py-3 font-semibold text-brand-300">{t.day_of_week}</td>
                          <td className="px-4 py-3 font-mono">Period {t.period_number}</td>
                          <td className="px-4 py-3 text-slate-400">{t.start_time} - {t.end_time}</td>
                          <td className="px-4 py-3 font-medium text-slate-200">{t.subject_name} ({t.subject_code})</td>
                          <td className="px-4 py-3 text-slate-300">{t.faculty_name}</td>
                          <td className="px-4 py-3 font-mono text-emerald-400">{t.room_number}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Subjects Tab */}
            {activeTab === 'subjects' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {subjects.map((sub) => (
                  <div key={sub.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-brand-500/40 transition shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs text-brand-400 font-semibold px-2 py-0.5 rounded bg-brand-500/10 border border-brand-500/30">
                        {sub.code}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">{sub.credits} Credits</span>
                    </div>
                    <div className="font-semibold text-sm text-slate-100">{sub.name}</div>
                    <div className="text-xs text-slate-400 mt-2 flex items-center justify-between">
                      <span>Sem {sub.semester}</span>
                      <span className="truncate max-w-[140px]">{sub.department}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
