import React, { useState } from 'react';
import { IntentDebugInfo } from '../../types';
import { Terminal, Zap, ChevronDown, ChevronUp, CheckCircle, XCircle } from 'lucide-react';

interface DebugInspectorProps {
  debug?: IntentDebugInfo;
}

export const DebugInspector: React.FC<DebugInspectorProps> = ({ debug }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!debug) return null;

  const confPercent = Math.round(debug.confidence * 100);

  return (
    <div className="mt-2 text-xs border border-slate-800 rounded-lg bg-slate-950/60 overflow-hidden">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-3 py-1.5 flex items-center justify-between text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 transition"
      >
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-brand-400" />
          <span className="font-mono font-medium">
            Intent: <strong className="text-brand-300">{debug.detected_intent}</strong> ({confPercent}%)
          </span>
          <span className="text-slate-600">|</span>
          <div className="flex items-center gap-1 text-slate-400">
            <Zap className="w-3 h-3 text-amber-400" />
            <span>{debug.latency_ms}ms</span>
          </div>
          <span className="text-slate-600">|</span>
          <div className="flex items-center gap-1">
            {debug.was_authorized ? (
              <span className="text-emerald-400 flex items-center gap-0.5">
                <CheckCircle className="w-3 h-3" /> RBAC Permitted
              </span>
            ) : (
              <span className="text-rose-400 flex items-center gap-0.5">
                <XCircle className="w-3 h-3" /> RBAC Blocked
              </span>
            )}
          </div>
        </div>
        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {isExpanded && (
        <div className="p-3 border-t border-slate-800/80 bg-slate-950/90 font-mono text-[11px] space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-slate-500 block mb-0.5">Service Invoked:</span>
              <span className="text-emerald-400 font-semibold">{debug.service_called || 'Direct Response'}</span>
            </div>
            <div>
              <span className="text-slate-500 block mb-0.5">Confidence Score:</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-500 rounded-full"
                    style={{ width: `${confPercent}%` }}
                  />
                </div>
                <span className="text-slate-300">{debug.confidence.toFixed(3)}</span>
              </div>
            </div>
          </div>

          <div>
            <span className="text-slate-500 block mb-0.5">Extracted Query Entities:</span>
            <pre className="p-2 bg-slate-900 rounded border border-slate-800 text-slate-300 overflow-x-auto">
              {JSON.stringify(debug.extracted_entities, null, 2)}
            </pre>
          </div>

          <div>
            <span className="text-slate-500 block mb-0.5">Context Memory State:</span>
            <pre className="p-2 bg-slate-900 rounded border border-slate-800 text-slate-300 overflow-x-auto">
              {JSON.stringify(debug.context_slots_used, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
