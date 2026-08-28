import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../api/client';
import { FeeRecord } from '../../types';
import { PageHeader } from '../common/PageHeader';
import { GlassCard } from '../common/GlassCard';
import { StatCard } from '../common/StatCard';
import {
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Calendar,
  Receipt,
  Clock,
} from 'lucide-react';

interface FeesViewProps {
  onAskAI?: (query: string) => void;
}

export const FeesView: React.FC<FeesViewProps> = ({ onAskAI }) => {
  const { user } = useAuth();
  const [fees, setFees] = useState<FeeRecord[]>([]);
  const [feeSummary, setFeeSummary] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const fetchFees = async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.get('/erp/fees');
      setFees(res.data.records || []);
      setFeeSummary(res.data);
    } catch (err) {
      console.error('Failed to fetch fees:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFees();
  }, [user]);

  const totalDue = feeSummary?.total_due || fees.reduce((sum, f) => sum + f.amount_due, 0);
  const totalPaid = feeSummary?.total_paid || fees.reduce((sum, f) => sum + f.amount_paid, 0);
  const totalBalance =
    feeSummary?.total_balance ?? fees.reduce((sum, f) => sum + f.balance_amount, 0);

  const filteredFees = fees.filter((f) => {
    if (statusFilter === 'ALL') return true;
    return f.status === statusFilter;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        category="FINANCE & ACCOUNTS"
        title="Fee Ledger & Billing Telemetry"
        description="Tuition billing, term instalments, payment receipts, and balance dues."
        icon={CreditCard}
        actions={
          onAskAI && (
            <button
              type="button"
              onClick={() => onAskAI('Show my pending fees')}
              className="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-cyan"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Query Fees via AI</span>
            </button>
          )
        }
      />

      {/* KPI Financial Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Billed Amount"
          value={`₹${totalDue.toLocaleString()}`}
          subtitle="Academic year curriculum dues"
          icon={Receipt}
          accentColor="cyan"
          badge={{ text: 'TOTAL BILLED', variant: 'info' }}
        />

        <StatCard
          title="Total Amount Settled"
          value={`₹${totalPaid.toLocaleString()}`}
          subtitle="Cleared bank transactions"
          icon={CheckCircle2}
          accentColor="emerald"
          badge={{ text: 'PAID & VERIFIED', variant: 'success' }}
        />

        <StatCard
          title="Outstanding Balance"
          value={`₹${totalBalance.toLocaleString()}`}
          subtitle={totalBalance > 0 ? 'Pending payment required' : 'No outstanding balances'}
          icon={AlertCircle}
          accentColor={totalBalance > 0 ? 'rose' : 'emerald'}
          badge={{
            text: totalBalance > 0 ? 'PAYMENT DUE' : 'NO DUES CLEARANCE',
            variant: totalBalance > 0 ? 'danger' : 'success',
          }}
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-cyber-border pb-2">
        {['ALL', 'PENDING', 'PAID', 'OVERDUE'].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition ${
              statusFilter === st
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-glow-cyan'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {st} ({st === 'ALL' ? fees.length : fees.filter((f) => f.status === st).length})
          </button>
        ))}
      </div>

      {/* Fees Ledger Grid / Table */}
      {isLoading ? (
        <div className="p-12 text-center text-xs text-slate-400 font-mono">
          <div className="w-8 h-8 border-2 border-sky-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <span>Fetching Financial Records...</span>
        </div>
      ) : filteredFees.length === 0 ? (
        <GlassCard className="p-12 text-center text-slate-400 text-xs">
          No fee records found for the selected status.
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredFees.map((fee) => {
            const isPaid = fee.status === 'PAID';
            return (
              <GlassCard
                key={fee.id}
                className={`p-5 hover:border-sky-500/40 ${
                  isPaid ? 'border-emerald-500/20' : 'border-rose-500/25'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-xs font-mono font-bold text-sky-400 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20">
                      {fee.academic_term}
                    </span>
                    <h3 className="font-bold text-base text-white mt-1.5">{fee.fee_type}</h3>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold border ${
                      isPaid
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : 'bg-rose-500/10 text-rose-400 border-rose-500/30 shadow-glow-rose'
                    }`}
                  >
                    {isPaid ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                    {fee.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 my-3 p-3 rounded-xl bg-cyber-950/80 border border-cyber-border text-center font-mono">
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase">Amount Due</div>
                    <div className="text-sm font-bold text-white mt-0.5">
                      ₹{fee.amount_due.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase">Amount Paid</div>
                    <div className="text-sm font-bold text-emerald-400 mt-0.5">
                      ₹{fee.amount_paid.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase">Balance</div>
                    <div
                      className={`text-sm font-bold mt-0.5 ${
                        fee.balance_amount > 0 ? 'text-rose-400' : 'text-slate-300'
                      }`}
                    >
                      ₹{fee.balance_amount.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 font-mono mt-3 pt-2 border-t border-cyber-border">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-sky-400" />
                    <span>Due Date: {fee.due_date}</span>
                  </span>
                  {fee.payment_date && (
                    <span className="text-emerald-400">Paid: {fee.payment_date}</span>
                  )}
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
