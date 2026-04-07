import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import {
  ArrowLeft,
  ExternalLink,
  Bookmark,
  CheckCircle,
  Terminal,
  FileText,
  AlertCircle,
  PlayCircle,
} from "lucide-react";
import type { PageType } from "../App";
import { CodeBlock } from "../components/CodeBlock";
import { CommandBuilder } from "../components/CommandBuilder";
import {
  getToolsProgress,
  toggleFavorite,
  toggleMastered,
  saveNote,
} from "../utils/storage";
import { vulnModules } from "../data/vulnerabilities";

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
  toolId: string;
}

export function AllToolDetailPage({ navigate, toolId }: Props) {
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

  const {
    data: tools = [],
    isLoading,
    error,
  } = useQuery<Tool[]>({
    queryKey: ["kali-tools"],
    queryFn: async () => {
      const response = await fetch("/data/kali-tools-database.json");
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    },
  });

  const tool = tools.find((t) => t.id === toolId);

  if (isLoading) {
    return <div className="p-8 text-gray-400">Loading tool details...</div>;
  }

  if (error || !tool) {
    return (
      <div className="p-8 text-center flex flex-col items-center gap-4 mt-20">
        <AlertCircle size={48} className="text-red-500" />
        <h2 className="text-xl font-bold text-gray-200">Tool Not Found</h2>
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
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      {/* Main Content Area (75%) */}
      <div className="flex-1 p-6 lg:p-8 lg:max-w-[75%] pb-24">
        {/* Top Bar / Hero Header */}
        <button
          onClick={() => navigate({ type: "all-tools" })}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 mb-6 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Database
        </button>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
              {tool.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="bg-gray-800 text-gray-300 px-2 py-1 rounded border border-gray-700">
                {tool.category}
              </span>
              <span className="bg-cyan-500/10 text-cyan-400 px-2 py-1 rounded border border-cyan-500/20">
                {tool.difficulty || "Beginner"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleFavorite}
              className={`p-2 rounded-lg transition-colors border ${isFavorite ? "bg-red-500/20 text-red-400 border-red-500/30" : "bg-gray-800/50 text-gray-400 hover:text-red-400 hover:bg-red-500/10 border-gray-700"}`}
              title="Bookmark"
            >
              <Bookmark size={18} fill={isFavorite ? "currentColor" : "none"} />
            </button>
            <button
              onClick={handleToggleMastered}
              className={`p-2 rounded-lg transition-colors border ${isMastered ? "bg-green-500/20 text-green-400 border-green-500/30" : "bg-gray-800/50 text-gray-400 hover:text-green-400 hover:bg-green-500/10 border-gray-700"}`}
              title="Mark as Mastered"
            >
              <CheckCircle
                size={18}
                fill={isMastered ? "currentColor" : "none"}
              />
            </button>
            <a
              href={tool.kali_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800/50 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors border border-gray-700 text-sm"
            >
              <ExternalLink size={16} /> Kali.org
            </a>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="flex overflow-x-auto gap-1 mb-6 border-b border-gray-800 pb-[1px] scrollbar-hide">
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
                  : "border-transparent text-gray-500 hover:text-gray-300 hover:border-gray-600"
              }`}
            >
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-[#0d1221] border border-gray-800/50 rounded-xl p-6 min-h-[400px]">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  Description
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {tool.description}
                </p>
              </div>

              {tool.tags && tool.tags.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Tags & Use Cases
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {tool.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-sm bg-gray-800/50 text-gray-400 px-3 py-1.5 rounded-lg border border-gray-700"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "arsenal" && (
            <div className="space-y-6">
              {["nmap", "gobuster", "sqlmap"].includes(toolId) && (
                <CommandBuilder toolId={toolId} />
              )}
              <h3 className="text-lg font-semibold text-white mb-4">
                Common Payloads & Commands
              </h3>
              {tool.commands && tool.commands.length > 0 ? (
                <div className="space-y-4">
                  {tool.commands.map((cmd, idx) => (
                    <div key={idx} className="space-y-2">
                      <CodeBlock code={cmd} language="bash" />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">
                  No specific commands extracted for this tool.
                </p>
              )}
            </div>
          )}

          {activeTab === "docs" && (
            <div className="prose prose-invert prose-cyan max-w-none markdown-body">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw, rehypeSlug]}
                components={{
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
                  code({ node, inline, className, children, ...props }: any) {
                    const match = /language-(\w+)/.exec(className || "");
                    return !inline ? (
                      <CodeBlock
                        code={String(children).replace(/\n$/, "")}
                        language={match ? match[1] : "bash"}
                      />
                    ) : (
                      <code
                        className="bg-gray-800 text-cyan-300 px-1.5 py-0.5 rounded text-sm"
                        {...props}
                      >
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {tool.details_markdown ||
                  "*No detailed documentation available.*"}
              </ReactMarkdown>
            </div>
          )}

          {activeTab === "labs" && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                Practice Labs
              </h3>
              {(() => {
                // Find all labs from all vuln modules where this tool is listed in lab.tools
                const relatedLabs = vulnModules.flatMap((vuln) =>
                  vuln.labs
                    .filter((lab) =>
                      lab.tools?.some(
                        (t) =>
                          t.toLowerCase() === tool.name.toLowerCase() ||
                          t.toLowerCase() === tool.id.toLowerCase()
                      )
                    )
                    .map((lab) => ({ ...lab, vulnId: vuln.id }))
                );

                if (relatedLabs.length === 0) {
                  return (
                    <p className="text-gray-500 italic">
                      No specific labs currently recommend this tool.
                    </p>
                  );
                }

                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {relatedLabs.map((lab) => (
                      <div
                        key={lab.id}
                        className="bg-[#0a0e1a] border border-gray-800 rounded-lg p-5 flex flex-col h-full hover:border-cyan-500/30 transition-colors"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-gray-100">
                            {lab.title}
                          </h4>
                          <span
                            className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded ${
                              lab.difficulty === "Beginner"
                                ? "bg-green-500/10 text-green-400"
                                : lab.difficulty === "Intermediate"
                                  ? "bg-yellow-500/10 text-yellow-400"
                                  : "bg-red-500/10 text-red-400"
                            }`}
                          >
                            {lab.difficulty}
                          </span>
                        </div>
                        <p className="text-sm text-gray-400 mb-4 flex-1">
                          {lab.description}
                        </p>
                        <button
                          onClick={() =>
                            navigate({ type: "vulnerable-lab", labId: lab.id })
                          }
                          className="flex items-center justify-center gap-2 w-full bg-cyan-600 hover:bg-cyan-500 text-white py-2 rounded-lg transition-colors text-sm font-medium mt-auto"
                        >
                          <PlayCircle size={16} /> Start Lab
                        </button>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          )}
        </div>
        {/* Mobile-only Extra Content (Rendered below tabs on small screens) */}
        <div className="block lg:hidden mt-8 space-y-6">
          <div className="bg-[#0d1221] border border-gray-800/50 rounded-xl p-6">
            <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">
              Related Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {tool.common_with && tool.common_with.length > 0 ? (
                tool.common_with.map((rt) => (
                  <button
                    key={rt}
                    onClick={() =>
                      navigate({ type: "all-tool-detail", id: rt })
                    }
                    className="px-3 py-1.5 rounded bg-gray-800 hover:bg-gray-700 border border-gray-700 text-sm text-cyan-400 transition-colors"
                  >
                    {rt}
                  </button>
                ))
              ) : (
                <p className="text-xs text-gray-500 italic">
                  No related tools specified.
                </p>
              )}
            </div>
          </div>

          <div className="bg-[#0d1221] border border-gray-800/50 rounded-xl p-6">
            <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">
              Your Notes
            </h3>
            <textarea
              className="w-full bg-[#0a0e1a] border border-gray-800 rounded-lg p-3 text-sm text-gray-300 focus:outline-none focus:border-cyan-500/50 resize-none h-24 placeholder:text-gray-600"
              placeholder="Add personal notes here (saved locally)..."
              value={noteText}
              onChange={handleNoteChange}
            ></textarea>
          </div>
        </div>
      </div>

      {/* Sticky Sidebar (25%) */}
      <div className="hidden lg:block w-80 border-l border-gray-800/50 bg-[#0a0e1a] p-6 shrink-0 h-screen sticky top-0 overflow-y-auto">
        {/* Table of Contents (Only when Docs tab is active) */}
        {activeTab === "docs" && headings.length > 0 && (
          <div className="mb-8">
            <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">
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
                    className="text-gray-500 hover:text-cyan-400 transition-colors line-clamp-1 block"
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
          <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">
            Related Tools
          </h3>
          <div className="space-y-2">
            {tool.common_with && tool.common_with.length > 0 ? (
              tool.common_with.map((rt) => (
                <button
                  key={rt}
                  onClick={() => navigate({ type: "all-tool-detail", id: rt })}
                  className="block w-full text-left px-3 py-2 rounded bg-[#0d1221] hover:bg-gray-800 border border-gray-800 text-sm text-cyan-400 transition-colors"
                >
                  {rt}
                </button>
              ))
            ) : (
              <p className="text-xs text-gray-500 italic">
                No related tools specified.
              </p>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">
            Your Notes
          </h3>
          <textarea
            className="w-full bg-[#0d1221] border border-gray-800 rounded-lg p-3 text-sm text-gray-300 focus:outline-none focus:border-cyan-500/50 resize-none h-32 placeholder:text-gray-600"
            placeholder="Add personal notes here (saved locally)..."
            value={noteText}
            onChange={handleNoteChange}
          ></textarea>
        </div>
      </div>
    </div>
  );
}
