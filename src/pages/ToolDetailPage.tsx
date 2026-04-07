import { ArrowLeft, Terminal, Flag, BookOpen, CheckCircle } from "lucide-react";
import { useState } from "react";
import type { PageType } from "../App";
import { kaliTools } from "../data/vulnerabilities";
import { CodeBlock } from "../components/CodeBlock";
import { getProgress, markToolCompleted } from "../utils/progress";

interface Props {
  toolName: string;
  navigate: (page: PageType) => void;
}

export function ToolDetailPage({ toolName, navigate }: Props) {
  const [progress, setProgress] = useState(() => getProgress());
  const isCompleted = progress.completedTools.includes(toolName);
  const tool = kaliTools.find((t) => t.name === toolName);

  const handleComplete = () => {
    markToolCompleted(toolName);
    setProgress(getProgress());
  };

  if (!tool) return <div className="p-8 text-red-400">Tool not found</div>;

  return (
    <div className="p-6 lg:p-8 max-w-4xl">
      <button
        onClick={() => navigate({ type: "tools" })}
        className="flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 mb-6 transition-colors"
      >
        <ArrowLeft size={16} /> Quay lại Tools
      </button>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
            <Terminal size={22} className="text-white" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold font-mono text-white">
                {tool.name}
              </h1>
              {isCompleted ? (
                <span className="flex items-center gap-1 text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded-full border border-green-500/20">
                  <CheckCircle size={14} /> Điểm danh hoàn thành
                </span>
              ) : (
                <button
                  onClick={handleComplete}
                  className="flex items-center gap-1 text-xs text-gray-400 hover:text-green-400 bg-gray-800/50 hover:bg-green-500/10 px-2 py-1 rounded-full border border-gray-700 hover:border-green-500/30 transition-all"
                >
                  <CheckCircle size={14} /> Đánh dấu hoàn thành
                </button>
              )}
            </div>
            <span className="inline-block text-xs px-2 py-0.5 rounded bg-gray-800 text-gray-400 border border-gray-700/50 mt-2">
              {tool.category}
            </span>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">{tool.description}</p>
      </div>

      {/* Usage */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
          <Terminal size={18} className="text-cyan-400" /> Cú pháp sử dụng
        </h2>
        <div className="bg-[#111827] border border-cyan-500/20 rounded-xl p-4">
          <code className="text-sm text-cyan-300 font-mono">{tool.usage}</code>
        </div>
      </section>

      {/* Flags/Options */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
          <Flag size={18} className="text-yellow-400" /> Options & Flags
        </h2>
        <div className="bg-[#111827] border border-gray-800/50 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800/50">
                <th className="text-left px-4 py-3 text-xs text-gray-500 uppercase tracking-wider font-semibold">
                  Flag/Option
                </th>
                <th className="text-left px-4 py-3 text-xs text-gray-500 uppercase tracking-wider font-semibold">
                  Mô tả
                </th>
              </tr>
            </thead>
            <tbody>
              {tool.flags.map((f, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-800/30 hover:bg-gray-800/30"
                >
                  <td className="px-4 py-2.5">
                    <code className="text-xs text-cyan-400 font-mono bg-cyan-500/10 px-2 py-0.5 rounded">
                      {f.flag}
                    </code>
                  </td>
                  <td className="px-4 py-2.5 text-gray-300 text-xs">
                    {f.desc}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Examples */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
          <BookOpen size={18} className="text-green-400" /> Ví dụ thực tế
        </h2>
        <CodeBlock
          code={tool.example}
          variant="neutral"
          title={`${tool.name} Examples`}
        />
      </section>
    </div>
  );
}
