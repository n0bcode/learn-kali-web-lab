import { PlayCircle } from "lucide-react";
import type { Tool } from "./ToolCard";
import { vulnModules } from "../data/vulnerabilities";
import type { PageType } from "../App";

interface Props {
  tool: Tool;
  navigate: (page: PageType) => void;
}

export function ToolLabsTab({ tool, navigate }: Props) {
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

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-kali-text-primary mb-4">Practice Labs</h3>
      {relatedLabs.length === 0 ? (
        <p className="text-kali-text-muted italic">
          No specific labs currently recommend this tool.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {relatedLabs.map((lab) => (
            <div
              key={lab.id}
              className="bg-kali-base border border-kali-border rounded-lg p-5 flex flex-col h-full hover:border-cyan-500/30 transition-colors"
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-kali-text-primary">{lab.title}</h4>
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
              <p className="text-sm text-kali-text-secondary mb-4 flex-1">
                {lab.description}
              </p>
              <button
                onClick={() =>
                  navigate({ type: "vulnerable-lab", labId: lab.id })
                }
                className="flex items-center justify-center gap-2 w-full bg-cyan-600 hover:bg-cyan-500 text-kali-text-primary py-2 rounded-lg transition-colors text-sm font-medium mt-auto"
              >
                <PlayCircle size={16} /> Start Lab
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
