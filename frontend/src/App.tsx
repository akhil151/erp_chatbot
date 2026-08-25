import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginModal } from './components/auth/LoginModal';
import { Navbar } from './components/layout/Navbar';
import { ChatContainer } from './components/chat/ChatContainer';
import { AcademicDashboard } from './components/dashboard/AcademicDashboard';
import { AdminAuditViewer } from './components/dashboard/AdminAuditViewer';

const AppContent: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [currentView, setCurrentView] = useState<'chat' | 'dashboard' | 'admin'>('chat');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-400">
        <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin mb-3" />
        <div className="text-xs font-medium">Connecting to College ERP...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginModal isOpen={true} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar currentView={currentView} onViewChange={setCurrentView} />
      <main className="flex-1 overflow-hidden">
        {currentView === 'chat' && <ChatContainer />}
        {currentView === 'dashboard' && <AcademicDashboard />}
        {currentView === 'admin' && <AdminAuditViewer />}
      </main>
    </div>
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
