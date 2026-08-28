import React, { useState } from 'react';
import { IntentDebugInfo } from '../../types';
import { Zap, ChevronDown, ChevronUp, CheckCircle, XCircle, ShieldCheck, Cpu } from 'lucide-react';

interface DebugInspectorProps {
  debug?: IntentDebugInfo;
}

export const DebugInspector: React.FC<DebugInspectorProps> = ({ debug }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!debug) return null;

  const confPercent = Math.round(debug.confidence * 100);

  return (
    <div className="mt-2.5 text-xs border border-cyber-border rounded-xl bg-cyber-950/80 overflow-hidden shadow-inner">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-3 py-2 flex items-center justify-between text-slate-400 hover:text-slate-200 hover:bg-cyber-900/60 transition group"
        aria-expanded={isExpanded}
      >
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          <div className="flex items-center gap-1.5 text-sky-400">
            <Cpu className="w-3.5 h-3.5" />
            <span className="text-slate-400">Intent:</span>
            <strong className="text-sky-300 font-bold bg-sky-500/10 px-1.5 py-0.2 rounded border border-sky-500/20">
              {debug.detected_intent}
            </strong>
          </div>

          <span className="text-slate-700 hidden sm:inline">|</span>

          <div className="flex items-center gap-1 text-slate-400">
            <span className="text-slate-500">Conf:</span>
            <span className="text-white font-semibold">{confPercent}%</span>
          </div>

          <span className="text-slate-700 hidden sm:inline">|</span>

          <div className="flex items-center gap-1 text-amber-400">
            <Zap className="w-3 h-3" />
            <span>{debug.latency_ms}ms</span>
          </div>

          <span className="text-slate-700 hidden sm:inline">|</span>

          <div>
            {debug.was_authorized ? (
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> RBAC OK
              </span>
            ) : (
              <span className="text-rose-400 flex items-center gap-1">
                <XCircle className="w-3 h-3" /> RBAC Blocked
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 text-slate-500 group-hover:text-slate-300 transition">
          <span className="text-[10px] font-mono hidden md:inline">Telemetry</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </div>
      </button>

      {isExpanded && (
        <div className="p-3.5 border-t border-cyber-border bg-cyber-950 font-mono text-[11px] space-y-3 animate-in fade-in duration-150">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="p-2 rounded-lg bg-cyber-900 border border-cyber-border">
              <span className="text-slate-500 block text-[10px] mb-0.5 uppercase tracking-wider">Service Invoked</span>
              <span className="text-emerald-400 font-semibold truncate block">{debug.service_called || 'Direct Response'}</span>
            </div>

            <div className="p-2 rounded-lg bg-cyber-900 border border-cyber-border">
              <span className="text-slate-500 block text-[10px] mb-0.5 uppercase tracking-wider">Vector Cosine Confidence</span>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sky-400 rounded-full"
                    style={{ width: `${confPercent}%` }}
                  />
                </div>
                <span className="text-white font-bold">{debug.confidence.toFixed(3)}</span>
              </div>
            </div>

            <div className="p-2 rounded-lg bg-cyber-900 border border-cyber-border">
              <span className="text-slate-500 block text-[10px] mb-0.5 uppercase tracking-wider">Access Policy</span>
              <span className="text-sky-300 font-medium flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                {debug.was_authorized ? 'Authorized Persona' : 'Restricted Role Policy'}
              </span>
            </div>
          </div>

          <div>
            <span className="text-slate-400 block text-[10px] mb-1 font-semibold uppercase tracking-wider">Extracted Semantic Entities:</span>
            <pre className="p-2.5 bg-cyber-900 rounded-xl border border-cyber-border text-sky-300 overflow-x-auto text-[10px] leading-relaxed">
              {JSON.stringify(debug.extracted_entities, null, 2)}
            </pre>
          </div>

          <div>
            <span className="text-slate-400 block text-[10px] mb-1 font-semibold uppercase tracking-wider">Multi-Turn Context Slots Memory:</span>
            <pre className="p-2.5 bg-cyber-900 rounded-xl border border-cyber-border text-slate-300 overflow-x-auto text-[10px] leading-relaxed">
              {JSON.stringify(debug.context_slots_used, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
