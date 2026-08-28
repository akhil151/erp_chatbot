import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../api/client';
import { SubjectItem } from '../../types';
import { PageHeader } from '../common/PageHeader';
import { GlassCard } from '../common/GlassCard';
import { BookOpen, Search, Sparkles, Layers } from 'lucide-react';

interface SubjectsViewProps {
  onAskAI?: (query: string) => void;
}

export const SubjectsView: React.FC<SubjectsViewProps> = ({ onAskAI }) => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchSubjects = async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.get('/erp/subjects');
      setSubjects(res.data.records || []);
    } catch (err) {
      console.error('Failed to fetch subjects:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, [user]);

  const filteredSubjects = subjects.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.code.toLowerCase().includes(search.toLowerCase()) ||
      s.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader
        category="ACADEMIC OPERATIONS"
        title="Curriculum & Course Catalog"
        description="Department course registries, credit point allocations, and semester curriculum tracks."
        icon={BookOpen}
        actions={
          onAskAI && (
            <button
              type="button"
              onClick={() => onAskAI('List all subjects for semester 5')}
              className="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-cyan"
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>Query Curriculum via AI</span>
            </button>
          )
        }
      />

      {/* Search Filter */}
      <GlassCard className="p-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search subjects by name, code or department..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-cyber-950/80 border border-cyber-border text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 transition"
          />
        </div>
      </GlassCard>

      {/* Course Cards Grid */}
      {isLoading ? (
        <div className="p-12 text-center text-xs text-slate-400 font-mono">
          <div className="w-8 h-8 border-2 border-sky-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <span>Fetching Course Curriculum Catalog...</span>
        </div>
      ) : filteredSubjects.length === 0 ? (
        <GlassCard className="p-12 text-center text-slate-400 text-xs">
          No courses found matching your query.
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSubjects.map((sub) => (
            <GlassCard
              key={sub.id}
              className="p-5 hover:border-sky-500/40 transition group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs text-sky-300 font-bold px-2.5 py-0.5 rounded-lg bg-sky-500/10 border border-sky-500/25">
                    {sub.code}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-cyber-950 border border-cyber-border text-amber-400 font-mono text-[11px] font-bold">
                    {sub.credits} Credits
                  </span>
                </div>

                <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-sky-300 transition">
                  {sub.name}
                </h3>
              </div>

              <div className="mt-4 pt-3 border-t border-cyber-border flex items-center justify-between text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-sky-400" />
                  <span>Semester {sub.semester}</span>
                </span>
                <span className="truncate max-w-[140px]">{sub.department}</span>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
};
