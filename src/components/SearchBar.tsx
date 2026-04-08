import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { vulnModules, kaliTools } from "../data/vulnerabilities";
import type { PageType } from "../App";
import { Badge } from "./ui/badge";

interface SearchBarProps {
  onNavigate: (page: PageType) => void;
  isSidebarOpen?: boolean;
  onOpenSidebar?: () => void;
}

interface SearchResult {
  type: "vulnerability" | "tool";
  id: string;
  title: string;
  category?: string;
}

export function SearchBar({
  onNavigate,
  isSidebarOpen = true,
  onOpenSidebar,
}: SearchBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSidebarOpen) {
      setIsOpen(false);
      setQuery("");
    }
  }, [isSidebarOpen]);

  const searchResults: SearchResult[] = [];
  if (query.length >= 2) {
    const searchLower = query.toLowerCase();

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
    if (result.type === "vulnerability") {
      onNavigate({ type: "vuln-detail", id: result.id });
    } else if (result.type === "tool") {
      onNavigate({ type: "tool-detail", id: result.id });
    }
    setIsOpen(false);
    setQuery("");
  };

  const handleOpenSearch = () => {
    if (!isSidebarOpen && onOpenSidebar) {
      onOpenSidebar();
    }
    setIsOpen(true);
  };

  const showInput = isOpen && isSidebarOpen;

  if (!showInput) {
    return (
      <button
        onClick={handleOpenSearch}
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
            <kbd className="hidden md:inline px-1.5 py-0.5 text-xxs bg-kali-surface-hover rounded ml-auto">
              ⌘K
            </kbd>
          </>
        )}
      </button>
    );
  }

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-kali-surface-hover/80 border border-cyan-500/30">
        <Search size={16} className="text-cyan-400 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search vulnerabilities, tools..."
          className="flex-1 bg-transparent text-sm text-kali-text-primary placeholder-gray-500 focus:outline-none min-w-0"
          autoFocus
        />
        <button onClick={() => setIsOpen(false)} className="shrink-0">
          <X size={16} className="text-kali-text-muted hover:text-kali-text-primary" />
        </button>
      </div>

      {results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-kali-surface-hover border border-kali-border rounded-lg shadow-xl z-50 max-h-80 overflow-y-auto">
          {results.map((result) => (
            <button
              key={`${result.type}-${result.id}`}
              onClick={() => handleSelect(result)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-kali-surface-hover/50 text-left transition-colors"
            >
              <Badge
                variant={result.type === "vulnerability" ? "danger" : "info"}
                className="shrink-0"
              >
                {result.type}
              </Badge>
              <span className="text-sm text-kali-text-primary truncate">
                {result.title}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
