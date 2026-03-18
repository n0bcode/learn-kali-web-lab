import { useState, useEffect } from 'react';
import { Box, Play, Square, Loader, ExternalLink, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

export function ContainerOrchestrator() {
    const [targets, setTargets] = useState<any>({});
    const [activeContainers, setActiveContainers] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [starting, setStarting] = useState<string | null>(null);
    const [stopping, setStopping] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const [targetsRes, activeRes] = await Promise.all([
                fetch('http://localhost:8000/api/containers/targets'),
                fetch('http://localhost:8000/api/containers/active')
            ]);

            if (!targetsRes.ok || !activeRes.ok) throw new Error("Failed to fetch data");

            const targetsData = await targetsRes.json();
            const activeData = await activeRes.json();

            setTargets(targetsData.targets);
            setActiveContainers(activeData.containers);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 10000); // Poll every 10s
        return () => clearInterval(interval);
    }, []);

    const handleStart = async (targetId: string) => {
        setStarting(targetId);
        setError(null);
        try {
            const res = await fetch('http://localhost:8000/api/containers/start', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ target_id: targetId })
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.detail || "Failed to start container");

            toast.success(`Container started! Access at http://localhost:${data.info.port}`);
            await fetchData(); // Refresh list
        } catch (err: any) {
            setError(`Failed to start ${targetId}: ${err.message}`);
            toast.error(`Failed to start: ${err.message}`);
        } finally {
            setStarting(null);
        }
    };

    const handleStop = async (containerId: string) => {
        setStopping(containerId);
        setError(null);
        try {
            const res = await fetch(`http://localhost:8000/api/containers/stop/${containerId}`, {
                method: 'POST'
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.detail || "Failed to stop container");
            }

            toast.success('Container stopped and removed');
            await fetchData(); // Refresh list
        } catch (err: any) {
            setError(`Failed to stop: ${err.message}`);
            toast.error(`Failed to stop: ${err.message}`);
        } finally {
            setStopping(null);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-8">
            <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                        <Box size={24} className="text-blue-500" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white">Target Orchestrator</h2>
                        <p className="text-gray-400">Manage isolated vulnerable containers (Docker)</p>
                    </div>
                </div>
                <button
                    onClick={fetchData}
                    disabled={loading}
                    className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-300 transition-colors"
                >
                    <RefreshCw size={18} className={loading && !starting && !stopping ? "animate-spin" : ""} />
                </button>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                    {error}
                </div>
            )}

            <div className="grid md:grid-cols-2 gap-8">
                {/* Available Targets */}
                <div>
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        Available Templates
                    </h3>
                    <div className="space-y-4">
                        {Object.entries(targets).map(([id, target]: [string, any]) => (
                            <div key={id} className="bg-[#111827] border border-gray-800 p-5 rounded-xl hover:border-gray-700 transition-all shadow-lg">
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-blue-400">{target.name}</h4>
                                    <span className="text-xs font-mono bg-gray-800 px-2 py-1 rounded text-gray-400">
                                        Port: {target.port}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-500 font-mono mb-4 break-all">
                                    Image: {target.image}
                                </p>
                                <button
                                    onClick={() => handleStart(id)}
                                    disabled={starting !== null || stopping !== null}
                                    className="w-full bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 border border-blue-500/30 font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                                >
                                    {starting === id ? (
                                        <Loader size={16} className="animate-spin" />
                                    ) : (
                                        <Play size={16} />
                                    )}
                                    {starting === id ? "Pulling & Starting..." : "Spin Up Target"}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Active Containers */}
                <div>
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        Active Containers
                        <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-full border border-green-500/30">
                            {activeContainers.length} Running
                        </span>
                    </h3>

                    <div className="space-y-4">
                        {activeContainers.length === 0 ? (
                            <div className="bg-[#111827] border border-gray-800/50 border-dashed p-8 rounded-xl text-center text-gray-500 flex flex-col items-center">
                                <Box size={32} className="mb-3 opacity-30" />
                                <p>No active targets.</p>
                                <p className="text-sm">Spin up a template to start hacking.</p>
                            </div>
                        ) : (
                            activeContainers.map((container: any) => (
                                <div key={container.id} className="bg-[#111827] border border-green-500/30 p-5 rounded-xl shadow-lg relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
                                    <div className="pl-2">
                                        <div className="flex justify-between items-start mb-3">
                                            <div>
                                                <h4 className="font-bold text-white flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                                    {container.name}
                                                </h4>
                                                <p className="text-xs text-gray-500 font-mono mt-1">ID: {container.id.substring(0, 12)}</p>
                                            </div>

                                            <button
                                                onClick={() => handleStop(container.id)}
                                                disabled={stopping !== null}
                                                className="text-red-400 hover:text-red-300 hover:bg-red-500/10 p-2 rounded-lg transition-colors disabled:opacity-50"
                                                title="Tear down container"
                                            >
                                                {stopping === container.id ? (
                                                    <Loader size={18} className="animate-spin" />
                                                ) : (
                                                    <Square size={18} />
                                                )}
                                            </button>
                                        </div>

                                        <div className="bg-black/50 border border-gray-800 p-3 rounded-lg flex justify-between items-center mb-1">
                                            <div className="font-mono text-sm text-green-400">
                                                http://localhost:{container.port}
                                            </div>
                                            <a
                                                href={`http://localhost:${container.port}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-400 hover:text-blue-300 flex items-center gap-1 text-xs"
                                            >
                                                Open <ExternalLink size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            <div className="mt-8 p-4 bg-gray-800/30 border border-gray-700 rounded-lg text-sm text-gray-400">
                <strong className="text-white">Note:</strong> It might take a minute to pull the Docker image the very first time you spin up a specific target. Container instances are bound to your local host ports randomly and managed automatically.
            </div>
        </div>
    );
}
