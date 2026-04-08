import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { vulnModules, kaliTools } from "../data/vulnerabilities";
import type { PageType } from "../App";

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
      onNavigate({ type: "tool-detail", name: result.id });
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
            ? "gap-2 px-3 py-2 bg-gray-800/50 hover:bg-gray-800 text-gray-400"
            : "gap-3 px-3 py-3 min-h-11 text-gray-400 hover:bg-gray-800/50 hover:text-gray-200"
        }`}
      >
        <Search size={isSidebarOpen ? 16 : 18} className="shrink-0" />
        {isSidebarOpen && (
          <>
            <span className="hidden sm:inline">Search...</span>
            <kbd className="hidden md:inline px-1.5 py-0.5 text-[10px] bg-gray-700 rounded ml-auto">
              ⌘K
            </kbd>
          </>
        )}
      </button>
    );
  }

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800/80 border border-cyan-500/30">
        <Search size={16} className="text-cyan-400 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search vulnerabilities, tools..."
          className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none min-w-0"
          autoFocus
        />
        <button onClick={() => setIsOpen(false)} className="shrink-0">
          <X size={16} className="text-gray-500 hover:text-white" />
        </button>
      </div>

      {results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[#111827] border border-gray-800 rounded-lg shadow-xl z-50 max-h-80 overflow-y-auto">
          {results.map((result) => (
            <button
              key={`${result.type}-${result.id}`}
              onClick={() => handleSelect(result)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800/50 text-left transition-colors"
            >
              <span
                className={`text-xs px-2 py-0.5 rounded shrink-0 ${
                  result.type === "vulnerability"
                    ? "bg-red-500/20 text-red-400"
                    : "bg-cyan-500/20 text-cyan-400"
                }`}
              >
                {result.type}
              </span>
              <span className="text-sm text-gray-200 truncate">
                {result.title}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
