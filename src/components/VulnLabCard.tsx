import { useState } from "react";
import {
  FlaskConical,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Eye,
} from "lucide-react";
import { CodeBlock } from "./CodeBlock";
import { DifficultyBadge } from "./SeverityBadge";
import type { LabChallenge } from "../data/vulnerabilities";

interface Props {
  lab: LabChallenge;
  isCompleted: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  onComplete: (labId: string, e: React.MouseEvent) => void;
}

export function VulnLabCard({
  lab,
  isCompleted,
  isExpanded,
  onToggle,
  onComplete,
}: Props) {
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div className="bg-kali-surface-hover border border-kali-border/50 rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-kali-surface-hover/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <FlaskConical size={16} className="text-purple-400 shrink-0" />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-kali-text-primary">{lab.title}</h3>
              {isCompleted && (
                <span className="text-[10px] text-green-400 border border-green-500/30 bg-green-500/10 px-1.5 py-0.5 rounded flex items-center gap-1">
                  <CheckCircle size={10} /> Done
                </span>
              )}
            </div>
            <p className="text-xs text-kali-text-secondary mt-0.5">{lab.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <DifficultyBadge difficulty={lab.difficulty} />
          {isExpanded ? (
            <ChevronUp size={16} className="text-kali-text-secondary" />
          ) : (
            <ChevronDown size={16} className="text-kali-text-secondary" />
          )}
        </div>
      </button>

      {isExpanded && (
        <div className="px-5 pb-5 border-t border-kali-border/50 pt-4 space-y-4">
          <div>
            <h4 className="text-xs font-semibold text-kali-text-secondary uppercase tracking-wider mb-2">
              Objective
            </h4>
            <p className="text-sm text-kali-text-secondary">{lab.objective}</p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-kali-text-secondary uppercase tracking-wider mb-2">
              Steps
            </h4>
            <ol className="space-y-1.5">
              {lab.steps.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-kali-text-secondary"
                >
                  <span className="text-cyan-400 font-mono text-xs mt-0.5 shrink-0">
                    {i + 1}.
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-kali-text-secondary uppercase tracking-wider mb-2">
              Tools cần dùng
            </h4>
            <div className="flex flex-wrap gap-2">
              {lab.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-xs px-2 py-1 bg-kali-surface-hover/50 text-kali-text-secondary rounded-md border border-kali-border/50"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div>
            <button
              onClick={() => setShowHints(!showHints)}
              className="flex items-center gap-2 text-xs text-yellow-400 hover:text-yellow-300 transition-colors"
            >
              <Lightbulb size={14} />
              {showHints ? "Ẩn gợi ý" : "Hiện gợi ý"}
            </button>
            {showHints && (
              <ul className="mt-2 space-y-1.5">
                {lab.hints.map((hint, i) => (
                  <li
                    key={i}
                    className="text-sm text-yellow-300/80 bg-yellow-500/5 px-3 py-2 rounded-lg border border-yellow-500/10"
                  >
                    Hint {i + 1}: {hint}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <button
              onClick={() => setShowSolution(!showSolution)}
              className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 transition-colors"
            >
              <Eye size={14} />
              {showSolution ? "Ẩn Solution" : "Xem Solution (Spoiler!)"}
            </button>
            {showSolution && (
              <div className="mt-2">
                <CodeBlock
                  code={lab.solution}
                  variant="exploit"
                  title="Solution"
                />
              </div>
            )}
          </div>

          {!isCompleted && (
            <div className="pt-4 mt-2 border-t border-kali-border/50">
              <button
                onClick={(e) => onComplete(lab.id, e)}
                className="w-full flex justify-center items-center gap-2 text-sm text-kali-text-secondary hover:text-green-400 bg-kali-surface-hover/50 hover:bg-green-500/10 py-2 rounded-lg border border-kali-border hover:border-green-500/30 transition-all"
              >
                <CheckCircle size={16} /> Đánh dấu đã hoàn thành Lab này
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
