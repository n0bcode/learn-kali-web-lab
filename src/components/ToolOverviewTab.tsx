import type { Tool } from "./ToolCard";

interface Props {
  tool: Tool;
}

export function ToolOverviewTab({ tool }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-kali-text-primary mb-3">Description</h3>
        <p className="text-kali-text-secondary leading-relaxed">{tool.description}</p>
      </div>

      {tool.tags && tool.tags.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-kali-text-primary mb-3">
            Tags & Use Cases
          </h3>
          <div className="flex flex-wrap gap-2">
            {tool.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm bg-kali-surface-hover/50 text-kali-text-secondary px-3 py-1.5 rounded-lg border border-kali-border"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
