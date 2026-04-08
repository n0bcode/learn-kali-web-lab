import { useState, useMemo, useEffect } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { kaliTools as toolsData } from "../data/vulnerabilities";
import { Search, Terminal, LayoutGrid, List } from "lucide-react";
import type { PageType } from "../App";
import React from "react";
import { getToolsProgress, UserProgress } from "../utils/storage";
import { ToolCard, type Tool } from "../components/ToolCard";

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
    <div className="flex flex-col h-[calc(100vh-64px)] lg:h-screen bg-[#0a0e1a]">
      {/* Header & Search */}
      <div className="p-4 sm:p-6 lg:p-8 shrink-0">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shrink-0">
              <Terminal size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                All Tools Database
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Explore {tools.length} Kali Linux tools
              </p>
            </div>
          </div>

          <div className="flex bg-gray-800/50 rounded-lg p-1 border border-gray-700">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-md transition-colors ${viewMode === "grid" ? "bg-gray-700 text-cyan-400" : "text-gray-400 hover:text-white"}`}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-md transition-colors ${viewMode === "list" ? "bg-gray-700 text-cyan-400" : "text-gray-400 hover:text-white"}`}
            >
              <List size={18} />
            </button>
          </div>
        </div>

        <div className="relative max-w-2xl">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search tools by name, category, or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#0d1221] border border-gray-800 rounded-xl py-3 pl-12 pr-4 text-sm text-gray-200 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-gray-600"
          />
        </div>

        {/* Dynamic Count Indicator */}
        <div className="mt-4 text-sm text-gray-400 font-medium">
          Showing <span className="text-white">{filteredTools.length}</span> of{" "}
          <span className="text-white">{tools.length}</span> tools
        </div>

        {/* Category Filter Pills */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setActiveCategory("All")}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeCategory === "All"
                ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50"
                : "bg-gray-800/50 text-gray-400 border border-transparent hover:bg-gray-800 hover:text-gray-300"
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
                  : "bg-gray-800/50 text-gray-400 border border-transparent hover:bg-gray-800 hover:text-gray-300"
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
          <div className="text-center py-20 text-gray-500">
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
