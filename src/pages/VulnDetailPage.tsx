import { useState } from 'react';
import {
  ArrowLeft, Shield, AlertTriangle, CheckCircle, ExternalLink,
  Eye, EyeOff, ChevronDown, ChevronUp, Wrench, FlaskConical, BookOpen, Lightbulb
} from 'lucide-react';
import type { PageType } from '../App';
import { vulnModules } from '../data/vulnerabilities';
import { SeverityBadge, DifficultyBadge } from '../components/SeverityBadge';
import { CodeBlock } from '../components/CodeBlock';

interface Props {
  vulnId: string;
  navigate: (page: PageType) => void;
}

export function VulnDetailPage({ vulnId, navigate }: Props) {
  const vuln = vulnModules.find((v) => v.id === vulnId);
  const [showSecure, setShowSecure] = useState<Record<number, boolean>>({});
  const [expandedLab, setExpandedLab] = useState<string | null>(null);
  const [showSolution, setShowSolution] = useState<Record<string, boolean>>({});
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});

  if (!vuln) return <div className="p-8 text-red-400">Vulnerability not found</div>;

  const toggleSecure = (idx: number) =>
    setShowSecure((prev) => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <div className="p-6 lg:p-8 max-w-5xl">
      {/* Breadcrumb */}
      <button
        onClick={() => navigate({ type: 'dashboard' })}
        className="flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 mb-6 transition-colors"
      >
        <ArrowLeft size={16} /> Quay lại Dashboard
      </button>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start gap-4 mb-4">
          <span className="text-4xl">{vuln.icon}</span>
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-white">{vuln.title}</h1>
              <SeverityBadge severity={vuln.severity} size="md" />
            </div>
            <p className="text-sm text-gray-500 font-mono mt-1">{vuln.owaspRef}</p>
            <span className="inline-block text-xs text-gray-500 bg-gray-800/50 px-2 py-0.5 rounded mt-2">
              {vuln.category}
            </span>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed">{vuln.description}</p>
      </div>

      {/* How It Works */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
          <Lightbulb size={18} className="text-yellow-400" /> Cách hoạt động
        </h2>
        <div className="bg-[#111827] border border-gray-800/50 rounded-xl p-6">
          <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">
            {vuln.howItWorks}
          </pre>
        </div>
      </section>

      {/* Impact */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
          <AlertTriangle size={18} className="text-red-400" /> Tác động
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {vuln.impact.map((item, i) => (
            <div key={i} className="flex items-start gap-2 bg-red-500/5 border border-red-500/10 rounded-lg px-4 py-3">
              <span className="text-red-400 mt-0.5 text-xs">⚠</span>
              <span className="text-sm text-gray-300">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Prevention */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
          <Shield size={18} className="text-green-400" /> Phòng chống
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {vuln.prevention.map((item, i) => (
            <div key={i} className="flex items-start gap-2 bg-green-500/5 border border-green-500/10 rounded-lg px-4 py-3">
              <CheckCircle size={14} className="text-green-400 mt-0.5 shrink-0" />
              <span className="text-sm text-gray-300">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Code Examples */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
          <BookOpen size={18} className="text-blue-400" /> Code Examples
        </h2>
        {vuln.examples.map((example, idx) => (
          <div key={idx} className="mb-6 bg-[#111827] border border-gray-800/50 rounded-xl p-6">
            <h3 className="text-base font-bold text-white mb-4">{example.title}</h3>

            {/* Toggle */}
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={() => toggleSecure(idx)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  !showSecure[idx]
                    ? 'bg-red-500/15 text-red-400 border border-red-500/30'
                    : 'bg-gray-800/50 text-gray-400 border border-gray-700'
                }`}
              >
                <EyeOff size={12} /> Vulnerable Code
              </button>
              <button
                onClick={() => toggleSecure(idx)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  showSecure[idx]
                    ? 'bg-green-500/15 text-green-400 border border-green-500/30'
                    : 'bg-gray-800/50 text-gray-400 border border-gray-700'
                }`}
              >
                <Eye size={12} /> Secure Code
              </button>
            </div>

            <div className="space-y-4">
              <CodeBlock
                code={showSecure[idx] ? example.secureCode : example.vulnerableCode}
                variant={showSecure[idx] ? 'secure' : 'vulnerable'}
              />

              <div className="bg-blue-500/5 border border-blue-500/10 rounded-lg p-4">
                <p className="text-sm text-blue-300 leading-relaxed">
                  <span className="font-semibold">💡 Giải thích: </span>
                  {example.explanation}
                </p>
              </div>

              <CodeBlock
                code={example.exploitExample}
                variant="exploit"
                title="Exploit Payloads"
              />
            </div>
          </div>
        ))}
      </section>

      {/* Related Tools */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
          <Wrench size={18} className="text-cyan-400" /> Tools liên quan
        </h2>
        <div className="flex flex-wrap gap-2">
          {vuln.relatedTools.map((toolName) => (
            <button
              key={toolName}
              onClick={() => navigate({ type: 'tool-detail', name: toolName })}
              className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-lg text-sm hover:bg-cyan-500/20 transition-all"
            >
              <Wrench size={14} /> {toolName}
            </button>
          ))}
        </div>
      </section>

      {/* Labs */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
          <FlaskConical size={18} className="text-purple-400" /> Hands-on Labs
        </h2>
        <div className="space-y-4">
          {vuln.labs.map((lab) => (
            <div key={lab.id} className="bg-[#111827] border border-gray-800/50 rounded-xl overflow-hidden">
              <button
                onClick={() => setExpandedLab(expandedLab === lab.id ? null : lab.id)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-800/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FlaskConical size={16} className="text-purple-400 shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-white">{lab.title}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{lab.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <DifficultyBadge difficulty={lab.difficulty} />
                  {expandedLab === lab.id ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                </div>
              </button>

              {expandedLab === lab.id && (
                <div className="px-5 pb-5 border-t border-gray-800/50 pt-4 space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">🎯 Objective</h4>
                    <p className="text-sm text-gray-300">{lab.objective}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">📋 Steps</h4>
                    <ol className="space-y-1.5">
                      {lab.steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                          <span className="text-cyan-400 font-mono text-xs mt-0.5 shrink-0">{i + 1}.</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">🛠 Tools cần dùng</h4>
                    <div className="flex flex-wrap gap-2">
                      {lab.tools.map((tool) => (
                        <span key={tool} className="text-xs px-2 py-1 bg-gray-800/50 text-gray-400 rounded-md border border-gray-700/50">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hints */}
                  <div>
                    <button
                      onClick={() => setShowHints((prev) => ({ ...prev, [lab.id]: !prev[lab.id] }))}
                      className="flex items-center gap-2 text-xs text-yellow-400 hover:text-yellow-300 transition-colors"
                    >
                      <Lightbulb size={14} />
                      {showHints[lab.id] ? 'Ẩn gợi ý' : 'Hiện gợi ý'}
                    </button>
                    {showHints[lab.id] && (
                      <ul className="mt-2 space-y-1.5">
                        {lab.hints.map((hint, i) => (
                          <li key={i} className="text-sm text-yellow-300/80 bg-yellow-500/5 px-3 py-2 rounded-lg border border-yellow-500/10">
                            💡 Hint {i + 1}: {hint}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Solution */}
                  <div>
                    <button
                      onClick={() => setShowSolution((prev) => ({ ...prev, [lab.id]: !prev[lab.id] }))}
                      className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 transition-colors"
                    >
                      <Eye size={14} />
                      {showSolution[lab.id] ? 'Ẩn Solution' : '⚠️ Xem Solution (Spoiler!)'}
                    </button>
                    {showSolution[lab.id] && (
                      <div className="mt-2">
                        <CodeBlock code={lab.solution} variant="exploit" title="Solution" />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* References */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
          <ExternalLink size={18} className="text-gray-400" /> Tài liệu tham khảo
        </h2>
        <div className="space-y-2">
          {vuln.references.map((ref, i) => (
            <a
              key={i}
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <ExternalLink size={12} /> {ref.title}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
