import { useState } from "react";
import { Terminal, Copy, Check } from "lucide-react";

interface Props {
  toolId: string;
}

export function CommandBuilder({ toolId }: Props) {
  const [copied, setCopied] = useState(false);

  // States for Nmap
  const [target, setTarget] = useState("");
  const [scanType, setScanType] = useState("-sV -sC");
  const [ports, setPorts] = useState("");
  const [speed, setSpeed] = useState("-T4");

  // States for Gobuster
  const [wordlist, setWordlist] = useState(
    "/usr/share/wordlists/dirb/common.txt"
  );
  const [extensions, setExtensions] = useState("");

  // States for SQLMap
  const [sqlmapUrl, setSqlmapUrl] = useState("");
  const [sqlmapLevel, setSqlmapLevel] = useState("1");
  const [sqlmapRisk, setSqlmapRisk] = useState("1");
  const [sqlmapAction, setSqlmapAction] = useState("--dbs");

  let command = "";
  if (toolId === "nmap") {
    command =
      `nmap ${speed} ${scanType} ${ports ? `-p ${ports}` : ""} ${target || "<target>"}`
        .trim()
        .replace(/\s+/g, " ");
  } else if (toolId === "gobuster") {
    command =
      `gobuster dir -u ${target || "<url>"} -w ${wordlist} ${extensions ? `-x ${extensions}` : ""}`
        .trim()
        .replace(/\s+/g, " ");
  } else if (toolId === "sqlmap") {
    command =
      `sqlmap -u "${sqlmapUrl || "<url>"}" --level=${sqlmapLevel} --risk=${sqlmapRisk} ${sqlmapAction} --batch`
        .trim()
        .replace(/\s+/g, " ");
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!["nmap", "gobuster", "sqlmap"].includes(toolId)) {
    return null;
  }

  return (
    <div className="bg-kali-base border border-cyan-500/30 rounded-xl overflow-hidden mb-8">
      <div className="bg-cyan-500/10 px-4 py-3 border-b border-cyan-500/20 flex items-center justify-between">
        <h3 className="text-sm font-bold text-cyan-400 flex items-center gap-2">
          <Terminal size={16} /> Interactive Command Builder
        </h3>
      </div>

      <div className="p-4 space-y-4">
        {toolId === "nmap" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-kali-text-secondary mb-1">
                Target IP / Domain
              </label>
              <input
                type="text"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="e.g. 192.168.1.1 or scanme.nmap.org"
                className="w-full bg-kali-surface border border-kali-border rounded p-2 text-sm text-kali-text-primary focus:border-cyan-500/50 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-kali-text-secondary mb-1">
                Scan Type
              </label>
              <select
                value={scanType}
                onChange={(e) => setScanType(e.target.value)}
                className="w-full bg-kali-surface border border-kali-border rounded p-2 text-sm text-kali-text-primary focus:border-cyan-500/50 outline-none"
              >
                <option value="-sV -sC">
                  Default + Version & Scripts (-sV -sC)
                </option>
                <option value="-sS">Stealth SYN Scan (-sS)</option>
                <option value="-A">Aggressive Scan (-A)</option>
                <option value="-sn">Ping Sweep (-sn)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-kali-text-secondary mb-1">
                Ports
              </label>
              <input
                type="text"
                value={ports}
                onChange={(e) => setPorts(e.target.value)}
                placeholder="e.g. 80,443 or -"
                className="w-full bg-kali-surface border border-kali-border rounded p-2 text-sm text-kali-text-primary focus:border-cyan-500/50 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-kali-text-secondary mb-1">
                Timing / Speed
              </label>
              <select
                value={speed}
                onChange={(e) => setSpeed(e.target.value)}
                className="w-full bg-kali-surface border border-kali-border rounded p-2 text-sm text-kali-text-primary focus:border-cyan-500/50 outline-none"
              >
                <option value="-T3">Normal (-T3)</option>
                <option value="-T4">Aggressive (-T4)</option>
                <option value="-T5">Insane (-T5)</option>
              </select>
            </div>
          </div>
        )}

        {toolId === "gobuster" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-kali-text-secondary mb-1">
                Target URL
              </label>
              <input
                type="text"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="http://target.com"
                className="w-full bg-kali-surface border border-kali-border rounded p-2 text-sm text-kali-text-primary focus:border-cyan-500/50 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-kali-text-secondary mb-1">
                Wordlist
              </label>
              <input
                type="text"
                value={wordlist}
                onChange={(e) => setWordlist(e.target.value)}
                className="w-full bg-kali-surface border border-kali-border rounded p-2 text-sm text-kali-text-primary focus:border-cyan-500/50 outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-kali-text-secondary mb-1">
                File Extensions (Optional)
              </label>
              <input
                type="text"
                value={extensions}
                onChange={(e) => setExtensions(e.target.value)}
                placeholder="php,html,txt"
                className="w-full bg-kali-surface border border-kali-border rounded p-2 text-sm text-kali-text-primary focus:border-cyan-500/50 outline-none"
              />
            </div>
          </div>
        )}

        {toolId === "sqlmap" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-kali-text-secondary mb-1">
                Target URL with vulnerable param
              </label>
              <input
                type="text"
                value={sqlmapUrl}
                onChange={(e) => setSqlmapUrl(e.target.value)}
                placeholder="http://target.com/page.php?id=1"
                className="w-full bg-kali-surface border border-kali-border rounded p-2 text-sm text-kali-text-primary focus:border-cyan-500/50 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-kali-text-secondary mb-1">
                Level (1-5)
              </label>
              <select
                value={sqlmapLevel}
                onChange={(e) => setSqlmapLevel(e.target.value)}
                className="w-full bg-kali-surface border border-kali-border rounded p-2 text-sm text-kali-text-primary focus:border-cyan-500/50 outline-none"
              >
                <option value="1">1 (Default)</option>
                <option value="3">3 (Include Cookies)</option>
                <option value="5">5 (Include Headers)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-kali-text-secondary mb-1">
                Risk (1-3)
              </label>
              <select
                value={sqlmapRisk}
                onChange={(e) => setSqlmapRisk(e.target.value)}
                className="w-full bg-kali-surface border border-kali-border rounded p-2 text-sm text-kali-text-primary focus:border-cyan-500/50 outline-none"
              >
                <option value="1">1 (Safe)</option>
                <option value="2">2 (Moderate)</option>
                <option value="3">3 (Aggressive/Destructive)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-kali-text-secondary mb-1">
                Action
              </label>
              <select
                value={sqlmapAction}
                onChange={(e) => setSqlmapAction(e.target.value)}
                className="w-full bg-kali-surface border border-kali-border rounded p-2 text-sm text-kali-text-primary focus:border-cyan-500/50 outline-none"
              >
                <option value="--dbs">List Databases (--dbs)</option>
                <option value="--tables">List Tables (--tables)</option>
                <option value="--dump">Dump Data (--dump)</option>
                <option value="--os-shell">Get OS Shell (--os-shell)</option>
              </select>
            </div>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-kali-border/50">
          <label className="block text-xs font-semibold text-kali-text-secondary mb-2">
            Generated Command
          </label>
          <div className="relative group">
            <pre className="bg-kali-surface p-3 rounded-lg text-green-400 font-mono text-sm overflow-x-auto border border-kali-border/80">
              $ {command}
            </pre>
            <button
              onClick={handleCopy}
              className="absolute top-2 right-2 p-1.5 rounded-md bg-kali-surface text-kali-text-secondary hover:text-kali-text-primary transition-colors"
              title="Copy to clipboard"
            >
              {copied ? (
                <Check size={16} className="text-green-400" />
              ) : (
                <Copy size={16} />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
