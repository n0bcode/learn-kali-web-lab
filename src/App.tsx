import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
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
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navigate = (page: PageType) => setCurrentPage(page);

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
    <div className="flex h-screen bg-[#0a0e1a] text-gray-100 overflow-hidden">
      <Sidebar
        currentPage={currentPage}
        navigate={navigate}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      <main className={`flex-1 overflow-y-auto transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-16'}`}>
        <div className="min-h-full">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
