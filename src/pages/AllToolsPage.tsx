import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useVirtualizer } from "@tanstack/react-virtual";
import {
  Search,
  Terminal,
  AlertCircle,
  LayoutGrid,
  List,
  Bookmark,
  CheckCircle,
} from "lucide-react";
import type { PageType } from "../App";
import React from "react";
import { getToolsProgress, UserProgress } from "../utils/storage";

interface Tool {
  id: string;
  name: string;
  category: string;
  difficulty: string;
  tags: string[];
  description: string;
  kali_url: string;
  commands: string[];
  common_with: string[];
  related_vulnerabilities: string[];
  details_markdown: string;
}

interface Props {
  navigate: (page: PageType) => void;
}

export function AllToolsPage({ navigate }: Props) {
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [progress, setProgress] = useState<UserProgress>({
    favorites: [],
    mastered: [],
    notes: {},
  });

  useEffect(() => {
    setProgress(getToolsProgress());
  }, []);

  const {
    data: tools = [],
    isLoading,
    error,
  } = useQuery<Tool[]>({
    queryKey: ["kali-tools"],
    queryFn: async () => {
      const response = await fetch("/data/kali-tools-database.json");
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    },
  });

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const searchLower = search.toLowerCase();
      return (
        tool.name.toLowerCase().includes(searchLower) ||
        tool.description.toLowerCase().includes(searchLower) ||
        tool.category.toLowerCase().includes(searchLower)
      );
    });
  }, [tools, search]);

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

  if (isLoading) {
    return (
      <div className="p-8 space-y-4">
        <div className="h-10 w-48 bg-gray-800 rounded animate-pulse"></div>
        <div className="h-12 w-full max-w-md bg-gray-800 rounded animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-48 bg-gray-800 rounded-xl animate-pulse"
            ></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-400 flex flex-col items-center gap-4 mt-20">
        <AlertCircle size={48} />
        <div>
          <h2 className="text-xl font-bold mb-2">Error Loading Database</h2>
          <p>{(error as Error).message}</p>
        </div>
      </div>
    );
  }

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
      </div>

      {/* Virtualized List */}
      <div
        ref={parentRef}
        className="flex-1 overflow-auto px-4 sm:px-6 lg:px-8 pb-8"
      >
        {filteredTools.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            No tools found matching "{search}"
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
                    <div
                      key={tool.id}
                      onClick={() =>
                        navigate({ type: "all-tool-detail", id: tool.id })
                      }
                      className={`
                        bg-[#0d1221] border border-gray-800/50 rounded-xl hover:border-cyan-500/30 transition-all cursor-pointer group hover:bg-[#111827] flex
                        ${viewMode === "grid" ? "flex-col p-5 w-full" : "flex-row items-center p-4 w-full justify-between"}
                      `}
                      style={{
                        width:
                          viewMode === "grid"
                            ? `calc(${100 / columns}% - ${((columns - 1) * 1.5) / columns}rem)`
                            : "100%",
                      }}
                    >
                      {viewMode === "grid" ? (
                        <>
                          <div className="flex items-start justify-between mb-3">
                            <h3 className="text-lg font-bold text-gray-100 group-hover:text-cyan-400 transition-colors flex items-center gap-2">
                              {tool.name}
                              {progress.favorites.includes(tool.id) && (
                                <Bookmark
                                  size={14}
                                  className="text-red-400"
                                  fill="currentColor"
                                />
                              )}
                              {progress.mastered.includes(tool.id) && (
                                <CheckCircle
                                  size={14}
                                  className="text-green-400"
                                  fill="currentColor"
                                />
                              )}
                            </h3>
                            <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded bg-gray-800 text-gray-400">
                              {tool.category}
                            </span>
                          </div>
                          <p className="text-sm text-gray-400 line-clamp-3 mb-4 flex-1">
                            {tool.description || "No description available."}
                          </p>
                          <div className="flex items-center justify-between mt-auto">
                            <div className="flex gap-2">
                              {tool.tags?.slice(0, 2).map((tag) => (
                                <span
                                  key={tag}
                                  className="text-xs text-gray-500"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                            <span className="text-xs text-cyan-500 font-medium group-hover:translate-x-1 transition-transform">
                              View Details →
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center gap-4 flex-1 min-w-0">
                            <h3 className="text-md font-bold text-gray-100 group-hover:text-cyan-400 min-w-[150px] shrink-0 flex items-center gap-2">
                              {tool.name}
                              {progress.favorites.includes(tool.id) && (
                                <Bookmark
                                  size={14}
                                  className="text-red-400"
                                  fill="currentColor"
                                />
                              )}
                              {progress.mastered.includes(tool.id) && (
                                <CheckCircle
                                  size={14}
                                  className="text-green-400"
                                  fill="currentColor"
                                />
                              )}
                            </h3>
                            <p className="text-sm text-gray-400 line-clamp-2 md:line-clamp-1 flex-1 pr-4">
                              {tool.description || "No description available."}
                            </p>
                          </div>
                          <div className="flex items-center gap-4 shrink-0">
                            <span className="text-xs px-2 py-1 rounded bg-gray-800 text-gray-400 hidden sm:block">
                              {tool.category}
                            </span>
                            <span className="text-xs text-cyan-500 font-medium">
                              View →
                            </span>
                          </div>
                        </>
                      )}
                    </div>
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
