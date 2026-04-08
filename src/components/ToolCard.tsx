import { Star, CheckCircle } from "lucide-react";
import type { UserProgress } from "../utils/storage";

export interface Tool {
  id: string;
  name: string;
  category: string;
  difficulty?: string;
  tags?: string[];
  description: string;
  kali_url?: string;
  commands?: string[];
  common_with?: string[];
  related_vulnerabilities?: string[];
  details_markdown?: string;
  usage?: string;
  flags?: { flag: string; desc: string }[];
  example?: string;
}

interface Props {
  tool: Tool;
  progress: UserProgress;
  viewMode: "grid" | "list";
  onClick: () => void;
  width?: string;
}

function getDifficultyColor(difficulty?: string) {
  if (!difficulty) return "bg-gray-800 text-gray-400 border-gray-700";
  const diffLower = difficulty.toLowerCase();
  if (diffLower.includes("beginner") || diffLower.includes("easy")) {
    return "bg-green-500/10 text-green-400 border-green-500/20";
  }
  if (diffLower.includes("intermediate") || diffLower.includes("medium")) {
    return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
  }
  if (
    diffLower.includes("advanced") ||
    diffLower.includes("expert") ||
    diffLower.includes("hard")
  ) {
    return "bg-red-500/10 text-red-400 border-red-500/20";
  }
  return "bg-gray-800 text-gray-400 border-gray-700";
}

export function ToolCard({ tool, progress, viewMode, onClick, width }: Props) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-[#0d1221] rounded-xl transition-all cursor-pointer group hover:bg-[#111827] flex
        ${
          progress.mastered.includes(tool.id)
            ? "border-2 border-green-500/30"
            : "border border-gray-800/50 hover:border-cyan-500/30"
        }
        ${
          viewMode === "grid"
            ? "flex-col p-5 w-full"
            : "flex-row items-center p-4 w-full justify-between"
        }
      `}
      style={width ? { width } : {}}
    >
      {viewMode === "grid" ? (
        <>
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg font-bold text-gray-100 group-hover:text-cyan-400 transition-colors flex items-center gap-2">
              {tool.name}
              {progress.favorites.includes(tool.id) && (
                <Star
                  size={16}
                  className="text-yellow-400"
                  fill="currentColor"
                />
              )}
              {progress.mastered.includes(tool.id) && (
                <CheckCircle
                  size={16}
                  className="text-green-400"
                  fill="currentColor"
                />
              )}
            </h3>
            <div className="flex flex-col items-end gap-1">
              <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded bg-gray-800 text-gray-400">
                {tool.category}
              </span>
              {tool.difficulty && (
                <span
                  className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded border ${getDifficultyColor(
                    tool.difficulty
                  )}`}
                >
                  {tool.difficulty}
                </span>
              )}
            </div>
          </div>
          <p className="text-sm text-gray-400 line-clamp-3 mb-4 flex-1">
            {tool.description || "No description available."}
          </p>
          <div className="flex items-center justify-between mt-auto">
            <div className="flex gap-2 flex-wrap">
              {tool.tags?.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-gray-800/50 text-gray-400 border border-gray-700/50"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <span className="text-xs text-cyan-500 font-medium group-hover:translate-x-1 transition-transform whitespace-nowrap ml-2">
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
                <Star
                  size={16}
                  className="text-yellow-400"
                  fill="currentColor"
                />
              )}
              {progress.mastered.includes(tool.id) && (
                <CheckCircle
                  size={16}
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
            {tool.difficulty && (
              <span
                className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded border hidden md:block ${getDifficultyColor(
                  tool.difficulty
                )}`}
              >
                {tool.difficulty}
              </span>
            )}
            <span className="text-xs px-2 py-1 rounded bg-gray-800 text-gray-400 hidden sm:block">
              {tool.category}
            </span>
            <span className="text-xs text-cyan-500 font-medium">View →</span>
          </div>
        </>
      )}
    </div>
  );
}
