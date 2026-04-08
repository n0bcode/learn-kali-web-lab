import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  variant?: "vulnerable" | "secure" | "neutral" | "exploit";
}

export function CodeBlock({
  code,
  title,
  variant = "neutral",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const borderColor = {
    vulnerable: "border-red-500/30",
    secure: "border-green-500/30",
    neutral: "border-kali-border/50",
    exploit: "border-yellow-500/30",
  }[variant];

  const headerBg = {
    vulnerable: "bg-red-500/10 text-red-400",
    secure: "bg-green-500/10 text-green-400",
    neutral: "bg-kali-surface-hover/50 text-kali-text-secondary",
    exploit: "bg-yellow-500/10 text-yellow-400",
  }[variant];

  const headerLabel = {
    vulnerable: "VULNERABLE",
    secure: "SECURE",
    neutral: "",
    exploit: "EXPLOIT",
  }[variant];

  return (
    <div className={`rounded-lg border ${borderColor} overflow-hidden`}>
      {(title || headerLabel) && (
        <div
          className={`flex items-center justify-between px-4 py-2 ${headerBg}`}
        >
          <div className="flex items-center gap-2 text-xs font-mono font-semibold">
            {headerLabel && <span>{headerLabel}</span>}
            {title && <span className="text-kali-text-muted">— {title}</span>}
          </div>
          <button
            onClick={handleCopy}
            className="p-1 rounded hover:bg-white/10 transition-colors"
            title="Copy code"
          >
            {copied ? (
              <Check size={14} className="text-green-400" />
            ) : (
              <Copy size={14} />
            )}
          </button>
        </div>
      )}
      <pre className="p-4 overflow-x-auto bg-kali-base text-sm leading-relaxed">
        <code className="text-kali-text-secondary font-mono text-xs whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  );
}
