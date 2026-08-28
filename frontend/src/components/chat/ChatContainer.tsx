import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../api/client';
import { ChatMessage, ChatSession, AIOrbState } from '../../types';
import { MessageBubble } from './MessageBubble';
import { SuggestedQuestions } from './SuggestedQuestions';
import { ThreeAICore } from '../visuals/ThreeAICore';
import {
  Send,
  RotateCcw,
  Sparkles,
  MessageSquare,
  Bot,
  Plus,
  Trash2,
  Cpu,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface ChatContainerProps {
  initialQuery?: string | null;
  onClearInitialQuery?: () => void;
}

export const ChatContainer: React.FC<ChatContainerProps> = ({
  initialQuery,
  onClearInitialQuery,
}) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeSessionId, setActiveSessionId] = useState<number | null>(null);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [isResetContext, setIsResetContext] = useState(false);
  const [aiState, setAiState] = useState<AIOrbState>('idle');
  const [sessionsOpen, setSessionsOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Load chat sessions on mount
  const loadSessions = async () => {
    try {
      const res = await apiClient.get('/chat/sessions');
      setSessions(res.data);
      if (res.data.length > 0 && !activeSessionId) {
        loadSession(res.data[0].id);
      }
    } catch (err) {
      console.error('Failed to load chat sessions:', err);
    }
  };

  const loadSession = async (sessionId: number) => {
    try {
      const res = await apiClient.get(`/chat/sessions/${sessionId}`);
      setActiveSessionId(sessionId);
      setMessages(res.data.messages || []);
    } catch (err) {
      console.error('Failed to load session messages:', err);
    }
  };

  const startNewChat = () => {
    setActiveSessionId(null);
    setMessages([]);
    setIsResetContext(false);
    setAiState('idle');
  };

  const deleteSession = async (e: React.MouseEvent, sessionId: number) => {
    e.stopPropagation();
    try {
      await apiClient.delete(`/chat/sessions/${sessionId}`);
      setSessions((prev) => prev.filter((s) => s.id !== sessionId));
      if (activeSessionId === sessionId) {
        startNewChat();
      }
    } catch (err) {
      console.error('Failed to delete session:', err);
    }
  };

  useEffect(() => {
    loadSessions();
  }, [user]);

  // Handle initial query if passed from dashboard
  useEffect(() => {
    if (initialQuery) {
      handleSendMessage(initialQuery);
      if (onClearInitialQuery) onClearInitialQuery();
    }
  }, [initialQuery]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage.trim();
    if (!text || isLoading) return;

    setInputMessage('');
    setAiState('processing');

    // Optimistic user message append
    const tempUserMsg: ChatMessage = {
      id: Date.now(),
      sender: 'user',
      content: text,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempUserMsg]);
    setIsLoading(true);

    try {
      const response = await apiClient.post('/chat/message', {
        message: text,
        session_id: activeSessionId,
        reset_context: isResetContext,
      });

      const resData = response.data;
      setActiveSessionId(resData.session_id);
      setIsResetContext(false);
      setAiState('response');
      setTimeout(() => setAiState('idle'), 3000);

      const assistantMsg: ChatMessage = {
        id: resData.message_id,
        sender: 'assistant',
        content: resData.response,
        intent: resData.intent,
        confidence: resData.confidence,
        entities: resData.entities,
        structured_data: resData.data,
        suggested_followups: resData.suggested_followups,
        debug: resData.debug,
        was_authorized: resData.authorized,
        latency_ms: resData.debug?.latency_ms,
        created_at: resData.created_at,
      };

      setMessages((prev) => [...prev, assistantMsg]);
      // Refresh session list
      loadSessions();
    } catch (err: any) {
      setAiState('error');
      setTimeout(() => setAiState('idle'), 3000);
      const errorMsg: ChatMessage = {
        id: Date.now() + 1,
        sender: 'assistant',
        content:
          '⚠️ ' +
          (err.response?.data?.detail ||
            'An error occurred while connecting to the ERP assistant.'),
        created_at: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleFocus = () => {
    if (aiState !== 'processing') {
      setAiState('input');
    }
  };

  const handleBlur = () => {
    if (aiState === 'input') {
      setAiState('idle');
    }
  };

  return (
    <div className="flex h-[calc(100vh-8.5rem)] sm:h-[calc(100vh-7.5rem)] rounded-2xl border border-cyber-border bg-cyber-950/90 backdrop-blur-2xl overflow-hidden shadow-glass relative">
      {/* 1. Conversation History Sidebar */}
      <aside
        className={`border-r border-cyber-border bg-cyber-900/60 backdrop-blur-xl transition-all duration-300 flex flex-col z-20 ${
          sessionsOpen ? 'w-64' : 'w-0 border-r-0'
        } overflow-hidden`}
      >
        <div className="p-3 border-b border-cyber-border flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={startNewChat}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-xs transition shadow-glow-cyan"
          >
            <Plus className="w-4 h-4" />
            <span>New Chat Session</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <div className="px-2 py-1 text-[10px] font-mono font-semibold text-slate-400 uppercase tracking-widest">
            Recent Telemetry Logs
          </div>
          {sessions.length === 0 ? (
            <div className="p-4 text-center text-xs text-slate-400 font-mono">
              No previous chat history
            </div>
          ) : (
            sessions.map((session) => (
              <div
                key={session.id}
                onClick={() => loadSession(session.id)}
                className={`group w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs cursor-pointer transition ${
                  activeSessionId === session.id
                    ? 'bg-sky-500/20 text-white font-semibold border border-sky-500/40 shadow-glow-cyan'
                    : 'text-slate-300 hover:bg-cyber-850 hover:text-white border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2 truncate min-w-0">
                  <MessageSquare className="w-3.5 h-3.5 flex-shrink-0 text-sky-400" />
                  <span className="truncate">{session.title}</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => deleteSession(e, session.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-400 text-slate-500 transition ml-1 flex-shrink-0"
                  title="Delete chat session"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* 2. Main AI Chat Stream */}
      <main className="flex-1 flex flex-col h-full bg-cyber-950/80 relative min-w-0">
        {/* Top Control Bar */}
        <div className="px-4 py-2.5 border-b border-cyber-border bg-cyber-900/50 backdrop-blur-md flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSessionsOpen(!sessionsOpen)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-cyber-850 border border-cyber-border transition"
              title={sessionsOpen ? 'Collapse sessions' : 'Expand sessions'}
            >
              {sessionsOpen ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>

            <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span>Multi-Turn Contextual Vector Memory</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsResetContext(!isResetContext)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono transition ${
                isResetContext
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-glow-rose'
                  : 'text-slate-400 hover:text-slate-200 bg-cyber-900 border border-cyber-border'
              }`}
              title="Toggle fresh conversational context for next query"
            >
              <RotateCcw className={`w-3 h-3 ${isResetContext ? 'animate-spin' : ''}`} />
              <span>{isResetContext ? 'Context Will Reset' : 'Reset Context'}</span>
            </button>
          </div>
        </div>

        {/* Chat Messages Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="max-w-4xl mx-auto">
            {messages.length === 0 ? (
              <div className="py-6 sm:py-10 text-center select-none animate-in fade-in zoom-in-95 duration-300">
                {/* Centerpiece 3D Interactive AI Holographic Orb */}
                <div className="flex items-center justify-center my-2">
                  <ThreeAICore state={aiState} size="lg" interactive={true} />
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400 mt-2 mb-3">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>COLLEGE ERP AI OPERATING CORE</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  How can I assist your academic journey?
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
                  Ask natural questions about Marks, Attendance eligibility, Fee dues, Master timetables, or Teaching schedules.
                </p>

                {user && (
                  <SuggestedQuestions
                    role={user.role}
                    onSelect={(q) => handleSendMessage(q)}
                  />
                )}
              </div>
            ) : (
              <div>
                {messages.map((msg) => (
                  <MessageBubble
                    key={msg.id}
                    message={msg}
                    onSelectSuggestion={(q) => handleSendMessage(q)}
                  />
                ))}

                {isLoading && (
                  <div className="flex gap-3 my-4 animate-in fade-in duration-200">
                    <div className="w-9 h-9 rounded-xl bg-cyber-900 border border-sky-500/40 text-sky-400 flex items-center justify-center shadow-glow-cyan flex-shrink-0">
                      <Bot className="w-4 h-4 animate-spin-slow" />
                    </div>
                    <div className="p-4 rounded-2xl rounded-tl-none bg-cyber-900/90 border border-cyber-border text-xs text-slate-300 flex items-center gap-3 shadow-glass">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                      <span className="font-mono text-sky-300">
                        Neural Vector Intent Classification & ERP Database Telemetry...
                      </span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        {/* 3. Futuristic Command Input Bar */}
        <div className="p-3 sm:p-4 border-t border-cyber-border bg-cyber-950/90 backdrop-blur-2xl">
          <div className="max-w-4xl mx-auto">
            <div className="relative flex items-center">
              <input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={handleFocus}
                onBlur={handleBlur}
                placeholder="Ask about marks, attendance percentage, pending fees, today's schedule..."
                disabled={isLoading}
                className="w-full pl-5 pr-14 py-3.5 bg-cyber-900/90 border border-cyber-border rounded-2xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 shadow-inner transition"
              />
              <button
                type="button"
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim() || isLoading}
                className="absolute right-2.5 p-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 active:from-sky-600 active:to-indigo-700 text-white transition disabled:opacity-30 disabled:cursor-not-allowed shadow-glow-cyan"
                title="Send Command (Enter)"
                aria-label="Send Query"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 px-1 font-mono">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-sky-400" />
                <span>AI NLP Model: sentence-transformers/all-MiniLM-L6-v2</span>
              </div>
              <span className="hidden sm:inline">Press Enter to Send</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
