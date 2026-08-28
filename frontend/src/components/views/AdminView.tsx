import React, { useState, useEffect } from 'react';
import { apiClient } from '../../api/client';
import { PageHeader } from '../common/PageHeader';
import { GlassCard } from '../common/GlassCard';
import { StatCard } from '../common/StatCard';
import {
  ShieldCheck,
  Activity,
  Users,
  MessageSquare,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  Cpu,
} from 'lucide-react';

export const AdminView: React.FC = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'audit' | 'users' | 'intents'>('audit');
  const [logFilter, setLogFilter] = useState<string>('ALL');

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [logsRes, statsRes, usersRes] = await Promise.all([
        apiClient.get('/admin/audit-logs?limit=50'),
        apiClient.get('/admin/stats'),
        apiClient.get('/admin/users'),
      ]);
      setLogs(logsRes.data.records || []);
      setStats(statsRes.data);
      setUsers(usersRes.data || []);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredLogs = logs.filter((log) => {
    if (logFilter === 'ALL') return true;
    return log.status === logFilter;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        category="GOVERNANCE & AUDIT"
        title="System Security & Access Audit Trail"
        description="Cryptographic RBAC query verification logs, NLP pipeline telemetry, and user identity management."
        icon={ShieldCheck}
        actions={
          <button
            type="button"
            onClick={loadData}
            disabled={isLoading}
            className="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-amber"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh Audit Trail</span>
          </button>
        }
      />

      {/* Overview Stats */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard
            title="Total Registered Users"
            value={stats.total_users}
            subtitle={`${stats.total_students} Students, ${stats.total_faculty} Faculty`}
            icon={Users}
            accentColor="cyan"
            badge={{ text: 'IDENTITY MATRIX', variant: 'info' }}
          />

          <StatCard
            title="NLP Chat Messages"
            value={stats.total_chat_messages}
            subtitle="Semantic intent classifications"
            icon={MessageSquare}
            accentColor="purple"
            badge={{ text: 'NLP ACTIVE', variant: 'purple' }}
          />

          <StatCard
            title="RBAC Audit Events"
            value={stats.total_audit_events}
            subtitle="Access policy verifications"
            icon={ShieldCheck}
            accentColor="emerald"
            badge={{ text: '100% AUDITED', variant: 'success' }}
          />

          <StatCard
            title="Top NLP Intent"
            value={
              Object.keys(stats.intent_distribution || {})[0] || 'GET_MARKS'
            }
            subtitle="Most frequent query category"
            icon={Activity}
            accentColor="amber"
            badge={{ text: 'SEMANTIC HIGH', variant: 'warning' }}
          />
        </div>
      )}

      {/* Tabs Switcher */}
      <div className="flex items-center justify-between border-b border-cyber-border pb-2">
        <div className="flex space-x-2">
          <button
            type="button"
            onClick={() => setActiveTab('audit')}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition ${
              activeTab === 'audit'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-glow-amber'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Live Security Audit Trail
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('users')}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition ${
              activeTab === 'users'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-glow-amber'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            System User Directory ({users.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('intents')}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition ${
              activeTab === 'intents'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-glow-amber'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Intent Vector Space
          </button>
        </div>

        {activeTab === 'audit' && (
          <div className="flex items-center gap-1">
            {['ALL', 'SUCCESS', 'DENIED'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setLogFilter(st)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition ${
                  logFilter === st
                    ? 'bg-cyber-850 text-white border border-cyber-border'
                    : 'text-slate-400 hover:text-slate-300'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Audit Log Table */}
      {activeTab === 'audit' && (
        <GlassCard className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-cyber-900/90 text-amber-400 font-mono font-semibold border-b border-cyber-border">
                <tr>
                  <th className="px-4 py-3.5">Timestamp</th>
                  <th className="px-4 py-3.5">User Identity</th>
                  <th className="px-4 py-3.5">Action Code</th>
                  <th className="px-4 py-3.5">Target Resource</th>
                  <th className="px-4 py-3.5">Policy Status</th>
                  <th className="px-4 py-3.5">Payload Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cyber-border/40 font-mono text-[11px]">
                {filteredLogs.map((log) => {
                  const isSuccess = log.status === 'SUCCESS';
                  const isDenied = log.status === 'DENIED';
                  return (
                    <tr key={log.id} className="hover:bg-cyber-850/50 transition">
                      <td className="px-4 py-3 text-slate-400">
                        {new Date(log.timestamp).toLocaleTimeString()} •{' '}
                        {new Date(log.timestamp).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-white font-sans font-medium">{log.user_name}</td>
                      <td className="px-4 py-3 text-sky-400 font-bold">{log.action}</td>
                      <td className="px-4 py-3 text-slate-300">{log.resource}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            isSuccess
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                              : isDenied
                              ? 'bg-rose-500/10 text-rose-400 border-rose-500/30 shadow-glow-rose'
                              : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                          }`}
                        >
                          {isSuccess ? <CheckCircle className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                          {log.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-400 max-w-xs truncate font-mono text-[10px]">
                        {JSON.stringify(log.details)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {/* Users Table */}
      {activeTab === 'users' && (
        <GlassCard className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-cyber-900/90 text-amber-400 font-mono font-semibold border-b border-cyber-border">
                <tr>
                  <th className="px-5 py-3.5">ID</th>
                  <th className="px-5 py-3.5">Full Name</th>
                  <th className="px-5 py-3.5">Email Address</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5">Account Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cyber-border/40 font-mono">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-cyber-850/50 transition">
                    <td className="px-5 py-3.5 text-slate-400 font-bold">#{u.id}</td>
                    <td className="px-5 py-3.5 font-sans font-bold text-white">{u.full_name}</td>
                    <td className="px-5 py-3.5 text-sky-400">{u.email}</td>
                    <td className="px-5 py-3.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-200 text-[10px] uppercase font-bold">
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                        ACTIVE
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {/* Intent Distribution */}
      {activeTab === 'intents' && stats?.intent_distribution && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(stats.intent_distribution).map(([intent, count]) => (
            <GlassCard key={intent} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs text-sky-400 font-bold">{intent}</span>
                <Cpu className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-white mt-1">{count as number} queries</div>
              <div className="text-[10px] text-slate-400 mt-1">Vector Semantic Space</div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
};
