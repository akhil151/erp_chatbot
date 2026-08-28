import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginModal } from './components/auth/LoginModal';
import { AppShell } from './components/layout/AppShell';
import { OverviewDashboard } from './components/dashboard/OverviewDashboard';
import { ChatContainer } from './components/chat/ChatContainer';
import { MarksView } from './components/views/MarksView';
import { AttendanceView } from './components/views/AttendanceView';
import { FeesView } from './components/views/FeesView';
import { TimetableView } from './components/views/TimetableView';
import { SubjectsView } from './components/views/SubjectsView';
import { FacultyClassesView } from './components/views/FacultyClassesView';
import { AdminView } from './components/views/AdminView';
import { ProfileView } from './components/views/ProfileView';
import { AppView } from './types';
import { Sparkles } from 'lucide-react';

const AppContent: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [currentView, setCurrentView] = useState<AppView>('overview');
  const [pendingAIQuery, setPendingAIQuery] = useState<string | null>(null);

  const handleAskAI = (query: string) => {
    setPendingAIQuery(query);
    setCurrentView('chat');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cyber-950 flex flex-col items-center justify-center text-slate-400 relative overflow-hidden select-none">
        {/* Background pulsing glow */}
        <div className="absolute w-72 h-72 rounded-full bg-sky-500/10 blur-3xl pointer-events-none animate-pulse-slow" />
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 p-0.5 flex items-center justify-center shadow-glow-cyan mb-4 animate-bounce">
            <div className="w-full h-full bg-cyber-950 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-sky-400" />
            </div>
          </div>
          <div className="text-sm font-bold font-mono text-white tracking-wider">
            COLLEGE ERP AI MATRIX
          </div>
          <div className="text-xs text-sky-400/80 font-mono mt-1">
            Establishing Secure Cryptographic Telemetry...
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginModal isOpen={true} />;
  }

  return (
    <AppShell currentView={currentView} onViewChange={setCurrentView}>
      {currentView === 'overview' && (
        <OverviewDashboard onNavigate={setCurrentView} onAskAI={handleAskAI} />
      )}

      {currentView === 'chat' && (
        <ChatContainer
          initialQuery={pendingAIQuery}
          onClearInitialQuery={() => setPendingAIQuery(null)}
        />
      )}

      {currentView === 'marks' && <MarksView onAskAI={handleAskAI} />}

      {currentView === 'attendance' && <AttendanceView onAskAI={handleAskAI} />}

      {currentView === 'fees' && <FeesView onAskAI={handleAskAI} />}

      {currentView === 'timetable' && <TimetableView onAskAI={handleAskAI} />}

      {currentView === 'subjects' && <SubjectsView onAskAI={handleAskAI} />}

      {currentView === 'faculty_classes' && <FacultyClassesView onAskAI={handleAskAI} />}

      {currentView === 'admin' && <AdminView />}

      {currentView === 'profile' && <ProfileView />}
    </AppShell>
  );
};

export function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
