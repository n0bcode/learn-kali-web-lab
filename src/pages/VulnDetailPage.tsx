import {
  ArrowLeft,
  Shield,
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  Wrench,
  FlaskConical,
  BookOpen,
  Lightbulb,
} from "lucide-react";
import { useState } from "react";
import type { PageType } from "../App";
import { IconMapper } from "../components/IconMapper";
import { vulnModules } from "../data/vulnerabilities";
import { SeverityBadge } from "../components/SeverityBadge";
import { VulnCodeExampleCard } from "../components/VulnCodeExampleCard";
import { VulnLabCard } from "../components/VulnLabCard";
import {
  getProgress,
  markModuleCompleted,
  markLabCompleted,
} from "../utils/progress";

interface Props {
  vulnId: string;
  navigate: (page: PageType) => void;
}

export function VulnDetailPage({ vulnId, navigate }: Props) {
  const vuln = vulnModules.find((v) => v.id === vulnId);
  const [expandedLab, setExpandedLab] = useState<string | null>(null);

  const [progress, setProgress] = useState(() => getProgress());
  const isModuleCompleted = progress.completedModules.includes(vulnId);
  const completedLabsId = progress.completedLabs;

  if (!vuln)
    return <div className="p-8 text-red-400">Vulnerability not found</div>;

  const handleModuleComplete = () => {
    markModuleCompleted(vulnId);
    setProgress(getProgress());
  };

  const handleLabComplete = (labId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    markLabCompleted(labId);
    setProgress(getProgress());
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl pb-20 lg:pb-8">
      {/* Breadcrumb */}
      <button
        onClick={() => navigate({ type: "dashboard" })}
        className="flex items-center gap-2 text-sm text-kali-text-secondary hover:text-cyan-400 mb-6 transition-colors"
      >
        <ArrowLeft size={16} /> Quay lại Dashboard
      </button>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start gap-4 mb-4">
          <IconMapper name={vuln.icon} size={36} className="text-cyan-400" />
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-kali-text-primary">{vuln.title}</h1>
              <SeverityBadge severity={vuln.severity} size="md" />
              {isModuleCompleted ? (
                <span className="flex items-center gap-1 text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded-full border border-green-500/20 ml-2">
                  <CheckCircle size={14} /> Hoàn thành
                </span>
              ) : (
                <button
                  onClick={handleModuleComplete}
                  className="flex items-center gap-1 text-xs text-kali-text-secondary hover:text-green-400 bg-kali-surface-hover/50 hover:bg-green-500/10 px-2 py-1 rounded-full border border-kali-border hover:border-green-500/30 transition-all ml-2"
                >
                  <CheckCircle size={14} /> Điểm danh
                </button>
              )}
            </div>
            <p className="text-sm text-kali-text-muted font-mono mt-1">
              {vuln.owaspRef}
            </p>
            <span className="inline-block text-xs text-kali-text-muted bg-kali-surface-hover/50 px-2 py-0.5 rounded mt-2">
              {vuln.category}
            </span>
          </div>
        </div>
        <p className="text-kali-text-secondary leading-relaxed">{vuln.description}</p>
      </div>

      {/* How It Works */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-kali-text-primary mb-4">
          <Lightbulb size={18} className="text-yellow-400" /> Cách hoạt động
        </h2>
        <div className="bg-kali-surface-hover border border-kali-border/50 rounded-xl p-4 sm:p-6 overflow-x-auto">
          <pre className="text-sm text-kali-text-secondary font-mono leading-relaxed inline-block min-w-full">
            {vuln.howItWorks}
          </pre>
        </div>
      </section>

      {/* Impact */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-kali-text-primary mb-4">
          <AlertTriangle size={18} className="text-red-400" /> Tác động
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {vuln.impact.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-2 bg-red-500/5 border border-red-500/10 rounded-lg px-4 py-3"
            >
              <span className="text-red-400 mt-0.5 text-xs"></span>
              <span className="text-sm text-kali-text-secondary">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Prevention */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-kali-text-primary mb-4">
          <Shield size={18} className="text-green-400" /> Phòng chống
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {vuln.prevention.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-2 bg-green-500/5 border border-green-500/10 rounded-lg px-4 py-3"
            >
              <CheckCircle
                size={14}
                className="text-green-400 mt-0.5 shrink-0"
              />
              <span className="text-sm text-kali-text-secondary">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Code Examples */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-kali-text-primary mb-4">
          <BookOpen size={18} className="text-blue-400" /> Code Examples
        </h2>
        {vuln.examples.map((example, idx) => (
          <VulnCodeExampleCard key={idx} example={example} />
        ))}
      </section>

      {/* Related Tools */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-kali-text-primary mb-4">
          <Wrench size={18} className="text-cyan-400" /> Tools liên quan
        </h2>
        <div className="flex flex-wrap gap-2">
          {vuln.relatedTools.map((toolName) => (
            <button
              key={toolName}
              onClick={() => navigate({ type: "tool-detail", id: toolName.toLowerCase().replace(/[\s_]+/g, "-") })}
              className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-lg text-sm hover:bg-cyan-500/20 transition-all"
            >
              <Wrench size={14} /> {toolName}
            </button>
          ))}
        </div>
      </section>

      {/* Labs */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-kali-text-primary mb-4">
          <FlaskConical size={18} className="text-purple-400" /> Hands-on Labs
        </h2>
        <div className="space-y-4">
          {vuln.labs.map((lab) => (
            <VulnLabCard
              key={lab.id}
              lab={lab}
              isCompleted={completedLabsId.includes(lab.id)}
              isExpanded={expandedLab === lab.id}
              onToggle={() =>
                setExpandedLab(expandedLab === lab.id ? null : lab.id)
              }
              onComplete={handleLabComplete}
            />
          ))}
        </div>
      </section>

      {/* References */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-kali-text-primary mb-4">
          <ExternalLink size={18} className="text-kali-text-secondary" /> Tài liệu tham
          khảo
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
