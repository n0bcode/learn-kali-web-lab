import { useState, useEffect } from 'react';
import { Search, FileText } from 'lucide-react';

export function LfiRead() {
    const [file, setFile] = useState('about.txt');
    const [content, setContent] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchFile = async (filename: string) => {
        setLoading(true);
        setError(null);
        setContent('');
        setFile(filename);

        try {
            const res = await fetch(`http://localhost:8000/api/lfi/read?file=${encodeURIComponent(filename)}`);
            const text = await res.text();

            if (!res.ok) {
                try {
                    // Attempt to parse JSON error from FastAPI
                    const errorData = JSON.parse(text);
                    throw new Error(errorData.detail || 'Error fetching file');
                } catch {
                    throw new Error(text || 'Error fetching file');
                }
            }

            setContent(text);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFile('about.txt');
    }, []);

    const handleRead = (e: React.FormEvent) => {
        e.preventDefault();
        fetchFile(file);
    };

    return (
        <div className="max-w-4xl mx-auto py-8">
            <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center shrink-0">
                    <FileText size={24} className="text-purple-500" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">Document Viewer</h2>
                    <p className="text-gray-400">Read allowed files from the server (Vulnerable to LFI)</p>
                </div>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
                <div className="md:col-span-1 border-r border-gray-800 pr-6">
                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Available Files</h3>
                    <ul className="space-y-2">
                        <li>
                            <button
                                onClick={() => fetchFile('about.txt')}
                                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${file === 'about.txt' ? 'bg-purple-500/20 text-purple-400' : 'text-gray-300 hover:bg-gray-800'}`}
                            >
                                📄 about.txt
                            </button>
                        </li>
                        <li>
                            <button
                                // We don't actually have a contact.txt on server by default, but to simulate UI
                                onClick={() => fetchFile('contact.txt')}
                                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${file === 'contact.txt' ? 'bg-purple-500/20 text-purple-400' : 'text-gray-300 hover:bg-gray-800'}`}
                            >
                                📄 contact.txt
                            </button>
                        </li>
                    </ul>

                    <div className="mt-8 pt-6 border-t border-gray-800">
                        <h3 className="text-sm font-semibold text-gray-400 mb-3">Custom Read</h3>
                        <form onSubmit={handleRead} className="flex gap-2">
                            <input
                                type="text"
                                value={file}
                                onChange={(e) => setFile(e.target.value)}
                                placeholder="filename.txt"
                                className="flex-1 bg-[#111827] border border-gray-700 rounded-lg py-1.5 px-3 text-sm text-white focus:outline-none focus:border-purple-500"
                            />
                            <button
                                type="submit"
                                className="p-1.5 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors border border-gray-700"
                            >
                                <Search size={16} className="text-gray-300" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="md:col-span-3">
                    <div className="bg-[#111827] border border-gray-800 rounded-xl overflow-hidden h-full min-h-[400px] flex flex-col">
                        <div className="bg-gray-800/50 px-4 py-3 border-b border-gray-800 flex justify-between items-center">
                            <span className="text-sm font-mono text-gray-300">File: {file}</span>
                        </div>

                        <div className="p-6 font-mono text-sm overflow-auto flex-1 bg-black text-gray-300 whitespace-pre-wrap">
                            {loading && <div className="flex justify-center items-center h-full"><div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div></div>}

                            {!loading && error && <div className="text-red-400">[ERROR] {error}</div>}

                            {!loading && !error && content && <div>{content}</div>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
