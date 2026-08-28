import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../api/client';
import { MarkRecord } from '../../types';
import { PageHeader } from '../common/PageHeader';
import { GlassCard } from '../common/GlassCard';
import { StatCard } from '../common/StatCard';
import {
  Award,
  Search,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  BookOpen,
} from 'lucide-react';

interface MarksViewProps {
  onAskAI?: (query: string) => void;
}

export const MarksView: React.FC<MarksViewProps> = ({ onAskAI }) => {
  const { user } = useAuth();
  const [marks, setMarks] = useState<MarkRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedExam, setSelectedExam] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [displayMode, setDisplayMode] = useState<'cards' | 'table'>('cards');

  const fetchMarks = async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.get('/erp/marks');
      setMarks(res.data.records || []);
    } catch (err) {
      console.error('Failed to fetch marks:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMarks();
  }, [user]);

  // Derived statistics
  const totalAssessments = marks.length;
  const avgPercentage =
    totalAssessments > 0
      ? (marks.reduce((sum, m) => sum + m.percentage, 0) / totalAssessments).toFixed(1)
      : '0';
  const highestScore =
    totalAssessments > 0 ? Math.max(...marks.map((m) => m.percentage)) : 0;
  const distinctions = marks.filter((m) => m.percentage >= 85).length;

  // Filter exam types
  const examTypes = ['ALL', ...Array.from(new Set(marks.map((m) => m.exam_type)))];

  const filteredMarks = marks.filter((m) => {
    const matchesExam = selectedExam === 'ALL' || m.exam_type === selectedExam;
    const matchesSearch =
      m.subject_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.subject_code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesExam && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        category="ACADEMIC TELEMETRY"
        title="Examination & Assessment Records"
        description="Continuous internal assessments (CIA), grade points, and performance analytics."
        icon={Award}
        actions={
          onAskAI && (
            <button
              type="button"
              onClick={() => onAskAI('What did I score in Physics CIA 2?')}
              className="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-cyan"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Query Marks via AI</span>
            </button>
          )
        }
      />

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Average Score"
          value={`${avgPercentage}%`}
          subtitle="Cumulative internal aggregate"
          icon={TrendingUp}
          accentColor="amber"
          badge={{ text: 'ACADEMIC GPA', variant: 'warning' }}
        />

        <StatCard
          title="Highest Score"
          value={`${highestScore}%`}
          subtitle="Peak assessment performance"
          icon={Award}
          accentColor="emerald"
          badge={{ text: 'TOP PERCENTILE', variant: 'success' }}
        />

        <StatCard
          title="Total Evaluations"
          value={totalAssessments}
          subtitle="Recorded examination papers"
          icon={BookOpen}
          accentColor="cyan"
          badge={{ text: 'VERIFIED', variant: 'info' }}
        />

        <StatCard
          title="Distinctions (>= 85%)"
          value={distinctions}
          subtitle="Exemplary grade achievements"
          icon={CheckCircle2}
          accentColor="purple"
          badge={{ text: 'HONORS', variant: 'purple' }}
        />
      </div>

      {/* Filters & Search Toolbar */}
      <GlassCard className="p-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search course or code..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-cyber-950/80 border border-cyber-border text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 transition"
            />
          </div>

          {/* Exam Type Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {examTypes.map((exam) => (
              <button
                key={exam}
                type="button"
                onClick={() => setSelectedExam(exam)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition whitespace-nowrap ${
                  selectedExam === exam
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-glow-cyan'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-cyber-850 border border-transparent'
                }`}
              >
                {exam}
              </button>
            ))}
          </div>

          {/* View Mode Toggle */}
          <div className="hidden md:flex items-center space-x-1 bg-cyber-950 p-1 rounded-xl border border-cyber-border">
            <button
              type="button"
              onClick={() => setDisplayMode('cards')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                displayMode === 'cards' ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400'
              }`}
            >
              Cards
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode('table')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                displayMode === 'table' ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400'
              }`}
            >
              Table
            </button>
          </div>
        </div>
      </GlassCard>

      {/* Marks Records Content */}
      {isLoading ? (
        <div className="p-12 text-center text-xs text-slate-400 font-mono">
          <div className="w-8 h-8 border-2 border-sky-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <span>Synchronizing Assessment Records...</span>
        </div>
      ) : filteredMarks.length === 0 ? (
        <GlassCard className="p-12 text-center text-slate-400 text-xs">
          No examination records match your filter criteria.
        </GlassCard>
      ) : displayMode === 'cards' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMarks.map((m) => (
            <GlassCard
              key={m.id}
              className="p-5 hover:border-amber-500/40 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono text-xs text-sky-300 font-bold px-2.5 py-0.5 rounded-lg bg-sky-500/10 border border-sky-500/25">
                    {m.subject_code}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono text-[11px] font-bold">
                    {m.exam_type}
                  </span>
                </div>

                <h3 className="font-bold text-sm text-white group-hover:text-amber-300 transition line-clamp-1">
                  {m.subject_name}
                </h3>

                <div className="mt-4 flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-black text-white font-mono tracking-tight">
                      {m.score}
                    </span>
                    <span className="text-xs text-slate-400 font-mono font-medium"> / {m.max_marks}</span>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-xl text-xs font-mono font-bold border ${
                      m.percentage >= 85
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-glow-emerald'
                        : m.percentage >= 60
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                        : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                    }`}
                  >
                    Grade {m.grade || 'A'} ({m.percentage}%)
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mt-3">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      m.percentage >= 85
                        ? 'bg-emerald-400'
                        : m.percentage >= 60
                        ? 'bg-amber-400'
                        : 'bg-rose-400'
                    }`}
                    style={{ width: `${Math.min(100, m.percentage)}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-cyber-border flex items-center justify-between text-[11px] text-slate-400">
                <span className="italic truncate">{m.remarks || 'Evaluated'}</span>
                {onAskAI && (
                  <button
                    type="button"
                    onClick={() => onAskAI(`Tell me about my score in ${m.subject_name}`)}
                    className="text-sky-400 hover:text-sky-300 font-mono flex items-center gap-1 flex-shrink-0 ml-2"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>AI Insight</span>
                  </button>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      ) : (
        /* Table View */
        <GlassCard className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-cyber-900/90 text-sky-400 font-mono font-semibold border-b border-cyber-border">
                <tr>
                  <th className="px-5 py-3.5">Subject</th>
                  <th className="px-4 py-3.5">Code</th>
                  <th className="px-4 py-3.5">Exam</th>
                  <th className="px-4 py-3.5">Score</th>
                  <th className="px-4 py-3.5">Max Marks</th>
                  <th className="px-4 py-3.5">Percentage</th>
                  <th className="px-4 py-3.5">Grade</th>
                  <th className="px-5 py-3.5">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cyber-border/40 font-mono">
                {filteredMarks.map((m) => (
                  <tr key={m.id} className="hover:bg-cyber-850/50 transition">
                    <td className="px-5 py-3.5 font-sans font-semibold text-slate-200">
                      {m.subject_name}
                    </td>
                    <td className="px-4 py-3.5 text-sky-400 font-bold">{m.subject_code}</td>
                    <td className="px-4 py-3.5">
                      <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px]">
                        {m.exam_type}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-bold text-white text-sm">{m.score}</td>
                    <td className="px-4 py-3.5 text-slate-400">{m.max_marks}</td>
                    <td className="px-4 py-3.5 font-bold text-emerald-400">{m.percentage}%</td>
                    <td className="px-4 py-3.5 font-bold text-amber-400">{m.grade || '-'}</td>
                    <td className="px-5 py-3.5 font-sans text-slate-400 italic">
                      {m.remarks || 'Standard Assessment'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}
    </div>
  );
};
