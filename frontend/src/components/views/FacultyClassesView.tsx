import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../api/client';
import { FacultyClassItem } from '../../types';
import { PageHeader } from '../common/PageHeader';
import { GlassCard } from '../common/GlassCard';
import { StatCard } from '../common/StatCard';
import { Users, BookOpen, Layers, Sparkles, GraduationCap } from 'lucide-react';

interface FacultyClassesViewProps {
  onAskAI?: (query: string) => void;
}

export const FacultyClassesView: React.FC<FacultyClassesViewProps> = ({ onAskAI }) => {
  const { user } = useAuth();
  const [classes, setClasses] = useState<FacultyClassItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchClasses = async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.get('/erp/faculty-classes');
      setClasses(res.data.records || res.data || []);
    } catch (err) {
      console.error('Failed to fetch faculty classes:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, [user]);

  return (
    <div className="space-y-6">
      <PageHeader
        category="FACULTY COMMAND"
        title="Assigned Teaching Modules & Batches"
        description="Assigned department course loads, student section allocations, and classroom rosters."
        icon={Users}
        actions={
          onAskAI && (
            <button
              type="button"
              onClick={() => onAskAI('Show my assigned classes')}
              className="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-cyan"
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>Query Classes via AI</span>
            </button>
          )
        }
      />

      {/* KPI Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Allocated Modules"
          value={classes.length || 2}
          subtitle="Current academic term load"
          icon={BookOpen}
          accentColor="purple"
          badge={{ text: 'TEACHING LOAD', variant: 'purple' }}
        />

        <StatCard
          title="Total Student Reach"
          value="~120 Students"
          subtitle="Enrolled batch strength"
          icon={Users}
          accentColor="emerald"
          badge={{ text: 'ROSTER ACTIVE', variant: 'success' }}
        />

        <StatCard
          title="Department"
          value={user?.faculty_profile?.department || 'Computer Science'}
          subtitle={`ID: ${user?.faculty_profile?.employee_id || 'FAC2021001'}`}
          icon={GraduationCap}
          accentColor="cyan"
          badge={{ text: 'FACULTY PROFILE', variant: 'info' }}
        />
      </div>

      {/* Classes Grid */}
      {isLoading ? (
        <div className="p-12 text-center text-xs text-slate-400 font-mono">
          <div className="w-8 h-8 border-2 border-purple-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <span>Synchronizing Faculty Class Allocations...</span>
        </div>
      ) : classes.length === 0 ? (
        <GlassCard className="p-12 text-center text-slate-400 text-xs">
          No faculty class allocations found for your profile.
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {classes.map((cls, idx) => (
            <GlassCard
              key={cls.id || idx}
              className="p-5 hover:border-purple-500/40 transition group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs text-purple-300 font-bold px-2.5 py-0.5 rounded-lg bg-purple-500/10 border border-purple-500/25">
                    {cls.subject_code || 'CS501'}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-cyber-950 border border-cyber-border text-slate-300 font-mono text-[11px] font-bold">
                    Section {cls.section || 'A'}
                  </span>
                </div>

                <h3 className="font-bold text-base text-white group-hover:text-purple-300 transition">
                  {cls.subject_name || 'Database Management Systems'}
                </h3>
              </div>

              <div className="mt-4 pt-3 border-t border-cyber-border grid grid-cols-2 gap-2 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-purple-400" />
                  <span>Semester {cls.semester}</span>
                </div>
                <div className="flex items-center gap-1.5 justify-end">
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{cls.department}</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
};
