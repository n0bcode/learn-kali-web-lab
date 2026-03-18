import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ToastProvider } from './components/Toast';
import { Dashboard } from './pages/Dashboard';
import { VulnDetailPage } from './pages/VulnDetailPage';
import { ToolsPage } from './pages/ToolsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { LabsPage } from './pages/LabsPage';
import { MethodologyPage } from './pages/MethodologyPage';
import { CheatSheetPage } from './pages/CheatSheetPage';
import { VulnerableLabRouter } from './pages/vulnerable/VulnerableLabRouter';

export type PageType =
  | { type: 'dashboard' }
  | { type: 'vuln-detail'; id: string }
  | { type: 'tools' }
  | { type: 'tool-detail'; name: string }
  | { type: 'labs' }
  | { type: 'methodology' }
  | { type: 'cheatsheet' }
  | { type: 'vulnerable-lab'; labId: string };

export function App() {
  const [currentPage, setCurrentPage] = useState<PageType>({ type: 'dashboard' });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = (page: PageType) => {
    setCurrentPage(page);
    // Auto-close sidebar on mobile after navigation
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  const renderPage = () => {
    switch (currentPage.type) {
      case 'dashboard':
        return <Dashboard navigate={navigate} />;
      case 'vuln-detail':
        return <VulnDetailPage vulnId={currentPage.id} navigate={navigate} />;
      case 'tools':
        return <ToolsPage navigate={navigate} />;
      case 'tool-detail':
        return <ToolDetailPage toolName={currentPage.name} navigate={navigate} />;
      case 'labs':
        return <LabsPage navigate={navigate} />;
      case 'methodology':
        return <MethodologyPage navigate={navigate} />;
      case 'cheatsheet':
        return <CheatSheetPage navigate={navigate} />;
      case 'vulnerable-lab':
        return <VulnerableLabRouter labId={currentPage.labId} navigate={navigate} />;
      default:
        return <Dashboard navigate={navigate} />;
    }
  };
  return (
    <div className="flex bg-[#0a0e1a] text-gray-100 min-h-screen font-sans overflow-hidden">
      {/* Mobile Top Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#0d1221] border-b border-gray-800/50 flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
          </div>
          <h1 className="text-sm font-bold text-cyan-400">Kali Web Lab</h1>
        </div>
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 -mr-2 text-gray-400 hover:text-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
      </div>

      <Sidebar
        currentPage={currentPage}
        navigate={navigate}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Content Area */}
      <main className={`flex-1 transition-all duration-300 min-h-screen overflow-y-auto pt-16 lg:pt-0 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}>
        <div className="h-full">
          {renderPage()}
        </div>
      </main>
      <ToastProvider />
    </div>
  );
}
