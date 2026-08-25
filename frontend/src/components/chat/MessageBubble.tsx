import React from 'react';
import { ChatMessage } from '../../types';
import { Bot, User as UserIcon, Clock } from 'lucide-react';
import { DebugInspector } from './DebugInspector';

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
        <div key={key} className="overflow-x-auto my-2 rounded-lg border border-slate-700/60">
          <table className="min-w-full text-xs text-left">
            <thead className="bg-slate-800/90 text-brand-300 font-semibold border-b border-slate-700">
              <tr>
                {header.map((col, idx) => (
                  <th key={idx} className="px-3 py-2 border-r border-slate-700/50 last:border-r-0">
                    {parseInline(col.trim())}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-800/40 transition">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 text-slate-200 border-r border-slate-800/50 last:border-r-0">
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
    // Replace **bold** and `code`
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
        parts.push(<strong key={match.index} className="font-semibold text-white">{token.slice(2, -2)}</strong>);
      } else if (token.startsWith('`') && token.endsWith('`')) {
        parts.push(
          <code key={match.index} className="px-1.5 py-0.5 rounded bg-slate-800 text-brand-300 font-mono text-[11px]">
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
          <h3 key={idx} className="text-sm font-bold text-slate-100 mt-2 mb-1">
            {parseInline(trimmed.replace('### ', ''))}
          </h3>
        );
      } else if (trimmed.startsWith('> ')) {
        elements.push(
          <div key={idx} className="my-1.5 pl-3 py-1 border-l-2 border-brand-400 bg-brand-500/5 text-xs text-slate-300 rounded-r">
            {parseInline(trimmed.replace('> ', ''))}
          </div>
        );
      } else if (trimmed.startsWith('- ')) {
        elements.push(
          <li key={idx} className="ml-4 text-xs text-slate-200 list-disc my-0.5">
            {parseInline(trimmed.replace('- ', ''))}
          </li>
        );
      } else if (trimmed === '') {
        elements.push(<div key={idx} className="h-1.5" />);
      } else {
        elements.push(
          <p key={idx} className="text-xs leading-relaxed text-slate-200">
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
    <div className={`flex gap-3 my-3.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar Icon */}
      <div
        className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md ${
          isUser
            ? 'bg-brand-600 text-white'
            : 'bg-slate-800 border border-slate-700 text-brand-400'
        }`}
      >
        {isUser ? <UserIcon className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      {/* Bubble Container */}
      <div className={`max-w-2xl ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        <div
          className={`p-3.5 rounded-2xl shadow-lg border text-sm ${
            isUser
              ? 'bg-brand-600 border-brand-500 text-white rounded-tr-none'
              : 'bg-slate-900/90 border-slate-800 text-slate-100 rounded-tl-none markdown-content'
          }`}
        >
          {isUser ? (
            <p className="text-xs leading-relaxed whitespace-pre-wrap">{message.content}</p>
          ) : (
            <div className="space-y-1">{renderFormattedMarkdown(message.content)}</div>
          )}
        </div>

        {/* Debug Info Inspector for Assistant Responses */}
        {!isUser && message.debug && (
          <div className="w-full">
            <DebugInspector debug={message.debug} />
          </div>
        )}

        {/* Suggested Followup Chips */}
        {!isUser && message.suggested_followups && message.suggested_followups.length > 0 && onSelectSuggestion && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {message.suggested_followups.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectSuggestion(q)}
                className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-slate-800/90 hover:bg-brand-500/20 text-slate-300 hover:text-brand-300 border border-slate-700 hover:border-brand-500/40 transition flex items-center gap-1 shadow-sm"
              >
                <span>💡</span> {q}
              </button>
            ))}
          </div>
        )}

        {/* Timestamp */}
        <div className="flex items-center gap-1 text-[10px] text-slate-500 mt-1 px-1">
          <Clock className="w-2.5 h-2.5" />
          <span>{timeFormatted}</span>
        </div>
      </div>
    </div>
  );
};
