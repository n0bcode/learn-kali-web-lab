import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import { ArrowLeft, ExternalLink, Bookmark, CheckCircle, Terminal, FileText, AlertCircle } from 'lucide-react';
import type { PageType } from '../App';
import { CodeBlock } from '../components/CodeBlock';

interface Tool {
  id: string;
  name: string;
  category: string;
  difficulty: string;
  tags: string[];
  description: string;
  kali_url: string;
  commands: string[];
  common_with: string[];
  related_vulnerabilities: string[];
  details_markdown: string;
}

interface Props {
  navigate: (page: PageType) => void;
  toolId: string;
}

export function AllToolDetailPage({ navigate, toolId }: Props) {
  const [activeTab, setActiveTab] = useState<'overview' | 'arsenal' | 'docs' | 'labs'>('overview');

  const { data: tools = [], isLoading, error } = useQuery<Tool[]>({
    queryKey: ['kali-tools'],
    queryFn: async () => {
      const response = await fetch('/data/kali-tools-database.json');
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    },
  });

  const tool = tools.find(t => t.id === toolId);

  if (isLoading) {
    return <div className="p-8 text-gray-400">Loading tool details...</div>;
  }

  if (error || !tool) {
    return (
      <div className="p-8 text-center flex flex-col items-center gap-4 mt-20">
        <AlertCircle size={48} className="text-red-500" />
        <h2 className="text-xl font-bold text-gray-200">Tool Not Found</h2>
        <button onClick={() => navigate({ type: 'all-tools' })} className="text-cyan-500 hover:underline">
          Back to Database
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      {/* Main Content Area (75%) */}
      <div className="flex-1 p-6 lg:p-8 lg:max-w-[75%] pb-24">
        {/* Top Bar / Hero Header */}
        <button
          onClick={() => navigate({ type: 'all-tools' })}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 mb-6 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Database
        </button>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
              {tool.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="bg-gray-800 text-gray-300 px-2 py-1 rounded border border-gray-700">
                {tool.category}
              </span>
              <span className="bg-cyan-500/10 text-cyan-400 px-2 py-1 rounded border border-cyan-500/20">
                {tool.difficulty || 'Beginner'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg bg-gray-800/50 text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors border border-gray-700" title="Bookmark">
              <Bookmark size={18} />
            </button>
            <button className="p-2 rounded-lg bg-gray-800/50 text-gray-400 hover:text-green-400 hover:bg-green-500/10 transition-colors border border-gray-700" title="Mark as Mastered">
              <CheckCircle size={18} />
            </button>
            <a 
              href={tool.kali_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800/50 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors border border-gray-700 text-sm"
            >
              <ExternalLink size={16} /> Kali.org
            </a>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="flex overflow-x-auto gap-1 mb-6 border-b border-gray-800 pb-[1px] scrollbar-hide">
          {[
            { id: 'overview', label: 'Overview', icon: FileText },
            { id: 'arsenal', label: 'Command Arsenal', icon: Terminal },
            { id: 'docs', label: 'Official Docs', icon: FileText },
            { id: 'labs', label: 'Practice Labs', icon: CheckCircle },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                activeTab === tab.id 
                  ? 'border-cyan-500 text-cyan-400' 
                  : 'border-transparent text-gray-500 hover:text-gray-300 hover:border-gray-600'
              }`}
            >
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-[#0d1221] border border-gray-800/50 rounded-xl p-6 min-h-[400px]">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Description</h3>
                <p className="text-gray-400 leading-relaxed">{tool.description}</p>
              </div>
              
              {tool.tags && tool.tags.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Tags & Use Cases</h3>
                  <div className="flex flex-wrap gap-2">
                    {tool.tags.map(tag => (
                      <span key={tag} className="text-sm bg-gray-800/50 text-gray-400 px-3 py-1.5 rounded-lg border border-gray-700">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'arsenal' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white mb-4">Common Payloads & Commands</h3>
              {tool.commands && tool.commands.length > 0 ? (
                <div className="space-y-4">
                  {tool.commands.map((cmd, idx) => (
                    <div key={idx} className="space-y-2">
                      <CodeBlock code={cmd} language="bash" />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No specific commands extracted for this tool.</p>
              )}
            </div>
          )}

          {activeTab === 'docs' && (
            <div className="prose prose-invert prose-cyan max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw, rehypeSlug]}
                components={{
                  code({ node, inline, className, children, ...props }: any) {
                    const match = /language-(\w+)/.exec(className || '');
                    return !inline ? (
                      <CodeBlock
                        code={String(children).replace(/\n$/, '')}
                        language={match ? match[1] : 'bash'}
                      />
                    ) : (
                      <code className="bg-gray-800 text-cyan-300 px-1.5 py-0.5 rounded text-sm" {...props}>
                        {children}
                      </code>
                    );
                  }
                }}
              >
                {tool.details_markdown || '*No detailed documentation available.*'}
              </ReactMarkdown>
            </div>
          )}

          {activeTab === 'labs' && (
            <div className="space-y-4">
              <p className="text-gray-400">Labs matching this tool will appear here.</p>
              {/* Future Integration: Map tool.related_vulnerabilities to Lab Modules */}
            </div>
          )}
        </div>
      </div>

      {/* Sticky Sidebar (25%) */}
      <div className="hidden lg:block w-80 border-l border-gray-800/50 bg-[#0a0e1a] p-6 shrink-0 h-screen sticky top-0 overflow-y-auto">
        
        {/* Table of Contents (Only when Docs tab is active) */}
        {activeTab === 'docs' && (
          <div className="mb-8">
            <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">On This Page</h3>
            <div className="space-y-2 text-sm text-gray-500">
              <p className="italic text-xs">Table of Contents will auto-generate here based on headings.</p>
              {/* Future: Implement useHeadings hook */}
            </div>
          </div>
        )}

        <div className="mb-8">
          <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">Related Tools</h3>
          <div className="space-y-2">
            {tool.common_with && tool.common_with.length > 0 ? (
              tool.common_with.map(rt => (
                <button key={rt} onClick={() => navigate({ type: 'all-tool-detail', id: rt })} className="block w-full text-left px-3 py-2 rounded bg-[#0d1221] hover:bg-gray-800 border border-gray-800 text-sm text-cyan-400 transition-colors">
                  {rt}
                </button>
              ))
            ) : (
              <p className="text-xs text-gray-500 italic">No related tools specified.</p>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">Your Notes</h3>
          <textarea 
            className="w-full bg-[#0d1221] border border-gray-800 rounded-lg p-3 text-sm text-gray-300 focus:outline-none focus:border-cyan-500/50 resize-none h-32 placeholder:text-gray-600"
            placeholder="Add personal notes here (saved locally)..."
          ></textarea>
        </div>
      </div>
    </div>
  );
}
