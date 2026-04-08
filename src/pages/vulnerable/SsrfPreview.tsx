import { useState } from "react";
import {
  Globe,
  AlertTriangle,
  ShieldAlert,
  Play,
  Link as LinkIcon,
  Server,
} from "lucide-react";
import { cn } from "../../utils/cn";

export function SsrfPreview() {
  const [url, setUrl] = useState("https://example.com");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusCode, setStatusCode] = useState<number | null>(null);

  const fetchUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    setStatusCode(null);

    try {
      const response = await fetch(
        `http://localhost:8000/api/ssrf/fetch?url=${encodeURIComponent(url)}`
      );
      const data = await response.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResult(data.content);
        setStatusCode(data.status_code);
      }
    } catch {
      setError(
        "Failed to connect to the server. Make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Target Description */}
      <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
        <h3 className="text-lg font-bold text-red-400 flex items-center gap-2 mb-2">
          <Globe className="w-5 h-5" />
          Web Page Previewer (SSRF Target)
        </h3>
        <p className="text-kali-text-secondary text-sm">
          This feature allows users to preview the content of an external
          website. The backend server fetches the URL provided by the user.
          <br className="mt-2" />
          <strong className="text-red-300">Vulnerability:</strong> The
          application does not validate the URL before making the HTTP request,
          leading to Server-Side Request Forgery (SSRF).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Interaction Form */}
        <div className="bg-kali-surface-hover/50 border border-kali-border rounded-lg p-5">
          <h4 className="text-md font-semibold text-kali-text-primary mb-4 flex items-center gap-2">
            <LinkIcon className="w-4 h-4 text-cyan-400" /> URL to Preview
          </h4>

          <form onSubmit={fetchUrl} className="space-y-4">
            <div>
              <label className="block text-xs text-kali-text-secondary mb-1 uppercase tracking-wider">
                URL
              </label>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-kali-surface border border-kali-border text-kali-text-primary rounded-lg px-4 py-2 focus:outline-none focus:border-cyan-500 transition-colors font-mono text-sm"
                placeholder="http://example.com"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={cn(
                "w-full py-2.5 rounded-lg flex items-center justify-center gap-2 font-medium transition-all",
                loading
                  ? "bg-kali-surface text-kali-text-secondary cursor-not-allowed"
                  : "bg-cyan-600 hover:bg-cyan-500 text-kali-text-primary"
              )}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Play className="w-4 h-4" /> Fetch URL
                </>
              )}
            </button>
          </form>

          <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <h5 className="text-sm font-bold text-yellow-500 flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4" /> Hints for Exploitation
            </h5>
            <ul className="text-xs text-kali-text-secondary space-y-1 list-disc pl-4">
              <li>
                Try accessing internal backend services (e.g.,{" "}
                <code className="text-cyan-300">
                  http://localhost:8000/api/sqli/login
                </code>
                ).
              </li>
              <li>
                In a real cloud environment, you might try{" "}
                <code className="text-cyan-300">
                  http://169.254.169.254/latest/meta-data/
                </code>
                .
              </li>
              <li>
                Try scanning internal ports:{" "}
                <code className="text-cyan-300">http://127.0.0.1:22</code> or{" "}
                <code className="text-cyan-300">http://localhost:6379</code>.
              </li>
            </ul>
          </div>
        </div>

        {/* Results Panel */}
        <div className="bg-kali-surface border border-kali-border rounded-lg flex flex-col h-[500px]">
          <div className="px-4 py-3 border-b border-kali-border flex justify-between items-center bg-kali-surface-hover/30">
            <h4 className="text-sm font-semibold text-kali-text-secondary flex items-center gap-2">
              <Server className="w-4 h-4" /> Server Response
            </h4>
            {statusCode && (
              <span
                className={cn(
                  "text-xs px-2 py-1 rounded font-mono font-bold",
                  statusCode >= 200 && statusCode < 300
                    ? "bg-green-500/20 text-green-400"
                    : statusCode >= 400 && statusCode < 500
                      ? "bg-yellow-500/20 text-yellow-400"
                      : "bg-red-500/20 text-red-400"
                )}
              >
                HTTP {statusCode}
              </span>
            )}
          </div>

          <div className="flex-1 p-4 overflow-auto font-mono text-sm">
            {error ? (
              <div className="text-red-400 flex items-start gap-2 bg-red-500/5 p-3 rounded border border-red-500/10">
                <ShieldAlert className="w-5 h-5 shrink-0" />
                <span className="break-all">{error}</span>
              </div>
            ) : result ? (
              <pre className="text-kali-text-secondary whitespace-pre-wrap break-all">
                {result}
              </pre>
            ) : (
              <div className="h-full flex items-center justify-center text-kali-text-muted">
                Response will appear here...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
