import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { CodeBlock } from "./CodeBlock";
import type { VulnExample } from "../data/vulnerabilities";

interface Props {
  example: VulnExample;
}

export function VulnCodeExampleCard({ example }: Props) {
  const [showSecure, setShowSecure] = useState(false);

  return (
    <div className="mb-6 bg-kali-surface-hover border border-kali-border/50 rounded-xl p-6">
      <h3 className="text-base font-bold text-kali-text-primary mb-4">{example.title}</h3>

      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => setShowSecure(false)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            !showSecure
              ? "bg-red-500/15 text-red-400 border border-red-500/30"
              : "bg-kali-surface-hover/50 text-kali-text-secondary border border-kali-border"
          }`}
        >
          <EyeOff size={12} /> Vulnerable Code
        </button>
        <button
          onClick={() => setShowSecure(true)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            showSecure
              ? "bg-green-500/15 text-green-400 border border-green-500/30"
              : "bg-kali-surface-hover/50 text-kali-text-secondary border border-kali-border"
          }`}
        >
          <Eye size={12} /> Secure Code
        </button>
      </div>

      <div className="space-y-4">
        <CodeBlock
          code={showSecure ? example.secureCode : example.vulnerableCode}
          variant={showSecure ? "secure" : "vulnerable"}
        />

        <div className="bg-blue-500/5 border border-blue-500/10 rounded-lg p-4">
          <p className="text-sm text-blue-300 leading-relaxed">
            <span className="font-semibold">Giải thích: </span>
            {example.explanation}
          </p>
        </div>

        <CodeBlock
          code={example.exploitExample}
          variant="exploit"
          title="Exploit Payloads"
        />
      </div>
    </div>
  );
}
