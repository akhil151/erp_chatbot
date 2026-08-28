import React from 'react';
import {
  Award,
  CalendarCheck,
  CreditCard,
  Clock,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

interface StructuredDataCardProps {
  data: Record<string, any>;
  intent?: string;
}

export const StructuredDataCard: React.FC<StructuredDataCardProps> = ({ data, intent }) => {
  if (!data || Object.keys(data).length === 0) return null;

  // 1. Marks Structured Data
  if (data.records && Array.isArray(data.records) && (intent?.includes('MARK') || data.records[0]?.score !== undefined)) {
    const records = data.records;
    return (
      <div className="my-3 rounded-2xl bg-cyber-950/90 border border-cyber-border-active p-4 shadow-glass overflow-hidden">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-cyber-border">
          <span className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5 uppercase tracking-wider">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Official Assessment Telemetry</span>
          </span>
          <span className="text-[10px] font-mono text-slate-400 bg-cyber-900 px-2 py-0.5 rounded border border-cyber-border">
            {records.length} Record{records.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {records.map((r: any, idx: number) => (
            <div
              key={idx}
              className="p-3 rounded-xl bg-cyber-900/90 border border-cyber-border hover:border-amber-500/40 transition"
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-mono text-sky-400 font-bold">{r.subject_code}</span>
                <span className="px-2 py-0.2 rounded-full bg-slate-800 text-[10px] font-mono text-slate-300 font-bold">
                  {r.exam_type}
                </span>
              </div>
              <div className="font-semibold text-xs text-white truncate">{r.subject_name}</div>
              <div className="mt-2 flex items-baseline justify-between pt-2 border-t border-slate-800/80">
                <div className="text-base font-bold font-mono text-white">
                  {r.score} <span className="text-[11px] text-slate-400 font-normal">/ {r.max_marks}</span>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {r.percentage}% ({r.grade || 'A'})
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 2. Attendance Structured Data
  if (data.overall_percentage !== undefined || (data.records && data.records[0]?.attended_classes !== undefined)) {
    const stats = data;
    const records = data.records || [];
    return (
      <div className="my-3 rounded-2xl bg-cyber-950/90 border border-emerald-500/25 p-4 shadow-glass">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-cyber-border">
          <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
            <CalendarCheck className="w-4 h-4 text-emerald-400" />
            <span>Attendance Intelligence Summary</span>
          </span>
          {stats.overall_percentage !== undefined && (
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              {stats.overall_percentage}% Overall
            </span>
          )}
        </div>

        {records.length > 0 && (
          <div className="space-y-2">
            {records.map((att: any, idx: number) => {
              const isEligible = att.percentage >= 75;
              return (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-cyber-900/90 border border-cyber-border flex items-center justify-between text-xs"
                >
                  <div className="truncate mr-3">
                    <div className="font-semibold text-slate-200">{att.subject_name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {att.subject_code} • {att.attended_classes} of {att.total_classes} classes
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span
                      className={`font-mono font-bold ${
                        isEligible ? 'text-emerald-400' : 'text-amber-400'
                      }`}
                    >
                      {att.percentage}%
                    </span>
                    <span
                      className={`p-1 rounded-md ${
                        isEligible
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-amber-500/10 text-amber-400'
                      }`}
                    >
                      {isEligible ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // 3. Fee Ledger Structured Data
  if (data.total_due !== undefined || (data.records && data.records[0]?.fee_type !== undefined)) {
    const summary = data;
    const records = data.records || [];
    return (
      <div className="my-3 rounded-2xl bg-cyber-950/90 border border-sky-500/25 p-4 shadow-glass">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-cyber-border">
          <span className="text-xs font-mono font-bold text-sky-400 flex items-center gap-1.5 uppercase tracking-wider">
            <CreditCard className="w-4 h-4 text-sky-400" />
            <span>Financial Fee Ledger</span>
          </span>
          {summary.total_balance !== undefined && (
            <span
              className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                summary.total_balance > 0
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                  : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
              }`}
            >
              Balance: ₹{summary.total_balance?.toLocaleString()}
            </span>
          )}
        </div>

        {records.length > 0 && (
          <div className="space-y-2">
            {records.map((fee: any, idx: number) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-cyber-900/90 border border-cyber-border flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-semibold text-slate-200">{fee.fee_type}</div>
                  <div className="text-[10px] text-slate-400 font-mono">
                    {fee.academic_term} • Due: {fee.due_date}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono font-bold text-white">
                    ₹{fee.amount_due?.toLocaleString()}
                  </div>
                  <span
                    className={`text-[9px] font-mono font-bold px-2 py-0.2 rounded-full border ${
                      fee.status === 'PAID'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                    }`}
                  >
                    {fee.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // 4. Timetable Structured Data
  if (data.records && data.records[0]?.period_number !== undefined) {
    const slots = data.records;
    return (
      <div className="my-3 rounded-2xl bg-cyber-950/90 border border-cyber-border-active p-4 shadow-glass">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-cyber-border">
          <span className="text-xs font-mono font-bold text-sky-400 flex items-center gap-1.5 uppercase tracking-wider">
            <Clock className="w-4 h-4 text-sky-400" />
            <span>Class Timetable Schedule</span>
          </span>
          <span className="text-[10px] font-mono text-slate-400">
            {slots.length} Period{slots.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {slots.map((s: any, idx: number) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-cyber-900/90 border border-cyber-border text-xs"
            >
              <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                <span className="text-sky-400 font-bold">
                  Period {s.period_number} ({s.start_time} - {s.end_time})
                </span>
                <span className="text-emerald-400 font-bold">Room {s.room_number}</span>
              </div>
              <div className="font-semibold text-slate-200 truncate">{s.subject_name}</div>
              <div className="text-[10px] text-slate-400 mt-1">{s.faculty_name}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
};
