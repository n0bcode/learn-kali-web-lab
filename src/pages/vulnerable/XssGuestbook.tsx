import { useState, useEffect } from 'react';
import { MessageSquare, Send } from 'lucide-react';

export function XssGuestbook() {
    const [entries, setEntries] = useState<any[]>([]);
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchEntries = async () => {
        try {
            const res = await fetch('http://localhost:8000/api/xss/guestbook');
            const data = await res.json();
            if (!res.ok) throw new Error(data.detail || 'Error fetching guestbook');
            setEntries(data.entries);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setFetching(false);
        }
    };

    useEffect(() => {
        fetchEntries();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !message) return;

        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('message', message);

            const res = await fetch('http://localhost:8000/api/xss/guestbook', {
                method: 'POST',
                body: formData,
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.detail || 'Failed to post message');
            }

            setMessage('');
            fetchEntries(); // Reload entries
        } catch (err: any) {
            alert(`Error: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto py-8">
            <div className="flex justify-between items-end mb-8 border-b border-gray-800 pb-4">
                <div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                        <MessageSquare className="text-pink-500" /> Guestbook
                    </h2>
                    <p className="text-gray-400 mt-1">Leave a message! (Vulnerable to Stored XSS)</p>
                </div>
                <div className="text-sm font-mono bg-pink-500/10 text-pink-400 px-3 py-1 rounded-full border border-pink-500/20">
                    No HTML Sanitization
                </div>
            </div>

            <div className="bg-[#111827] border border-gray-800 p-6 rounded-xl mb-8">
                <h3 className="text-lg font-bold text-white mb-4">Sign the Guestbook</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Your Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-[#0a0e1a] border border-gray-700 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-pink-500 transition-colors"
                            placeholder="Hacker123"
                            maxLength={50}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Message</label>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="w-full bg-[#0a0e1a] border border-gray-700 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-pink-500 transition-colors h-24 resize-none"
                            placeholder="<b>Hello world!</b> <script>alert(1)</script>"
                        />
                    </div>
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={loading || !name || !message}
                            className="bg-pink-600 hover:bg-pink-700 text-white font-medium py-2 px-6 rounded-lg flex items-center gap-2 transition-colors disabled:opacity-50"
                        >
                            {loading ? (
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <><Send size={16} /> Post Message</>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex justify-between items-center">
                    Recent Messages
                    <span className="text-sm font-normal text-gray-400">{entries.length} entries</span>
                </h3>

                {fetching ? (
                    <div className="text-center py-8 text-gray-500">Loading messages...</div>
                ) : error ? (
                    <div className="text-red-400 p-4 bg-red-500/10 rounded-lg">{error}</div>
                ) : entries.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 italic bg-[#111827] rounded-xl border border-gray-800">No messages yet. Be the first!</div>
                ) : (
                    entries.map((entry) => (
                        <div key={entry.id} className="bg-[#111827] border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
                            <div className="flex justify-between items-start mb-3">
                                <span className="font-bold text-pink-400 text-lg">{entry.name}</span>
                                <span className="text-xs text-gray-500 font-mono">
                                    {new Date(entry.created_at).toLocaleString()}
                                </span>
                            </div>
                            {/* VULNERABLE: Using dangerouslySetInnerHTML without sanitization */}
                            <div
                                className="text-gray-300 leading-relaxed prose prose-invert max-w-none"
                                dangerouslySetInnerHTML={{ __html: entry.message }}
                            />
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
