import { Star, CheckCircle } from "lucide-react";
import type { UserProgress } from "../utils/storage";
import { Badge } from "./ui/badge";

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

function getDifficultyVariant(
  difficulty?: string
): "success" | "warning" | "danger" | "default" {
  if (!difficulty) return "default";
  const diffLower = difficulty.toLowerCase();
  if (diffLower.includes("beginner") || diffLower.includes("easy")) {
    return "success";
  }
  if (diffLower.includes("intermediate") || diffLower.includes("medium")) {
    return "warning";
  }
  if (
    diffLower.includes("advanced") ||
    diffLower.includes("expert") ||
    diffLower.includes("hard")
  ) {
    return "danger";
  }
  return "default";
}

export function ToolCard({ tool, progress, viewMode, onClick, width }: Props) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-kali-surface rounded-xl cursor-pointer group hover:bg-kali-surface-hover flex hover:-translate-y-1 active:scale-[0.98] transition-all duration-300
        ${
          progress.mastered.includes(tool.id)
            ? "border-2 border-green-500/30"
            : "border border-kali-border hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5"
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
            <h3 className="text-lg font-bold text-kali-text-primary group-hover:text-cyan-400 transition-colors flex items-center gap-2">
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
              <Badge
                variant="default"
                className="bg-kali-surface border-kali-border"
              >
                {tool.category}
              </Badge>
              {tool.difficulty && (
                <Badge variant={getDifficultyVariant(tool.difficulty)}>
                  {tool.difficulty}
                </Badge>
              )}
            </div>
          </div>
          <p className="text-sm text-kali-text-secondary line-clamp-3 mb-4 flex-1">
            {tool.description || "No description available."}
          </p>
          <div className="flex items-center justify-between mt-auto">
            <div className="flex gap-2 flex-wrap">
              {tool.tags?.slice(0, 3).map((tag) => (
                <Badge
                  variant="outline"
                  key={tag}
                  className="border-kali-border"
                >
                  #{tag}
                </Badge>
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
            <h3 className="text-md font-bold text-kali-text-primary group-hover:text-cyan-400 min-w-[150px] shrink-0 flex items-center gap-2">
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
            <p className="text-sm text-kali-text-secondary line-clamp-2 md:line-clamp-1 flex-1 pr-4">
              {tool.description || "No description available."}
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            {tool.difficulty && (
              <Badge
                className="hidden md:flex"
                variant={getDifficultyVariant(tool.difficulty)}
              >
                {tool.difficulty}
              </Badge>
            )}
            <Badge
              className="hidden sm:flex bg-kali-surface border-kali-border"
              variant="default"
            >
              {tool.category}
            </Badge>
            <span className="text-xs text-cyan-500 font-medium">View →</span>
          </div>
        </>
      )}
    </div>
  );
}
