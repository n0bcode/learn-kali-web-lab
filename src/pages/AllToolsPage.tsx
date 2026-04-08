import { useState, useMemo, useEffect } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { kaliTools as toolsData } from "../data/vulnerabilities";
import { Search, Terminal, LayoutGrid, List } from "lucide-react";
import type { PageType } from "../App";
import React from "react";
import { getToolsProgress, UserProgress } from "../utils/storage";
import { ToolCard, type Tool } from "../components/ToolCard";
import { Input } from "../components/ui/input";

interface Props {
  navigate: (page: PageType) => void;
}

export function AllToolsPage({ navigate }: Props) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [progress, setProgress] = useState<UserProgress>({
    favorites: [],
    mastered: [],
    notes: {},
  });

  useEffect(() => {
    setProgress(getToolsProgress());
  }, []);

  const tools = toolsData as Tool[];

  const categories = useMemo(() => {
    const counts: Record<string, number> = {};
    tools.forEach((tool) => {
      counts[tool.category] = (counts[tool.category] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [tools]);

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const searchLower = search.toLowerCase();
      const matchesSearch =
        tool.name.toLowerCase().includes(searchLower) ||
        tool.description.toLowerCase().includes(searchLower) ||
        tool.category.toLowerCase().includes(searchLower);

      const matchesCategory =
        activeCategory === "All" || tool.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [tools, search, activeCategory]);

  const parentRef = React.useRef<HTMLDivElement>(null);

  // eslint-disable-next-line react-hooks/incompatible-library
  const rowVirtualizer = useVirtualizer({
    count: Math.ceil(
      filteredTools.length /
        (viewMode === "grid"
          ? window.innerWidth > 1024
            ? 3
            : window.innerWidth > 640
              ? 2
              : 1
          : 1)
    ),
    getScrollElement: () => parentRef.current,
    estimateSize: () => (viewMode === "grid" ? 220 : 80),
    overscan: 5,
  });

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] lg:h-screen bg-kali-base">
      {/* Header & Search */}
      <div className="p-4 sm:p-6 lg:p-8 shrink-0">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shrink-0">
              <Terminal size={20} className="text-kali-text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-kali-text-primary tracking-tight">
                All Tools Database
              </h1>
              <p className="text-sm text-kali-text-secondary mt-1">
                Explore {tools.length} Kali Linux tools
              </p>
            </div>
          </div>

          <div className="flex bg-kali-surface-hover/50 rounded-lg p-1 border border-kali-border">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-md transition-colors ${viewMode === "grid" ? "bg-kali-surface text-cyan-400" : "text-kali-text-secondary hover:text-kali-text-primary"}`}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-md transition-colors ${viewMode === "list" ? "bg-kali-surface text-cyan-400" : "text-kali-text-secondary hover:text-kali-text-primary"}`}
            >
              <List size={18} />
            </button>
          </div>
        </div>

        <div className="relative max-w-2xl">
          <Input
            icon={<Search size={20} />}
            type="text"
            placeholder="Search tools by name, category, or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Dynamic Count Indicator */}
        <div className="mt-4 text-sm text-kali-text-secondary font-medium">
          Showing <span className="text-kali-text-primary">{filteredTools.length}</span> of{" "}
          <span className="text-kali-text-primary">{tools.length}</span> tools
        </div>

        {/* Category Filter Pills */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setActiveCategory("All")}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeCategory === "All"
                ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50"
                : "bg-kali-surface border border-kali-border text-kali-text-secondary hover:bg-kali-surface-hover hover:text-kali-text-secondary"
            }`}
          >
            All ({tools.length})
          </button>
          {categories.map(([category, count]) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50"
                  : "bg-kali-surface border border-kali-border text-kali-text-secondary hover:bg-kali-surface-hover hover:text-kali-text-secondary"
              }`}
            >
              {category} ({count})
            </button>
          ))}
        </div>
      </div>

      {/* Virtualized List */}
      <div
        ref={parentRef}
        className="flex-1 overflow-auto px-4 sm:px-6 lg:px-8 pb-8"
      >
        {filteredTools.length === 0 ? (
          <div className="text-center py-20 text-kali-text-muted">
            No tools found matching "{search}"
            {activeCategory !== "All" && ` in category "${activeCategory}"`}
          </div>
        ) : (
          <div
            style={{
              height: `${rowVirtualizer.getTotalSize()}px`,
              width: "100%",
              position: "relative",
            }}
          >
            {rowVirtualizer.getVirtualItems().map((virtualRow) => {
              const columns =
                viewMode === "grid"
                  ? window.innerWidth > 1024
                    ? 3
                    : window.innerWidth > 640
                      ? 2
                      : 1
                  : 1;
              const startIndex = virtualRow.index * columns;
              const rowTools = filteredTools.slice(
                startIndex,
                startIndex + columns
              );

              return (
                <div
                  key={virtualRow.index}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: `${virtualRow.size}px`,
                    transform: `translateY(${virtualRow.start}px)`,
                    display: "flex",
                    gap: "1.5rem",
                    paddingBottom: "1.5rem",
                  }}
                >
                  {rowTools.map((tool) => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      progress={progress}
                      viewMode={viewMode}
                      onClick={() =>
                        navigate({ type: "tool-detail", id: tool.id })
                      }
                      width={
                        viewMode === "grid"
                          ? `calc(${100 / columns}% - ${((columns - 1) * 1.5) / columns}rem)`
                          : "100%"
                      }
                    />
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
