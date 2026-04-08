import { useState } from "react";
import {
  FlaskConical,
  Search,
  ChevronDown,
  ChevronUp,
  Eye,
  Lightbulb,
  CheckCircle,
} from "lucide-react";
import type { PageType } from "../App";
import { IconMapper } from "../components/IconMapper";
import { vulnModules } from "../data/vulnerabilities";
import { DifficultyBadge } from "../components/SeverityBadge";
import { CodeBlock } from "../components/CodeBlock";
import { getProgress, markLabCompleted } from "../utils/progress";
import { Input } from "../components/ui/input";

interface Props {
  navigate: (page: PageType) => void;
}

export function LabsPage({ navigate }: Props) {
  const [search, setSearch] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(
    null
  );
  const [selectedVuln, setSelectedVuln] = useState<string | null>(null);
  const [expandedLab, setExpandedLab] = useState<string | null>(null);
  const [showSolution, setShowSolution] = useState<Record<string, boolean>>({});
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});
  const [completedLabs, setCompletedLabs] = useState<string[]>(
    () => getProgress().completedLabs
  );

  const handleLabComplete = (labId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    markLabCompleted(labId);
    setCompletedLabs((prev) => [...prev, labId]);
  };

  const allLabs = vulnModules.flatMap((v) =>
    v.labs.map((lab) => ({
      ...lab,
      vulnId: v.id,
      vulnTitle: v.title,
      vulnIcon: v.icon,
    }))
  );

  const difficulties = [
    "Beginner",
    "Intermediate",
    "Advanced",
    "Expert",
  ] as const;
  const categories = Array.from(new Set(allLabs.map((lab) => lab.vulnTitle)));

  const filtered = allLabs.filter((lab) => {
    const matchSearch =
      lab.title.toLowerCase().includes(search.toLowerCase()) ||
      lab.description.toLowerCase().includes(search.toLowerCase()) ||
      lab.vulnTitle.toLowerCase().includes(search.toLowerCase());
    const matchDiff =
      !selectedDifficulty || lab.difficulty === selectedDifficulty;
    const matchVuln = !selectedVuln || lab.vulnTitle === selectedVuln;
    return matchSearch && matchDiff && matchVuln;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 pb-20 lg:pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shrink-0">
          <FlaskConical size={20} className="text-kali-text-primary" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-kali-text-primary">
            Security Labs
          </h1>
          <p className="text-xs sm:text-sm text-kali-text-secondary">
            {allLabs.length} hands-on challenges
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-4">
        <Input
          icon={<Search size={16} />}
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm kiếm lab..."
          className="focus-visible:border-purple-500/50"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 sm:gap-4">
        {/* Category Dropdown */}
        <div className="w-full md:w-64">
          <select
            value={selectedVuln || ""}
            onChange={(e) => setSelectedVuln(e.target.value || null)}
            className="w-full appearance-none bg-kali-surface-hover border border-kali-border/50 rounded-xl px-4 py-3 text-sm text-kali-text-primary focus:outline-none focus:border-purple-500/50 hover:bg-kali-surface-hover/50 transition-colors"
          >
            <option value="">Tất cả lỗ hổng (Categories)</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Difficulty Filter */}
        <div className="flex-1 flex flex-wrap gap-2 items-center">
          <button
            onClick={() => setSelectedDifficulty(null)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              !selectedDifficulty
                ? "bg-purple-500/15 text-purple-400 border border-purple-500/30"
                : "bg-kali-surface-hover/50 text-kali-text-secondary border border-kali-border"
            }`}
          >
            Tất cả
          </button>
          {difficulties.map((diff) => (
            <button
              key={diff}
              onClick={() =>
                setSelectedDifficulty(selectedDifficulty === diff ? null : diff)
              }
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedDifficulty === diff
                  ? "bg-purple-500/15 text-purple-400 border border-purple-500/30"
                  : "bg-kali-surface-hover/50 text-kali-text-secondary border border-kali-border"
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Labs Grid/List */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
        {filtered.map((lab) => (
          <div
            key={lab.id}
            className="group/lab bg-kali-surface/80 backdrop-blur-sm border border-kali-border/50 rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/5"
          >
            <button
              onClick={() =>
                setExpandedLab(expandedLab === lab.id ? null : lab.id)
              }
              className="w-full flex items-center justify-between p-5 text-left hover:bg-kali-surface-hover/30 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <IconMapper
                  name={lab.vulnIcon as string}
                  size={24}
                  className="text-cyan-400 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-kali-text-primary group-hover/lab:text-cyan-400 transition-colors break-words">
                      {lab.title}
                    </h3>
                    {completedLabs.includes(lab.id) && (
                      <span className="w-fit text-[10px] text-green-400 border border-green-500/30 bg-green-500/10 px-1.5 py-0.5 rounded flex items-center gap-1 shrink-0">
                        <CheckCircle size={10} /> Done
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-kali-text-muted mt-0.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate({ type: "vuln-detail", id: lab.vulnId });
                      }}
                      className="text-cyan-400/60 hover:text-cyan-400"
                    >
                      {lab.vulnTitle}
                    </button>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-2 sm:ml-3">
                <DifficultyBadge difficulty={lab.difficulty} />
                {expandedLab === lab.id ? (
                  <ChevronUp size={16} className="text-kali-text-secondary" />
                ) : (
                  <ChevronDown size={16} className="text-kali-text-secondary" />
                )}
              </div>
            </button>

            {expandedLab === lab.id && (
              <div className="px-5 pb-6 border-t border-kali-border/10 pt-5 space-y-6 animate-fade-in">
                <p className="text-sm text-kali-text-secondary">{lab.description}</p>

                <div>
                  <h4 className="text-xs font-semibold text-kali-text-secondary uppercase tracking-wider mb-2">
                    Objective
                  </h4>
                  <p className="text-sm text-kali-text-secondary">{lab.objective}</p>
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate({ type: "vulnerable-lab", labId: lab.id });
                      }}
                      className="w-full bg-red-600/20 hover:bg-red-600/40 text-red-400 border border-red-500/30 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-900/20 text-sm sm:text-base"
                    >
                      <FlaskConical size={18} />
                      Open Interactive Lab Environment
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-kali-text-secondary uppercase tracking-wider mb-2">
                    Steps
                  </h4>
                  <ol className="space-y-1.5">
                    {lab.steps.map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-kali-text-secondary"
                      >
                        <span className="text-purple-400 font-mono text-xs mt-0.5 shrink-0">
                          {i + 1}.
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-kali-text-secondary uppercase tracking-wider mb-2">
                    Tools
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {lab.tools.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs px-2 py-1 bg-kali-surface-hover/50 text-kali-text-secondary rounded-md border border-kali-border/50"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <button
                    onClick={() =>
                      setShowHints((p) => ({ ...p, [lab.id]: !p[lab.id] }))
                    }
                    className="flex items-center gap-2 text-xs text-yellow-400 hover:text-yellow-300 transition-colors"
                  >
                    <Lightbulb size={14} />
                    {showHints[lab.id] ? "Ẩn gợi ý" : "Hiện gợi ý"}
                  </button>
                  {showHints[lab.id] && (
                    <ul className="mt-2 space-y-1.5">
                      {lab.hints.map((hint, i) => (
                        <li
                          key={i}
                          className="text-sm text-yellow-300/80 bg-yellow-500/5 px-3 py-2 rounded-lg border border-yellow-500/10"
                        >
                          Hint {i + 1}: {hint}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <button
                    onClick={() =>
                      setShowSolution((p) => ({ ...p, [lab.id]: !p[lab.id] }))
                    }
                    className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 transition-colors"
                  >
                    <Eye size={14} />
                    {showSolution[lab.id]
                      ? "Ẩn Solution"
                      : "Xem Solution (Spoiler!)"}
                  </button>
                  {showSolution[lab.id] && (
                    <div className="mt-2">
                      <CodeBlock
                        code={lab.solution}
                        variant="exploit"
                        title="Solution"
                      />
                    </div>
                  )}
                </div>

                {!completedLabs.includes(lab.id) && (
                  <div className="pt-4 mt-2 border-t border-kali-border/50">
                    <button
                      onClick={(e) => handleLabComplete(lab.id, e)}
                      className="w-full flex justify-center items-center gap-2 text-sm text-kali-text-secondary hover:text-green-400 bg-kali-surface-hover/50 hover:bg-green-500/10 py-2 rounded-lg border border-kali-border hover:border-green-500/30 transition-all"
                    >
                      <CheckCircle size={16} /> Đánh dấu đã hoàn thành Lab này
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-kali-text-muted">
          <FlaskConical size={32} className="mx-auto mb-3 opacity-50" />
          <p>Không tìm thấy lab nào phù hợp.</p>
        </div>
      )}
    </div>
  );
}
