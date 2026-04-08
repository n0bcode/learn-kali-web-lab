import { useState } from "react";
import { Search, Users } from "lucide-react";
import { Input } from "../../components/ui/input";

interface SearchResult {
  query_executed: string;
  results: {
    id: number;
    username: string;
    email: string;
    role: string;
  }[];
}

export function SQLiSearch() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(
        `http://localhost:8000/api/sqli/search?q=${encodeURIComponent(query)}`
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
    <div className="max-w-2xl mx-auto py-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Users size={32} className="text-emerald-500" />
        </div>
        <h2 className="text-2xl font-bold text-kali-text-primary">Employee Directory</h2>
        <p className="text-kali-text-secondary mt-2">Vulnerable Search Form</p>
      </div>

      <form onSubmit={handleSearch} className="mb-8 relative">
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pr-14 focus-visible:border-emerald-500 shadow-lg"
          placeholder="Search by username (e.g., admin)"
        />
        <button
          type="submit"
          disabled={loading}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-emerald-600 hover:bg-emerald-700 text-kali-text-primary rounded-lg transition-colors disabled:opacity-50"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <Search size={18} />
          )}
        </button>
      </form>

      {/* Results */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs sm:text-sm font-mono whitespace-pre-wrap overflow-x-auto">
          [ERROR] {error}
        </div>
      )}

      {result && result.results && (
        <div className="space-y-4">
          <div className="p-3 bg-kali-surface-hover/50 border border-kali-border rounded-lg flex justify-between items-center text-sm">
            <span className="text-kali-text-secondary">
              Found {result.results.length} results
            </span>
            <code className="text-[10px] text-yellow-500/70 border border-yellow-500/20 px-2 py-1 rounded">
              {result.query_executed}
            </code>
          </div>

          <div className="grid gap-3">
            {result.results.map((user, idx: number) => (
              <div
                key={idx}
                className="bg-kali-base border border-kali-border p-4 rounded-xl flex items-center justify-between"
              >
                <div>
                  <h4 className="font-bold text-kali-text-primary flex flex-wrap items-center gap-2 sm:text-base text-sm">
                    <span className="break-all">{user.username}</span>
                    {user.role === "system_admin" && (
                      <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full border border-red-500/30">
                        ADMIN
                      </span>
                    )}
                  </h4>
                  <p className="text-xs sm:text-sm text-kali-text-secondary mt-1 break-all">
                    {user.email}
                  </p>
                </div>
                <div className="text-right text-xs text-kali-text-muted font-mono">
                  ID: {user.id}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
