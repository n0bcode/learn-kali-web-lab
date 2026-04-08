import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface Props {
  title: string;
  content: string;
  itemId: string;
}

export function CheatSheetCommandCard({ title, content }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-kali-surface-hover border border-kali-border/50 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 bg-kali-surface-hover/30 border-b border-kali-border/50">
        <h3 className="text-sm font-semibold text-kali-text-primary">{title}</h3>
        <button
          onClick={handleCopy}
          className="p-1.5 rounded-lg hover:bg-kali-surface-hover/50 transition-colors"
          title="Copy"
        >
          {copied ? (
            <Check size={14} className="text-green-400" />
          ) : (
            <Copy size={14} className="text-kali-text-muted" />
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-xs text-kali-text-secondary font-mono leading-relaxed max-h-64 overflow-y-auto">
        {content}
      </pre>
    </div>
  );
}
