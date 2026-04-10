import {
  Shield,
  Bug,
  Wrench,
  FlaskConical,
  Map,
  FileText,
  ChevronLeft,
  ChevronRight,
  Terminal,
  LayoutDashboard,
  Sun,
  Moon,
} from "lucide-react";
import type { PageType } from "../App";
import { vulnModules } from "../data/vulnerabilities";
import { SearchBar } from "./SearchBar";
import { useTheme, type Theme } from "../hooks/useTheme";

interface SidebarProps {
  currentPage: PageType;
  navigate: (page: PageType) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({
  currentPage,
  navigate,
  isOpen,
  onToggle,
}: SidebarProps) {
  const { theme, setTheme } = useTheme();

  const isActive = (type: string, id?: string) => {
    if (currentPage.type === type) {
      if (id && "id" in currentPage)
        return (currentPage as { id: string }).id === id;
      return true;
    }
    return false;
  };

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      page: { type: "dashboard" as const },
    },
    { icon: Wrench, label: "Kali Tools", page: { type: "tools" as const } },
    {
      icon: Terminal,
      label: "All Tools Database",
      page: { type: "all-tools" as const },
    },
    { icon: FlaskConical, label: "Labs", page: { type: "labs" as const } },
    { icon: Map, label: "Methodology", page: { type: "methodology" as const } },
    {
      icon: FileText,
      label: "Cheat Sheets",
      page: { type: "cheatsheet" as const },
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={onToggle}
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-full bg-kali-surface border-r border-kali-border z-50 transition-all duration-300 flex flex-col ${
          isOpen
            ? "translate-x-0 w-64"
            : "-translate-x-full lg:translate-x-0 lg:w-16"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-kali-border h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              <Shield size={18} className="text-kali-text-primary" />
            </div>
            {isOpen && (
              <div className="animate-fade-in whitespace-nowrap overflow-hidden">
                <h1 className="text-sm font-bold text-cyan-400">
                  Kali Web Lab
                </h1>
                <p className="text-xxs text-kali-text-muted">
                  Security Learning
                </p>
              </div>
            )}
          </div>
          <button
            onClick={onToggle}
            className={`flex items-center justify-center transition-colors z-50 ${
              !isOpen
                ? "absolute -right-3 top-6 w-6 h-6 bg-kali-surface border border-kali-border rounded-full shadow-sm text-kali-text-secondary hover:text-kali-text-primary hover:bg-kali-surface-hover"
                : "p-1.5 rounded-lg text-kali-text-secondary hover:text-kali-text-primary hover:bg-kali-surface-hover"
            }`}
          >
            {isOpen ? <ChevronLeft size={16} /> : <ChevronRight size={14} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1 scrollbar-thin">
          {/* Search Bar */}
          <div className="pb-3">
            <SearchBar
              isSidebarOpen={isOpen}
              onOpenSidebar={() => {
                if (!isOpen) onToggle();
              }}
              onNavigate={(page) => {
                navigate(page);
                if (window.innerWidth < 1024) {
                  onToggle();
                }
              }}
            />
          </div>
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.page)}
              className={`w-full flex items-center gap-3 px-3 py-3 min-h-11 rounded-lg text-sm transition-all ${
                isActive(item.page.type)
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                  : "text-kali-text-secondary hover:bg-kali-surface-hover/50 hover:text-kali-text-primary"
              }`}
              title={item.label}
            >
              <item.icon size={18} className="shrink-0" />
              <span
                className={`truncate transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 lg:opacity-0 hidden lg:block"}`}
              >
                {item.label}
              </span>
            </button>
          ))}

          {isOpen && (
            <div className="animate-fade-in">
              <div className="pt-4 pb-2 px-3">
                <p className="text-xxs uppercase tracking-wider text-kali-text-muted font-semibold flex items-center gap-2">
                  <Bug size={12} />
                  Vulnerabilities
                </p>
              </div>
              {vulnModules.map((vuln) => (
                <button
                  key={vuln.id}
                  onClick={() => navigate({ type: "vuln-detail", id: vuln.id })}
                  className={`w-full flex items-center gap-3 px-3 py-3 min-h-11 rounded-lg text-sm transition-all ${
                    isActive("vuln-detail", vuln.id)
                      ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                      : "text-kali-text-secondary hover:bg-kali-surface-hover hover:text-kali-text-primary"
                  }`}
                >
                  <span className="text-base shrink-0">{vuln.icon}</span>
                  <span className="truncate text-xs">{vuln.title}</span>
                </button>
              ))}
            </div>
          )}
        </nav>

        {/* Footer */}
        <div
          className={`p-4 border-t border-kali-border transition-all duration-300 mt-auto`}
        >
          {isOpen ? (
            <>
              <div className="flex items-center justify-between gap-2 text-xs text-kali-text-muted whitespace-nowrap mb-4">
                <div className="flex items-center gap-2">
                  <Terminal size={14} className="shrink-0" />
                  <span>Kali Web Lab v1.0</span>
                </div>
              </div>

              <div className="flex items-center gap-1 p-1 bg-kali-surface-hover rounded-lg border border-kali-border">
                {(["default", "light", "hacker"] as Theme[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    title={`Theme: ${t}`}
                    className={`flex-1 flex items-center justify-center py-1.5 rounded-md text-xs font-bold transition-all ${
                      theme === t
                        ? "bg-kali-surface text-kali-text-primary border border-kali-border shadow-sm"
                        : "text-kali-text-muted hover:text-kali-text-secondary"
                    }`}
                  >
                    {t === "default" && <Moon size={14} />}
                    {t === "light" && <Sun size={14} />}
                    {t === "hacker" && <Terminal size={14} />}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2">
              {(["default", "light", "hacker"] as Theme[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  title={`Theme: ${t}`}
                  className={`p-2 rounded-md transition-all ${
                    theme === t
                      ? "bg-kali-surface text-kali-text-primary border border-kali-border shadow-sm"
                      : "text-kali-text-muted hover:text-kali-text-secondary"
                  }`}
                >
                  {t === "default" && <Moon size={14} />}
                  {t === "light" && <Sun size={14} />}
                  {t === "hacker" && <Terminal size={14} />}
                </button>
              ))}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
