import { useState, useEffect } from "react";
import { kaliTools as toolsData } from "../data/vulnerabilities";
import {
  ArrowLeft,
  ExternalLink,
  Bookmark,
  CheckCircle,
  Terminal,
  FileText,
  AlertCircle,
} from "lucide-react";
import type { PageType } from "../App";
import {
  getToolsProgress,
  toggleFavorite,
  toggleMastered,
  saveNote,
} from "../utils/storage";
import type { Tool } from "../components/ToolCard";
import { ToolOverviewTab } from "../components/ToolOverviewTab";
import { ToolArsenalTab } from "../components/ToolArsenalTab";
import { ToolDocsTab } from "../components/ToolDocsTab";
import { ToolLabsTab } from "../components/ToolLabsTab";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";

interface Props {
  navigate: (page: PageType) => void;
  toolId: string;
}

export function ToolDetailPage({ navigate, toolId }: Props) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "arsenal" | "docs" | "labs"
  >("overview");

  const [progress, setProgress] = useState(() => getToolsProgress());
  const isFavorite = progress.favorites.includes(toolId);
  const isMastered = progress.mastered.includes(toolId);
  const noteText = progress.notes[toolId] || "";

  const [headings, setHeadings] = useState<
    { id: string; text: string; level: number }[]
  >([]);

  useEffect(() => {
    if (activeTab === "docs") {
      const timer = setTimeout(() => {
        const elements = document.querySelectorAll(
          ".markdown-body h1, .markdown-body h2, .markdown-body h3"
        );
        const h = Array.from(elements)
          .map((el) => ({
            id: el.id,
            text: el.textContent || "",
            level: parseInt(el.tagName.charAt(1)),
          }))
          .filter((h) => h.id);
        setHeadings(h);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [activeTab, toolId]);

  const handleToggleFavorite = () => {
    toggleFavorite(toolId);
    setProgress(getToolsProgress());
  };

  const handleToggleMastered = () => {
    toggleMastered(toolId);
    setProgress(getToolsProgress());
  };

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    saveNote(toolId, text);
    setProgress(getToolsProgress());
  };

  const tools = toolsData as Tool[];
  const tool = tools.find((t) => t.id === toolId);

  if (!tool) {
    return (
      <div className="p-8 text-center flex flex-col items-center gap-4 mt-20">
        <AlertCircle size={48} className="text-red-500" />
        <h2 className="text-xl font-bold text-kali-text-primary">Tool Not Found</h2>
        <button
          onClick={() => navigate({ type: "all-tools" })}
          className="text-cyan-500 hover:underline"
        >
          Back to Database
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)] bg-kali-base">
      {/* Main Content Area (75%) */}
      <div className="flex-1 p-6 lg:p-8 lg:max-w-[75%] pb-24">
        {/* Top Bar / Hero Header */}
        <button
          onClick={() => navigate({ type: "all-tools" })}
          className="flex items-center gap-2 text-sm text-kali-text-secondary hover:text-cyan-400 mb-6 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Database
        </button>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-kali-text-primary mb-2 flex items-center gap-3">
              {tool.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Badge
                variant="outline"
                className="bg-kali-surface border-kali-border"
              >
                {tool.category}
              </Badge>
              {tool.difficulty && (
                <Badge
                  variant={
                    tool.difficulty.toLowerCase().includes("beginner") ||
                    tool.difficulty.toLowerCase().includes("easy")
                      ? "success"
                      : tool.difficulty
                            .toLowerCase()
                            .includes("intermediate") ||
                          tool.difficulty.toLowerCase().includes("medium")
                        ? "warning"
                        : tool.difficulty.toLowerCase().includes("advanced") ||
                            tool.difficulty.toLowerCase().includes("hard") ||
                            tool.difficulty.toLowerCase().includes("expert")
                          ? "danger"
                          : "info"
                  }
                >
                  {tool.difficulty}
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={isFavorite ? "danger" : "secondary"}
              size="icon"
              onClick={handleToggleFavorite}
              title="Bookmark"
              className={
                isFavorite
                  ? "bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30"
                  : ""
              }
            >
              <Bookmark size={18} fill={isFavorite ? "currentColor" : "none"} />
            </Button>
            <Button
              variant={isMastered ? "success" : "secondary"}
              size="icon"
              onClick={handleToggleMastered}
              title="Mark as Mastered"
              className={
                isMastered
                  ? "bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/30"
                  : ""
              }
            >
              <CheckCircle
                size={18}
                fill={isMastered ? "currentColor" : "none"}
              />
            </Button>
            <Button
              variant="secondary"
              className="gap-2 text-kali-text-secondary hover:text-cyan-400 hover:bg-cyan-500/10"
              onClick={() =>
                window.open(tool.kali_url, "_blank", "noopener,noreferrer")
              }
            >
              <ExternalLink size={16} /> Kali.org
            </Button>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="flex overflow-x-auto gap-1 mb-6 border-b border-kali-border pb-[1px] scrollbar-hide">
          {[
            { id: "overview", label: "Overview", icon: FileText },
            { id: "arsenal", label: "Command Arsenal", icon: Terminal },
            { id: "docs", label: "Official Docs", icon: FileText },
            { id: "labs", label: "Practice Labs", icon: CheckCircle },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() =>
                setActiveTab(tab.id as "overview" | "arsenal" | "docs" | "labs")
              }
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                activeTab === tab.id
                  ? "border-cyan-500 text-cyan-400"
                  : "border-transparent text-kali-text-muted hover:text-kali-text-secondary hover:border-kali-border"
              }`}
            >
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-kali-surface border border-kali-border/50 rounded-xl p-6 min-h-[400px]">
          {activeTab === "overview" && <ToolOverviewTab tool={tool} />}
          {activeTab === "arsenal" && (
            <ToolArsenalTab tool={tool} toolId={toolId} />
          )}
          {activeTab === "docs" && <ToolDocsTab tool={tool} />}
          {activeTab === "labs" && (
            <ToolLabsTab tool={tool} navigate={navigate} />
          )}
        </div>

        {/* Mobile-only Extra Content (Rendered below tabs on small screens) */}
        <div className="block lg:hidden mt-8 space-y-6">
          <div className="bg-kali-surface border border-kali-border/50 rounded-xl p-6">
            <h3 className="text-sm font-bold text-kali-text-secondary uppercase tracking-wider mb-4">
              Related Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {tool.common_with && tool.common_with.length > 0 ? (
                tool.common_with.map((rt) => (
                  <button
                    key={rt}
                    onClick={() => navigate({ type: "tool-detail", id: rt })}
                    className="px-3 py-1.5 rounded bg-kali-surface hover:bg-kali-surface-hover border border-kali-border text-sm text-cyan-400 transition-colors"
                  >
                    {rt}
                  </button>
                ))
              ) : (
                <p className="text-xs text-kali-text-muted italic">
                  No related tools specified.
                </p>
              )}
            </div>
          </div>

          <div className="bg-kali-surface border border-kali-border/50 rounded-xl p-6">
            <h3 className="text-sm font-bold text-kali-text-secondary uppercase tracking-wider mb-4">
              Your Notes
            </h3>
            <textarea
              className="w-full bg-kali-base border border-kali-border rounded-lg p-3 text-sm text-kali-text-secondary focus:outline-none focus:border-cyan-500/50 resize-none h-24 placeholder:text-kali-text-muted"
              placeholder="Add personal notes here (saved locally)..."
              value={noteText}
              onChange={handleNoteChange}
            ></textarea>
          </div>
        </div>
      </div>

      {/* Sticky Sidebar (25%) */}
      <div className="hidden lg:block w-80 border-l border-kali-border/50 bg-kali-base p-6 shrink-0 h-screen sticky top-0 overflow-y-auto">
        {/* Table of Contents (Only when Docs tab is active) */}
        {activeTab === "docs" && headings.length > 0 && (
          <div className="mb-8">
            <h3 className="text-sm font-bold text-kali-text-secondary uppercase tracking-wider mb-4">
              On This Page
            </h3>
            <ul className="space-y-2 text-sm">
              {headings.map((h, i) => (
                <li
                  key={i}
                  style={{ paddingLeft: `${(h.level - 1) * 0.75}rem` }}
                >
                  <a
                    href={`#${h.id}`}
                    className="text-kali-text-muted hover:text-cyan-400 transition-colors line-clamp-1 block"
                    title={h.text}
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-8">
          <h3 className="text-sm font-bold text-kali-text-secondary uppercase tracking-wider mb-4">
            Related Tools
          </h3>
          <div className="space-y-2">
            {tool.common_with && tool.common_with.length > 0 ? (
              tool.common_with.map((rt) => (
                <button
                  key={rt}
                  onClick={() => navigate({ type: "tool-detail", id: rt })}
                  className="block w-full text-left px-3 py-2 rounded bg-kali-surface hover:bg-kali-surface-hover border border-kali-border text-sm text-cyan-400 transition-colors"
                >
                  {rt}
                </button>
              ))
            ) : (
              <p className="text-xs text-kali-text-muted italic">
                No related tools specified.
              </p>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-kali-text-secondary uppercase tracking-wider mb-4">
            Your Notes
          </h3>
          <textarea
            className="w-full bg-kali-surface border border-kali-border rounded-lg p-3 text-sm text-kali-text-secondary focus:outline-none focus:border-cyan-500/50 resize-none h-32 placeholder:text-kali-text-muted"
            placeholder="Add personal notes here (saved locally)..."
            value={noteText}
            onChange={handleNoteChange}
          ></textarea>
        </div>
      </div>
    </div>
  );
}
