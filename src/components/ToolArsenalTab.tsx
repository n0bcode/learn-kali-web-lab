import { CommandBuilder } from "./CommandBuilder";
import { CodeBlock } from "./CodeBlock";
import type { Tool } from "./ToolCard";

interface Props {
  tool: Tool;
  toolId: string;
}

export function ToolArsenalTab({ tool, toolId }: Props) {
  return (
    <div className="space-y-6">
      {["nmap", "gobuster", "sqlmap"].includes(toolId) && (
        <CommandBuilder toolId={toolId} />
      )}
      <h3 className="text-lg font-semibold text-kali-text-primary mb-4">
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
        <p className="text-kali-text-muted italic">
          No specific commands extracted for this tool.
        </p>
      )}
    </div>
  );
}
