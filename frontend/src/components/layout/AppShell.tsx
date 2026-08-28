import React, { useState } from 'react';
import { AppView } from '../../types';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { ThreeBackground } from '../visuals/ThreeBackground';

interface AppShellProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  currentView,
  onViewChange,
  children,
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-cyber-950 text-slate-100 flex overflow-hidden">
      {/* Reusable Three.js Ambient Particle Constellation Layer */}
      <ThreeBackground intensity="subtle" />

      {/* Navigation Sidebar */}
      <Sidebar
        currentView={currentView}
        onViewChange={onViewChange}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        mobileOpen={mobileSidebarOpen}
        onMobileClose={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden z-10">
        <TopBar
          currentView={currentView}
          onViewChange={onViewChange}
          onOpenMobileMenu={() => setMobileSidebarOpen(true)}
        />

        <main className="flex-1 overflow-y-auto relative scroll-smooth focus:outline-none">
          <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 animate-in fade-in duration-300">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
