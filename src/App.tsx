import { useState } from "react";
import {
  Routes,
  Route,
  useNavigate,
  useLocation,
  useParams,
} from "react-router-dom";
import { Sidebar } from "./components/Sidebar";
import { ToastProvider } from "./components/Toast";
import { Dashboard } from "./pages/Dashboard";
import { VulnDetailPage } from "./pages/VulnDetailPage";
import { ToolsPage } from "./pages/ToolsPage";
import { ToolDetailPage } from "./pages/ToolDetailPage";
import { LabsPage } from "./pages/LabsPage";
import { MethodologyPage } from "./pages/MethodologyPage";
import { CheatSheetPage } from "./pages/CheatSheetPage";
import { VulnerableLabRouter } from "./pages/vulnerable/VulnerableLabRouter";
import { AllToolsPage } from "./pages/AllToolsPage";
import { AllToolDetailPage } from "./pages/AllToolDetailPage";

export type PageType =
  | { type: "dashboard" }
  | { type: "vuln-detail"; id: string }
  | { type: "tools" }
  | { type: "tool-detail"; name: string }
  | { type: "labs" }
  | { type: "methodology" }
  | { type: "cheatsheet" }
  | { type: "vulnerable-lab"; labId: string }
  | { type: "all-tools" }
  | { type: "all-tool-detail"; id: string };

function VulnDetailPageWrapper({
  navigate,
}: {
  navigate: (page: PageType) => void;
}) {
  const { id } = useParams<{ id: string }>();
  return <VulnDetailPage vulnId={id!} navigate={navigate} />;
}

function ToolDetailPageWrapper({
  navigate,
}: {
  navigate: (page: PageType) => void;
}) {
  const { name } = useParams<{ name: string }>();
  return <ToolDetailPage toolName={name!} navigate={navigate} />;
}

function VulnerableLabRouterWrapper({
  navigate,
}: {
  navigate: (page: PageType) => void;
}) {
  const { labId } = useParams<{ labId: string }>();
  return <VulnerableLabRouter labId={labId!} navigate={navigate} />;
}

function AllToolDetailPageWrapper({
  navigate,
}: {
  navigate: (page: PageType) => void;
}) {
  const { id } = useParams<{ id: string }>();
  return <AllToolDetailPage toolId={id!} navigate={navigate} />;
}

export function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (page: PageType) => {
    switch (page.type) {
      case "dashboard":
        navigate("/");
        break;
      case "vuln-detail":
        navigate(`/vuln/${page.id}`);
        break;
      case "tools":
        navigate("/tools");
        break;
      case "tool-detail":
        navigate(`/tools/${page.name}`);
        break;
      case "labs":
        navigate("/labs");
        break;
      case "methodology":
        navigate("/methodology");
        break;
      case "cheatsheet":
        navigate("/cheatsheet");
        break;
      case "vulnerable-lab":
        navigate(`/vulnerable-lab/${page.labId}`);
        break;
      case "all-tools":
        navigate("/all-tools");
        break;
      case "all-tool-detail":
        navigate(`/all-tools/${page.id}`);
        break;
      default:
        navigate("/");
        break;
    }
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  const getCurrentPage = (): PageType => {
    const path = location.pathname;
    if (path.startsWith("/vuln/"))
      return { type: "vuln-detail", id: path.split("/")[2] };
    if (path.startsWith("/tools/") && path !== "/tools")
      return { type: "tool-detail", name: path.split("/")[2] };
    if (path === "/tools") return { type: "tools" };
    if (path === "/labs") return { type: "labs" };
    if (path === "/methodology") return { type: "methodology" };
    if (path === "/cheatsheet") return { type: "cheatsheet" };
    if (path.startsWith("/vulnerable-lab/"))
      return { type: "vulnerable-lab", labId: path.split("/")[2] };
    if (path === "/all-tools") return { type: "all-tools" };
    if (path.startsWith("/all-tools/"))
      return { type: "all-tool-detail", id: path.split("/")[2] };
    return { type: "dashboard" };
  };

  const currentPage = getCurrentPage();

  return (
    <div className="flex bg-[#0a0e1a] text-gray-100 min-h-screen font-sans overflow-hidden">
      {/* Mobile Top Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#0d1221] border-b border-gray-800/50 flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <h1 className="text-sm font-bold text-cyan-400">Kali Web Lab</h1>
        </div>
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 -mr-2 text-gray-400 hover:text-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>

      <Sidebar
        currentPage={currentPage}
        navigate={handleNavigate}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Content Area */}
      <main
        className={`flex-1 transition-all duration-300 min-h-screen overflow-y-auto pt-16 lg:pt-0 ${sidebarOpen ? "lg:ml-64" : "lg:ml-16"}`}
      >
        <div className="h-full">
          <Routes>
            <Route path="/" element={<Dashboard navigate={handleNavigate} />} />
            <Route
              path="/vuln/:id"
              element={<VulnDetailPageWrapper navigate={handleNavigate} />}
            />
            <Route
              path="/tools"
              element={<ToolsPage navigate={handleNavigate} />}
            />
            <Route
              path="/tools/:name"
              element={<ToolDetailPageWrapper navigate={handleNavigate} />}
            />
            <Route
              path="/labs"
              element={<LabsPage navigate={handleNavigate} />}
            />
            <Route
              path="/methodology"
              element={<MethodologyPage navigate={handleNavigate} />}
            />
            <Route
              path="/cheatsheet"
              element={<CheatSheetPage navigate={handleNavigate} />}
            />
            <Route
              path="/vulnerable-lab/:labId"
              element={<VulnerableLabRouterWrapper navigate={handleNavigate} />}
            />
            <Route
              path="/all-tools"
              element={<AllToolsPage navigate={handleNavigate} />}
            />
            <Route
              path="/all-tools/:id"
              element={<AllToolDetailPageWrapper navigate={handleNavigate} />}
            />
          </Routes>
        </div>
      </main>
      <ToastProvider />
    </div>
  );
}
