import { useState } from "react";
import { Terminal, Activity } from "lucide-react";
import { Input } from "../../components/ui/input";

interface PingResult {
  command_executed: string;
  output: string;
}

export function CmdiPing() {
  const [host, setHost] = useState("127.0.0.1");
  const [result, setResult] = useState<PingResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePing = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(
        `http://localhost:8000/api/cmdi/ping?host=${encodeURIComponent(host)}`
      );
      const data = await res.json();

      if (!res.ok) throw new Error(data.detail || "Network error");
      setResult(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center shrink-0">
          <Activity size={24} className="text-cyan-500" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-kali-text-primary">Network Diagnostics</h2>
          <p className="text-kali-text-secondary">
            Ping Utility (Vulnerable to OS Command Injection)
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-4">
          <form
            onSubmit={handlePing}
            className="bg-kali-base border border-kali-border p-5 rounded-xl"
          >
            <label className="block text-sm font-medium text-kali-text-secondary mb-2">
              Target Host/IP
            </label>
            <Input
              type="text"
              value={host}
              onChange={(e) => setHost(e.target.value)}
              className="mb-4 font-mono text-sm focus-visible:border-cyan-500"
              placeholder="127.0.0.1"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cyan-600 hover:bg-cyan-700 text-kali-text-primary font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Execute Ping</>
              )}
            </button>
            <div className="mt-4 pt-4 border-t border-kali-border text-[10px] text-kali-text-muted leading-relaxed">
              This utility safely executes <code>ping -c 4 [host]</code> to
              check network connectivity. Standard alphanumeric characters only.
            </div>
          </form>
        </div>

        <div className="md:col-span-2">
          <div className="bg-black border border-kali-border rounded-xl overflow-hidden h-full flex flex-col min-h-[300px]">
            <div className="bg-kali-surface px-4 py-2 border-b border-kali-border flex items-center gap-2">
              <Terminal size={14} className="text-kali-text-muted" />
              <span className="text-xs font-mono text-kali-text-secondary">
                Terminal Output
              </span>
            </div>

            <div className="p-4 font-mono text-sm overflow-x-auto text-green-400 whitespace-pre-wrap flex-1">
              {loading && (
                <span className="animate-pulse">Executing command...</span>
              )}

              {error && <span className="text-red-500">{error}</span>}

              {result && (
                <>
                  <div className="text-kali-text-muted mb-2">
                    $ {result.command_executed}
                  </div>
                  <div>{result.output}</div>
                </>
              )}

              {!loading && !error && !result && (
                <span className="text-kali-text-muted">
                  Waiting for command execution...
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
