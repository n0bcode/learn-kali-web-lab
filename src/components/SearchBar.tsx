import { useState, useRef, useEffect } from "react";
import { Search, Monitor, Moon, Sun, Terminal } from "lucide-react";
import { vulnModules, kaliTools } from "../data/vulnerabilities";
import type { PageType } from "../App";
import { Badge } from "./ui/badge";
import { useTheme } from "../hooks/useTheme";
import { motion, AnimatePresence } from "framer-motion";

interface SearchBarProps {
  onNavigate: (page: PageType) => void;
  isSidebarOpen?: boolean;
  onOpenSidebar?: () => void;
}

interface SearchResult {
  type: "vulnerability" | "tool" | "command";
  id: string;
  title: string;
  category?: string;
  action?: () => void;
  icon?: React.ReactNode;
}

export function SearchBar({
  onNavigate,
  isSidebarOpen = true,
}: SearchBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { setTheme } = useTheme();

  // Handle Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    } else if (!isOpen) {
      setQuery("");
    }
  }, [isOpen]);

  const searchResults: SearchResult[] = [];
  const searchLower = query.toLowerCase();

  // Command matching
  if (searchLower.startsWith(">")) {
    const cmdQuery = searchLower.slice(1).trim();
    const commands: SearchResult[] = [
      {
        type: "command",
        id: "theme-default",
        title: "Theme: Default (Dark)",
        icon: <Moon size={14} />,
        action: () => setTheme("default"),
      },
      {
        type: "command",
        id: "theme-light",
        title: "Theme: Light",
        icon: <Sun size={14} />,
        action: () => setTheme("light"),
      },
      {
        type: "command",
        id: "theme-hacker",
        title: "Theme: Hacker (Terminal)",
        icon: <Terminal size={14} />,
        action: () => setTheme("hacker"),
      },
      {
        type: "command",
        id: "go-dashboard",
        title: "Navigate: Dashboard",
        icon: <Monitor size={14} />,
        action: () => onNavigate({ type: "dashboard" }),
      },
    ];

    commands.forEach((cmd) => {
      if (cmd.title.toLowerCase().includes(cmdQuery)) {
        searchResults.push(cmd);
      }
    });
  } else if (query.length >= 1) {
    // Normal search
    vulnModules.forEach((vuln) => {
      if (
        vuln.title.toLowerCase().includes(searchLower) ||
        vuln.id.toLowerCase().includes(searchLower)
      ) {
        searchResults.push({
          type: "vulnerability",
          id: vuln.id,
          title: vuln.title,
        });
      }
    });

    kaliTools.forEach((tool) => {
      if (
        tool.name.toLowerCase().includes(searchLower) ||
        tool.description.toLowerCase().includes(searchLower)
      ) {
        searchResults.push({
          type: "tool",
          id: tool.name,
          title: tool.name,
          category: tool.category,
        });
      }
    });
  }

  const results = searchResults.slice(0, 8);

  const handleSelect = (result: SearchResult) => {
    if (result.action) {
      result.action();
    } else if (result.type === "vulnerability") {
      onNavigate({ type: "vuln-detail", id: result.id });
    } else if (result.type === "tool") {
      onNavigate({ type: "tool-detail", id: result.id });
    }
    setIsOpen(false);
    setQuery("");
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`w-full flex items-center rounded-lg text-sm transition-all ${
          isSidebarOpen
            ? "gap-2 px-3 py-2 bg-kali-surface-hover/50 hover:bg-kali-surface-hover text-kali-text-secondary"
            : "gap-3 px-3 py-3 min-h-11 text-kali-text-secondary hover:bg-kali-surface-hover/50 hover:text-kali-text-primary"
        }`}
      >
        <Search size={isSidebarOpen ? 16 : 18} className="shrink-0" />
        {isSidebarOpen && (
          <>
            <span className="hidden sm:inline">Search...</span>
            <kbd className="hidden md:inline px-1.5 py-0.5 text-xxs bg-kali-surface-hover rounded ml-auto border border-kali-border">
              ⌘K
            </kbd>
          </>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <div className="fixed inset-0 z-[101] flex items-start justify-center pt-[15vh] px-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="w-full max-w-xl bg-kali-surface border border-kali-border rounded-xl shadow-2xl overflow-hidden pointer-events-auto"
              >
                <div className="flex items-center gap-3 px-4 py-3 border-b border-kali-border">
                  <Search size={18} className="text-cyan-400 shrink-0" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search tools, vulnerabilities, or type '>' for commands..."
                    className="flex-1 bg-transparent text-base text-kali-text-primary placeholder-kali-text-muted focus:outline-none min-w-0"
                    autoFocus
                  />
                  <kbd className="px-1.5 py-0.5 text-xxs bg-kali-surface-hover text-kali-text-muted rounded border border-kali-border">
                    ESC
                  </kbd>
                </div>

                <div className="max-h-80 overflow-y-auto p-2">
                  {query === "" && (
                    <div className="px-3 py-4 text-center text-sm text-kali-text-muted">
                      <p>
                        Try searching for{" "}
                        <span className="text-cyan-400">nmap</span>,{" "}
                        <span className="text-cyan-400">sqli</span>, or type{" "}
                        <span className="text-cyan-400">&gt;</span> to switch
                        themes.
                      </p>
                    </div>
                  )}

                  {query !== "" && results.length === 0 && (
                    <div className="px-3 py-4 text-center text-sm text-kali-text-muted">
                      No results found for "{query}"
                    </div>
                  )}

                  {results.length > 0 && (
                    <div className="space-y-1">
                      {results.map((result) => (
                        <button
                          key={`${result.type}-${result.id}`}
                          onClick={() => handleSelect(result)}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-kali-surface-hover text-left transition-colors group"
                        >
                          {result.type === "command" ? (
                            <span className="w-6 h-6 rounded bg-kali-base flex items-center justify-center text-kali-text-secondary border border-kali-border group-hover:border-cyan-500/50 group-hover:text-cyan-400 transition-colors">
                              {result.icon}
                            </span>
                          ) : (
                            <Badge
                              variant={
                                result.type === "vulnerability"
                                  ? "danger"
                                  : "info"
                              }
                              className="shrink-0 w-24 justify-center"
                            >
                              {result.type === "vulnerability"
                                ? "Vuln"
                                : "Tool"}
                            </Badge>
                          )}
                          <span className="text-sm text-kali-text-primary truncate">
                            {result.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
