import { useState } from 'react';
import { User, Lock, LogIn, Database } from 'lucide-react';

export function SQLiLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            // In a real scenario, this connects to our Python Backend
            const formData = new FormData();
            formData.append('username', username);
            formData.append('password', password);

            const res = await fetch('http://localhost:8000/api/sqli/login', {
                method: 'POST',
                body: formData,
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.detail || 'Network response was not ok');
            setResult(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto py-8">
            <div className="text-center mb-8">
                <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Database size={32} className="text-blue-500" />
                </div>
                <h2 className="text-2xl font-bold text-white">Admin Portal</h2>
                <p className="text-gray-400 mt-2">Vulnerable Login Form</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Username</label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full bg-[#0a0e1a] border border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                            placeholder="admin"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-[#0a0e1a] border border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                >
                    {loading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                        <>
                            <LogIn size={18} /> Login
                        </>
                    )}
                </button>
            </form>

            {/* Results Display */}
            {error && (
                <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs sm:text-sm font-mono whitespace-pre-wrap overflow-x-auto">
                    [ERROR] {error}
                </div>
            )}

            {result && (
                <div className={`mt-4 sm:mt-6 p-3 sm:p-4 rounded-lg border text-xs sm:text-sm font-mono overflow-x-auto ${result.success ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'
                    }`}>
                    <div className="mb-2 font-bold break-words">{result.message}</div>

                    {result.user && (
                        <div className="mt-3 sm:mt-4 mb-2 flex flex-col sm:flex-row sm:items-center gap-1">
                            <span className="text-gray-400 shrink-0">Logged in as:</span>
                            <span className="break-all">{result.user.username} (Role: {result.user.role})</span>
                        </div>
                    )}

                    <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-current/20 opacity-80 overflow-x-auto">
                        <span className="block text-gray-500 mb-1">Query Executed:</span>
                        <code className="break-words whitespace-pre-wrap">{result.query_executed}</code>
                    </div>
                </div>
            )}
        </div>
    );
}
