interface SeverityBadgeProps {
  severity: "Critical" | "High" | "Medium" | "Low" | "Info";
  size?: "sm" | "md";
}

export function SeverityBadge({ severity, size = "sm" }: SeverityBadgeProps) {
  const colors = {
    Critical: "bg-red-500/15 text-red-400 border-red-500/30",
    High: "bg-orange-500/15 text-orange-400 border-orange-500/30",
    Medium: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    Low: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    Info: "bg-kali-surface-hover/15 text-kali-text-secondary border-kali-border/30",
  };

  const sizeClasses =
    size === "sm" ? "text-[10px] px-2 py-0.5" : "text-xs px-3 py-1";

  return (
    <span
      className={`inline-flex items-center font-semibold uppercase tracking-wider rounded-full border ${colors[severity]} ${sizeClasses}`}
    >
      {severity}
    </span>
  );
}

interface DifficultyBadgeProps {
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
}

export function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  const colors = {
    Beginner: "bg-green-500/15 text-green-400 border-green-500/30",
    Intermediate: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    Advanced: "bg-orange-500/15 text-orange-400 border-orange-500/30",
    Expert: "bg-red-500/15 text-red-400 border-red-500/30",
  };

  return (
    <span
      className={`inline-flex items-center text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${colors[difficulty]}`}
    >
      {difficulty}
    </span>
  );
}
