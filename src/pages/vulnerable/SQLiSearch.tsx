import { useState } from 'react';
import { Search, Users } from 'lucide-react';

export function SQLiSearch() {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const res = await fetch(`http://localhost:8000/api/sqli/search?q=${encodeURIComponent(query)}`);
            const data = await res.json();

            if (!res.ok) throw new Error(data.detail || 'Network error');
            setResult(data);
        } catch (err: any) {
            setError(err.message);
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
                <h2 className="text-2xl font-bold text-white">Employee Directory</h2>
                <p className="text-gray-400 mt-2">Vulnerable Search Form</p>
            </div>

            <form onSubmit={handleSearch} className="mb-8 relative">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full bg-[#0a0e1a] border border-gray-700 rounded-xl py-3 pl-5 pr-14 text-white focus:outline-none focus:border-emerald-500 transition-colors shadow-lg"
                    placeholder="Search by username (e.g., admin)"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors disabled:opacity-50"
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
                    <div className="p-3 bg-gray-800/50 border border-gray-800 rounded-lg flex justify-between items-center text-sm">
                        <span className="text-gray-400">Found {result.results.length} results</span>
                        <code className="text-[10px] text-yellow-500/70 border border-yellow-500/20 px-2 py-1 rounded">
                            {result.query_executed}
                        </code>
                    </div>

                    <div className="grid gap-3">
                        {result.results.map((user: any, idx: number) => (
                            <div key={idx} className="bg-[#0a0e1a] border border-gray-800 p-4 rounded-xl flex items-center justify-between">
                                <div>
                                    <h4 className="font-bold text-white flex flex-wrap items-center gap-2 sm:text-base text-sm">
                                        <span className="break-all">{user.username}</span>
                                        {user.role === 'system_admin' && (
                                            <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full border border-red-500/30">ADMIN</span>
                                        )}
                                    </h4>
                                    <p className="text-xs sm:text-sm text-gray-400 mt-1 break-all">{user.email}</p>
                                </div>
                                <div className="text-right text-xs text-gray-500 font-mono">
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
