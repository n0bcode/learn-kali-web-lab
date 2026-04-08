import { Map, ChevronRight, Wrench } from "lucide-react";
import type { PageType } from "../App";
import { methodologies, kaliTools } from "../data/vulnerabilities";

interface Props {
  navigate: (page: PageType) => void;
}

const phaseColors = [
  "from-blue-500 to-cyan-500",
  "from-cyan-500 to-teal-500",
  "from-orange-500 to-red-500",
  "from-red-500 to-pink-500",
  "from-green-500 to-emerald-500",
];

const phaseBorderColors = [
  "border-blue-500/30",
  "border-cyan-500/30",
  "border-orange-500/30",
  "border-red-500/30",
  "border-green-500/30",
];

const phaseTextColors = [
  "text-blue-400",
  "text-cyan-400",
  "text-orange-400",
  "text-red-400",
  "text-green-400",
];

export function MethodologyPage({ navigate }: Props) {
  const methodology = methodologies[0];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-12 max-w-5xl pb-20 lg:pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.3)]">
          <Map size={20} className="text-kali-text-primary" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-kali-text-primary tracking-tight">
            {methodology.name}
          </h1>
          <p className="text-xs sm:text-sm text-kali-text-secondary font-medium">
            {methodology.phases.length} phases of excellence
          </p>
        </div>
      </div>

      <p className="text-kali-text-secondary leading-relaxed max-w-3xl border-l-2 border-amber-500/30 pl-4 py-1 italic">
        Quy trình kiểm thử thâm nhập web theo tiêu chuẩn ngành. Mỗi phase có mục
        tiêu, công cụ và nhiệm vụ cụ thể. Follow từng bước để thực hiện pentest
        chuyên nghiệp.
      </p>

      {/* Timeline */}
      <div className="relative space-y-8">
        {/* Vertical line with gradient glow */}
        <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/50 via-orange-500/50 to-green-500/50 shadow-[0_0_10px_rgba(59,130,246,0.2)]" />

        {methodology.phases.map((phase, idx) => (
          <div key={idx} className="relative pl-10 sm:pl-16 group">
            {/* Circle on timeline with dynamic glow */}
            <div
              className={`absolute left-1.5 sm:left-3.5 top-5 w-5 h-5 rounded-full bg-gradient-to-br ${phaseColors[idx]} ring-4 ring-[#0a0e1a] z-10 transition-all duration-500 group-hover:scale-125 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]`}
            />

            <div
              className={`bg-kali-surface/60 backdrop-blur-md border ${phaseBorderColors[idx]} rounded-2xl p-5 sm:p-10 hover:bg-kali-surface/90 transition-all duration-300 hover:shadow-2xl hover:shadow-current/5 border-l-4`}
            >
              <div className="mb-6">
                <span
                  className={`text-[10px] tracking-[0.4em] font-black uppercase ${phaseTextColors[idx]} mb-2 block opacity-60`}
                >
                  Phase 0{idx + 1}
                </span>
                <h3 className="text-xl sm:text-3xl font-black text-kali-text-primary group-hover:text-cyan-400 transition-colors tracking-tight">
                  {phase.phase}
                </h3>
              </div>

              <p className="text-kali-text-secondary leading-relaxed max-w-2xl mb-8 text-sm sm:text-base">
                {phase.description}
              </p>

              {/* Tasks Grid */}
              <div className="mb-10">
                <h4 className="text-[10px] font-bold text-kali-text-muted uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                  <span className="w-8 h-[1px] bg-kali-surface" />
                  Key Objectives
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  {phase.tasks.map((task, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 text-sm text-kali-text-secondary group/task"
                    >
                      <div
                        className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-current ${phaseTextColors[idx]} opacity-30 group-hover/task:opacity-100 group-hover/task:scale-125 transition-all`}
                      />
                      <span className="leading-relaxed group-hover/task:text-kali-text-primary transition-colors">
                        {task}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools Section */}
              <div className="pt-6 border-t border-kali-border/50">
                <h4 className="text-[10px] font-bold text-kali-text-muted uppercase tracking-[0.2em] mb-4">
                  Recommended Toolkit
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {phase.tools.map((toolName) => {
                    const exists = kaliTools.find((t) => t.name === toolName);
                    return exists ? (
                      <button
                        key={toolName}
                        onClick={() =>
                          navigate({ type: "tool-detail", id: toolName.toLowerCase().replace(/[\s_]+/g, "-") })
                        }
                        className="flex items-center gap-2 text-xs px-4 py-2 bg-cyan-500/5 text-cyan-400 rounded-xl border border-cyan-500/20 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 shadow-lg shadow-cyan-950/20"
                      >
                        <Wrench size={12} /> {toolName}
                      </button>
                    ) : (
                      <span
                        key={toolName}
                        className="text-xs px-4 py-2 bg-kali-surface-hover/50 text-kali-text-muted rounded-xl border border-kali-border/50"
                      >
                        {toolName}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Kill Chain Framework - Premium Look */}
      <div className="bg-gradient-to-br from-[#0d1221] to-[#0a0e1a] border border-kali-border/50 rounded-3xl p-6 sm:p-12 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl font-black text-kali-text-primary tracking-tight mb-2">
                Cyber Kill Chain® Framework
              </h2>
              <p className="text-xs text-kali-text-muted uppercase tracking-widest">
                Enhanced Visibility into Attack Lifecycles
              </p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-kali-surface-hover/80 backdrop-blur-sm border border-kali-border rounded-2xl">
              <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              <span className="text-[10px] font-bold text-kali-text-secondary">
                Industry Standard
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 items-stretch">
            {[
              {
                name: "Reconnaissance",
                color:
                  "bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-blue-500/5",
              },
              {
                name: "Weaponization",
                color:
                  "bg-cyan-500/10 text-cyan-400 border-cyan-500/20 shadow-cyan-500/5",
              },
              {
                name: "Delivery",
                color:
                  "bg-teal-500/10 text-teal-400 border-teal-500/20 shadow-teal-500/5",
              },
              {
                name: "Exploitation",
                color:
                  "bg-orange-500/10 text-orange-400 border-orange-500/20 shadow-orange-500/5",
              },
              {
                name: "Installation",
                color:
                  "bg-red-500/10 text-red-400 border-red-500/20 shadow-red-500/5",
              },
              {
                name: "C2",
                color:
                  "bg-pink-500/10 text-pink-400 border-pink-500/20 shadow-pink-500/5",
              },
              {
                name: "Actions on Obj.",
                color:
                  "bg-purple-500/10 text-purple-400 border-purple-500/20 shadow-purple-500/5",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="flex-1 flex flex-col lg:flex-row items-center gap-2 group/step"
              >
                <div
                  className={`w-full text-center lg:text-left text-[11px] font-black px-4 py-4 rounded-2xl border ${step.color} transition-all duration-300 group-hover/step:translate-y-[-4px] group-hover/step:shadow-xl group-hover/step:bg-opacity-20 flex items-center justify-center lg:justify-start gap-3`}
                >
                  <span className="opacity-40 text-[9px] font-mono">
                    0{i + 1}
                  </span>
                  {step.name}
                </div>
                {i < 6 && (
                  <ChevronRight
                    size={16}
                    className="text-gray-800 transform rotate-90 lg:rotate-0 opacity-50 group-hover/step:translate-x-1 transition-transform"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MITRE ATT&CK Matrix */}
      <div className="bg-kali-surface/40 border border-kali-border/30 rounded-3xl p-6 sm:p-12">
        <div className="flex flex-col sm:flex-row items-baseline justify-between gap-4 mb-12">
          <h2 className="text-xl font-black text-kali-text-primary tracking-tight">
            Tactics & Techniques Matrix
          </h2>
          <span className="text-[10px] font-bold text-cyan-500 px-3 py-1 bg-cyan-500/10 rounded-full border border-cyan-500/20">
            MITRE ATT&CK® v14
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              tactic: "Initial Access",
              techniques: [
                "Exploit Public-Facing App",
                "Phishing",
                "Valid Accounts",
              ],
            },
            {
              tactic: "Execution",
              techniques: ["Command Injection", "SSTI", "Web Shell"],
            },
            {
              tactic: "Persistence",
              techniques: [
                "Web Shell",
                "Account Manipulation",
                "Internal Image",
              ],
            },
            {
              tactic: "Credential Access",
              techniques: ["Brute Force", "Input Capture", "Session Cookies"],
            },
            {
              tactic: "Lateral Movement",
              techniques: [
                "Internal Spearphishing",
                "Remote Services",
                "Shared Content",
              ],
            },
            {
              tactic: "Exfiltration",
              techniques: [
                "Exfiltration Over Web",
                "Data Repositories",
                "Auto-Exfil",
              ],
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-kali-base/80 border border-kali-border/50 rounded-2xl p-6 hover:border-cyan-500/20 transition-all group/matrix"
            >
              <h4 className="text-xs font-black text-cyan-400 mb-4 uppercase tracking-[0.2em]">
                {item.tactic}
              </h4>
              <ul className="space-y-3">
                {item.techniques.map((tech, j) => (
                  <li
                    key={j}
                    className="text-[11px] text-kali-text-muted flex items-center gap-3 group-hover/matrix:text-kali-text-secondary transition-colors"
                  >
                    <div className="w-1 h-1 bg-kali-surface rounded-full group-hover/matrix:bg-cyan-500 transition-colors" />
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
