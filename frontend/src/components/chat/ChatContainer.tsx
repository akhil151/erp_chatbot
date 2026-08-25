import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../api/client';
import { ChatMessage, ChatSession } from '../../types';
import { MessageBubble } from './MessageBubble';
import { SuggestedQuestions } from './SuggestedQuestions';
import { Send, RotateCcw, Sparkles, MessageSquare, Bot, Plus, Trash2 } from 'lucide-react';

export const ChatContainer: React.FC = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeSessionId, setActiveSessionId] = useState<number | null>(null);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [isResetContext, setIsResetContext] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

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
  };

  const deleteSession = async (e: React.MouseEvent, sessionId: number) => {
    e.stopPropagation();
    try {
      await apiClient.delete(`/chat/sessions/${sessionId}`);
      setSessions(prev => prev.filter(s => s.id !== sessionId));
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

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage.trim();
    if (!text || isLoading) return;

    setInputMessage('');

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
      const errorMsg: ChatMessage = {
        id: Date.now() + 1,
        sender: 'assistant',
        content: '⚠️ ' + (err.response?.data?.detail || 'An error occurred while connecting to the ERP assistant.'),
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

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden bg-slate-950">
      {/* Conversation Sessions History Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900/50 hidden md:flex flex-col">
        <div className="p-3 border-b border-slate-800">
          <button
            type="button"
            onClick={startNewChat}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white font-medium text-xs transition shadow"
          >
            <Plus className="w-4 h-4" />
            <span>New Conversation</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <div className="px-2 py-1 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Recent Sessions
          </div>
          {sessions.length === 0 ? (
            <div className="p-3 text-center text-xs text-slate-500 italic">No past conversations</div>
          ) : (
            sessions.map((session) => (
              <div
                key={session.id}
                onClick={() => loadSession(session.id)}
                className={`group w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs cursor-pointer transition ${
                  activeSessionId === session.id
                    ? 'bg-slate-800 text-brand-300 font-semibold border border-brand-500/30'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <MessageSquare className="w-3.5 h-3.5 flex-shrink-0 text-slate-400" />
                  <span className="truncate">{session.title}</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => deleteSession(e, session.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-400 text-slate-500 transition"
                  title="Delete chat"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* Main Chat Flow */}
      <main className="flex-1 flex flex-col h-full bg-slate-950/80 relative">
        {/* Chat Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="max-w-4xl mx-auto">
            {messages.length === 0 ? (
              <div className="pt-8 pb-4 text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-500/10 border border-brand-500/30 text-brand-400 mb-4 shadow-lg shadow-brand-500/10">
                  <Bot className="w-7 h-7" />
                </div>
                <h1 className="text-xl font-bold text-white">How can I help you today?</h1>
                <p className="text-xs text-slate-400 mt-1.5 max-w-md mx-auto">
                  Ask natural questions about Marks, Attendance, Fees, Schedules, Subjects, or Faculty Classes.
                </p>

                {user && <SuggestedQuestions role={user.role} onSelect={(q) => handleSendMessage(q)} />}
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
                  <div className="flex gap-3 my-3">
                    <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 text-brand-400 flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-400 flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                      <span className="text-[11px] font-mono text-slate-500">Processing query with local AI models...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 border-t border-slate-800/80 bg-slate-900/60 backdrop-blur-md">
          <div className="max-w-4xl mx-auto">
            {/* Memory / Context indicator */}
            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2 px-1">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-brand-400" />
                <span>Multi-turn contextual memory active</span>
              </div>
              <button
                type="button"
                onClick={() => setIsResetContext(!isResetContext)}
                className={`flex items-center gap-1 px-2 py-0.5 rounded transition ${
                  isResetContext
                    ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
                title="Reset conversation context for next query"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{isResetContext ? 'Resetting Context' : 'Reset Context'}</span>
              </button>
            </div>

            <div className="relative flex items-center">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about marks, attendance, timetable, fees, or subjects..."
                disabled={isLoading}
                className="w-full pl-4 pr-12 py-3 bg-slate-800/90 border border-slate-700/80 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 shadow-inner"
              />
              <button
                type="button"
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim() || isLoading}
                className="absolute right-2 p-2 rounded-lg bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white transition disabled:opacity-30 disabled:cursor-not-allowed shadow-md shadow-brand-500/20"
                title="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
