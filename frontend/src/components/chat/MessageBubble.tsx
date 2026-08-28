import React from 'react';
import { ChatMessage } from '../../types';
import { Bot, User as UserIcon, Clock, Sparkles } from 'lucide-react';
import { DebugInspector } from './DebugInspector';
import { StructuredDataCard } from './StructuredDataCard';

interface MessageBubbleProps {
  message: ChatMessage;
  onSelectSuggestion?: (question: string) => void;
}

// Markdown parser converting tables, bold text, bullet points, blockquotes into clean JSX
const renderFormattedMarkdown = (text: string) => {
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let tableRows: string[][] = [];
  let inTable = false;

  const flushTable = (key: string) => {
    if (tableRows.length > 0) {
      const header = tableRows[0];
      const rows = tableRows.slice(1).filter(r => !r.every(c => c.trim().match(/^[:\- ]+$/)));
      elements.push(
        <div key={key} className="overflow-x-auto my-2.5 rounded-xl border border-cyber-border bg-cyber-950/60">
          <table className="min-w-full text-xs text-left">
            <thead className="bg-cyber-900/90 text-sky-400 font-mono font-semibold border-b border-cyber-border">
              <tr>
                {header.map((col, idx) => (
                  <th key={idx} className="px-3.5 py-2.5 border-r border-cyber-border/40 last:border-r-0 uppercase tracking-wider text-[11px]">
                    {parseInline(col.trim())}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-cyber-border/40">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-cyber-850/60 transition">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2.5 text-slate-200 border-r border-cyber-border/30 last:border-r-0 text-xs">
                      {parseInline(cell.trim())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      tableRows = [];
      inTable = false;
    }
  };

  const parseInline = (str: string): React.ReactNode => {
    const parts: React.ReactNode[] = [];
    const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(str)) !== null) {
      if (match.index > lastIndex) {
        parts.push(str.substring(lastIndex, match.index));
      }
      const token = match[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        parts.push(<strong key={match.index} className="font-bold text-white tracking-tight">{token.slice(2, -2)}</strong>);
      } else if (token.startsWith('`') && token.endsWith('`')) {
        parts.push(
          <code key={match.index} className="px-1.5 py-0.5 rounded bg-cyber-950 border border-cyber-border text-sky-300 font-mono text-[11px]">
            {token.slice(1, -1)}
          </code>
        );
      } else if (token.startsWith('*') && token.endsWith('*')) {
        parts.push(<em key={match.index} className="text-slate-400">{token.slice(1, -1)}</em>);
      }
      lastIndex = match.index + token.length;
    }

    if (lastIndex < str.length) {
      parts.push(str.substring(lastIndex));
    }

    return parts.length > 0 ? parts : str;
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      inTable = true;
      const cells = trimmed.split('|').slice(1, -1);
      tableRows.push(cells);
    } else {
      if (inTable) {
        flushTable(`table-${idx}`);
      }

      if (trimmed.startsWith('### ')) {
        elements.push(
          <h3 key={idx} className="text-sm font-bold text-white mt-3 mb-1.5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            {parseInline(trimmed.replace('### ', ''))}
          </h3>
        );
      } else if (trimmed.startsWith('> ')) {
        elements.push(
          <div key={idx} className="my-2 pl-3.5 py-1.5 border-l-2 border-sky-400 bg-sky-500/10 text-xs text-slate-300 rounded-r-xl">
            {parseInline(trimmed.replace('> ', ''))}
          </div>
        );
      } else if (trimmed.startsWith('- ')) {
        elements.push(
          <li key={idx} className="ml-4 text-xs text-slate-200 list-disc my-1 leading-relaxed">
            {parseInline(trimmed.replace('- ', ''))}
          </li>
        );
      } else if (trimmed === '') {
        elements.push(<div key={idx} className="h-1.5" />);
      } else {
        elements.push(
          <p key={idx} className="text-xs leading-relaxed text-slate-200 my-1">
            {parseInline(trimmed)}
          </p>
        );
      }
    }
  });

  if (inTable) {
    flushTable('table-end');
  }

  return elements;
};

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, onSelectSuggestion }) => {
  const isUser = message.sender === 'user';
  const timeFormatted = new Date(message.created_at || Date.now()).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`flex gap-3 my-4 ${isUser ? 'flex-row-reverse' : 'flex-row'} animate-in fade-in slide-in-from-bottom-2 duration-200`}>
      {/* Avatar Icon */}
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-glass ${
          isUser
            ? 'bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-glow-cyan'
            : 'bg-cyber-900 border border-cyber-border-active text-sky-400'
        }`}
      >
        {isUser ? <UserIcon className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      {/* Bubble Container */}
      <div className={`max-w-3xl ${isUser ? 'items-end' : 'items-start'} flex flex-col flex-1 min-w-0`}>
        <div
          className={`p-4 rounded-2xl shadow-glass border text-sm relative ${
            isUser
              ? 'bg-gradient-to-r from-sky-600 to-indigo-700 border-sky-400/40 text-white rounded-tr-none'
              : 'bg-cyber-900/90 backdrop-blur-xl border-cyber-border text-slate-100 rounded-tl-none markdown-content w-full'
          }`}
        >
          {isUser ? (
            <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-medium">{message.content}</p>
          ) : (
            <div className="space-y-1">
              {renderFormattedMarkdown(message.content)}
              {message.structured_data && (
                <StructuredDataCard data={message.structured_data} intent={message.intent} />
              )}
            </div>
          )}
        </div>

        {/* Telemetry Debug Inspector */}
        {!isUser && message.debug && (
          <div className="w-full">
            <DebugInspector debug={message.debug} />
          </div>
        )}

        {/* Suggested Followup Action Chips */}
        {!isUser && message.suggested_followups && message.suggested_followups.length > 0 && onSelectSuggestion && (
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {message.suggested_followups.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectSuggestion(q)}
                className="px-3 py-1 text-[11px] font-medium rounded-full bg-cyber-900/90 hover:bg-sky-500/20 text-slate-300 hover:text-sky-300 border border-cyber-border hover:border-sky-500/40 transition flex items-center gap-1.5 shadow-sm group"
              >
                <Sparkles className="w-3 h-3 text-amber-400 group-hover:rotate-12 transition-transform" />
                <span>{q}</span>
              </button>
            ))}
          </div>
        )}

        {/* Timestamp */}
        <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1 px-1 font-mono">
          <Clock className="w-2.5 h-2.5" />
          <span>{timeFormatted}</span>
        </div>
      </div>
    </div>
  );
};
