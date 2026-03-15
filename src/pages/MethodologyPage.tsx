import { Map, ChevronRight, Wrench } from 'lucide-react';
import type { PageType } from '../App';
import { methodologies, kaliTools } from '../data/vulnerabilities';

interface Props {
  navigate: (page: PageType) => void;
}

const phaseColors = [
  'from-blue-500 to-cyan-500',
  'from-cyan-500 to-teal-500',
  'from-orange-500 to-red-500',
  'from-red-500 to-pink-500',
  'from-green-500 to-emerald-500',
];

const phaseBorderColors = [
  'border-blue-500/30',
  'border-cyan-500/30',
  'border-orange-500/30',
  'border-red-500/30',
  'border-green-500/30',
];

const phaseTextColors = [
  'text-blue-400',
  'text-cyan-400',
  'text-orange-400',
  'text-red-400',
  'text-green-400',
];

export function MethodologyPage({ navigate }: Props) {
  const methodology = methodologies[0];

  return (
    <div className="p-6 lg:p-8 space-y-8 max-w-5xl">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
          <Map size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">{methodology.name}</h1>
          <p className="text-sm text-gray-400">{methodology.phases.length} phases</p>
        </div>
      </div>

      <p className="text-gray-300 leading-relaxed">
        Quy trình kiểm thử thâm nhập web theo tiêu chuẩn ngành. Mỗi phase có mục tiêu, công cụ và
        nhiệm vụ cụ thể. Follow từng bước để thực hiện pentest chuyên nghiệp.
      </p>

      {/* Timeline */}
      <div className="relative space-y-6">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/50 via-orange-500/50 to-green-500/50" />

        {methodology.phases.map((phase, idx) => (
          <div key={idx} className="relative pl-16">
            {/* Circle on timeline */}
            <div className={`absolute left-3.5 top-5 w-5 h-5 rounded-full bg-gradient-to-br ${phaseColors[idx]} ring-4 ring-[#0a0e1a] z-10`} />

            <div className={`bg-[#111827] border ${phaseBorderColors[idx]} rounded-xl p-6`}>
              <div className="flex items-center gap-3 mb-4">
                <span className={`text-lg font-bold font-mono ${phaseTextColors[idx]}`}>
                  {phase.phase}
                </span>
              </div>
              <p className="text-sm text-gray-300 mb-4">{phase.description}</p>

              {/* Tasks */}
              <div className="mb-4">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">📋 Nhiệm vụ</h4>
                <ul className="space-y-1.5">
                  {phase.tasks.map((task, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <ChevronRight size={14} className={`${phaseTextColors[idx]} mt-0.5 shrink-0`} />
                      {task}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools */}
              <div>
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">🛠 Tools</h4>
                <div className="flex flex-wrap gap-2">
                  {phase.tools.map((toolName) => {
                    const exists = kaliTools.find((t) => t.name === toolName);
                    return exists ? (
                      <button
                        key={toolName}
                        onClick={() => navigate({ type: 'tool-detail', name: toolName })}
                        className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-cyan-500/10 text-cyan-400 rounded-lg border border-cyan-500/20 hover:bg-cyan-500/20 transition-all"
                      >
                        <Wrench size={12} /> {toolName}
                      </button>
                    ) : (
                      <span
                        key={toolName}
                        className="text-xs px-3 py-1.5 bg-gray-800/50 text-gray-400 rounded-lg border border-gray-700/50"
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

      {/* Kill Chain Visual */}
      <div className="bg-[#111827] border border-gray-800/50 rounded-xl p-6">
        <h2 className="text-lg font-bold text-white mb-4">🔗 Cyber Kill Chain Overview</h2>
        <div className="flex flex-wrap gap-2 items-center">
          {[
            { name: 'Reconnaissance', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
            { name: 'Weaponization', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
            { name: 'Delivery', color: 'bg-teal-500/20 text-teal-400 border-teal-500/30' },
            { name: 'Exploitation', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
            { name: 'Installation', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
            { name: 'C2', color: 'bg-pink-500/20 text-pink-400 border-pink-500/30' },
            { name: 'Actions on Obj.', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className={`text-xs font-semibold px-3 py-1.5 rounded-lg border ${step.color}`}>
                {step.name}
              </span>
              {i < 6 && <ChevronRight size={14} className="text-gray-600" />}
            </div>
          ))}
        </div>
      </div>

      {/* MITRE ATT&CK Reference */}
      <div className="bg-[#111827] border border-gray-800/50 rounded-xl p-6">
        <h2 className="text-lg font-bold text-white mb-4">📊 Common Web Attack Techniques (MITRE ATT&CK)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { tactic: 'Initial Access', techniques: ['Exploit Public-Facing App', 'Phishing', 'Valid Accounts'] },
            { tactic: 'Execution', techniques: ['Command Injection', 'Server-Side Template Injection', 'Web Shell'] },
            { tactic: 'Persistence', techniques: ['Web Shell', 'Account Manipulation', 'Implant Internal Image'] },
            { tactic: 'Credential Access', techniques: ['Brute Force', 'Input Capture', 'Steal Web Session Cookie'] },
            { tactic: 'Lateral Movement', techniques: ['Internal Spearphishing', 'Remote Services', 'Taint Shared Content'] },
            { tactic: 'Exfiltration', techniques: ['Exfiltration Over Web Service', 'Data from Info Repositories', 'Automated Exfiltration'] },
          ].map((item, i) => (
            <div key={i} className="bg-gray-800/30 rounded-lg p-4">
              <h4 className="text-sm font-bold text-cyan-400 mb-2">{item.tactic}</h4>
              <ul className="space-y-1">
                {item.techniques.map((tech, j) => (
                  <li key={j} className="text-xs text-gray-400">• {tech}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
