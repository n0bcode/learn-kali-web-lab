import {
  Shield,
  Bug,
  Wrench,
  FlaskConical,
  Map,
  AlertTriangle,
  ExternalLink,
  Zap,
  Target,
  BookOpen,
  Trophy,
} from "lucide-react";
import type { PageType } from "../App";
import { IconMapper } from "../components/IconMapper";
import {
  vulnModules,
  kaliTools,
  owaspTop10_2021,
} from "../data/vulnerabilities";
import { SeverityBadge } from "../components/SeverityBadge";
import { getProgress } from "../utils/progress";
import { getToolsProgress } from "../utils/storage";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

interface DashboardProps {
  navigate: (page: PageType) => void;
}

export function Dashboard({ navigate }: DashboardProps) {
  const progress = getProgress();
  const newToolsProgress = getToolsProgress();
  const totalLabs = vulnModules.reduce((acc, m) => acc + m.labs.length, 0);
  const toolCategories = [...new Set(kaliTools.map((t) => t.category))];

  // Removed useEffect for getProgress and getToolsProgress

  const totalMasteredTools =
    (progress?.completedTools.length || 0) +
    (newToolsProgress?.mastered.length || 0);
  const totalToolsCount = kaliTools.length; // Accurate DB size

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 pb-20 lg:pb-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-500/10 via-blue-600/10 to-purple-600/10 border border-cyan-500/20 p-6 sm:p-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 shrink-0">
              <Shield size={24} className="text-kali-text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent break-words">
                Kali Web Lab
              </h1>
              <p className="text-kali-text-secondary text-xs sm:text-sm">
                Interactive Security Learning Platform
              </p>
            </div>
          </div>
          <p className="text-kali-text-secondary max-w-2xl leading-relaxed text-sm sm:text-base">
            Nền tảng học tập bảo mật web tương tác. Khám phá các lỗ hổng phổ
            biến, thực hành với labs, và làm chủ các công cụ trong Kali Linux.
            Từ cơ bản đến nâng cao — tất cả trong môi trường an toàn.
          </p>
          <div className="flex flex-wrap gap-2 sm:gap-3 mt-6">
            <Button
              variant="primary"
              onClick={() => navigate({ type: "vuln-detail", id: "sqli" })}
            >
              <Zap size={14} className="mr-2" /> Bắt đầu học
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate({ type: "tools" })}
            >
              <Wrench size={14} className="mr-2" /> Khám phá Tools
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate({ type: "methodology" })}
            >
              <Map size={14} className="mr-2" /> Methodology
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            icon: Bug,
            label: "Vulnerabilities",
            value: vulnModules.length,
            completed: progress?.completedModules.length || 0,
            color: "text-red-400",
            bg: "bg-red-500/10 border-red-500/20",
          },
          {
            icon: Wrench,
            label: "Kali Tools",
            value: totalToolsCount,
            completed: totalMasteredTools,
            color: "text-cyan-400",
            bg: "bg-cyan-500/10 border-cyan-500/20",
          },
          {
            icon: FlaskConical,
            label: "Labs",
            value: totalLabs,
            completed: progress?.completedLabs.length || 0,
            color: "text-purple-400",
            bg: "bg-purple-500/10 border-purple-500/20",
          },
          {
            icon: Target,
            label: "Categories",
            value: toolCategories.length,
            completed: 0,
            showProgress: false,
            color: "text-yellow-400",
            bg: "bg-yellow-500/10 border-yellow-500/20",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`rounded-xl border p-4 ${stat.bg} relative overflow-hidden group`}
          >
            <stat.icon size={20} className={stat.color} />
            <p className="text-2xl font-bold mt-2 text-kali-text-primary">
              {stat.showProgress === false
                ? stat.value
                : `${stat.completed}/${stat.value}`}
            </p>
            <p className="text-xs text-kali-text-secondary mt-1">
              {stat.label}
            </p>
            {stat.showProgress !== false && stat.value > 0 && (
              <div className="absolute bottom-0 left-0 h-1 bg-white/10 w-full">
                <div
                  className={`h-full ${stat.color.replace("text", "bg")} transition-all duration-1000`}
                  style={{ width: `${(stat.completed / stat.value) * 100}%` }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Gamification Badge */}
      {progress &&
        (progress.completedLabs.length > 0 || totalMasteredTools > 0) && (
          <div className="bg-gradient-to-r from-yellow-500/10 to-transparent border border-yellow-500/20 rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
              <Trophy size={20} className="text-yellow-400" />
            </div>
            <div>
              <h3 className="text-yellow-400 font-bold text-sm">Keep it up!</h3>
              <p className="text-xs text-kali-text-secondary">
                Bạn đã hoàn thành {totalMasteredTools} tools và{" "}
                {progress.completedLabs.length} labs. Tiến trình của bạn đang
                được theo dõi!
              </p>
            </div>
          </div>
        )}

      {/* OWASP Top 10 */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle size={20} className="text-orange-400" />
          <h2 className="text-lg font-bold text-kali-text-primary">
            OWASP Top 10 (2021)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          {owaspTop10_2021.map((item) => (
            <Card
              key={item.id}
              className="group hover:border-cyan-500/30 transition-all p-0 flex flex-col"
            >
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="info">#{item.rank}</Badge>
                  <span className="text-[10px] text-kali-text-muted font-mono">
                    {item.id}
                  </span>
                </div>
                <CardTitle className="text-sm text-kali-text-primary leading-snug">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 mt-auto">
                {item.relatedModules.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {item.relatedModules.map((modId) => {
                      const mod = vulnModules.find((m) => m.id === modId);
                      return mod ? (
                        <button
                          key={modId}
                          onClick={() =>
                            navigate({ type: "vuln-detail", id: modId })
                          }
                          className="text-[10px] px-2 py-0.5 bg-cyan-500/10 text-cyan-400 rounded-full hover:bg-cyan-500/20 transition-colors"
                        >
                          <IconMapper
                            name={mod.icon}
                            size={12}
                            className="inline mr-1"
                          />{" "}
                          {mod.title.split("(")[0].trim()}
                        </button>
                      ) : null;
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Vulnerability Modules Grid */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Bug size={20} className="text-red-400" />
          <h2 className="text-lg font-bold text-kali-text-primary">
            Vulnerability Modules
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {vulnModules.map((vuln) => (
            <Card
              key={vuln.id}
              className="group hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5 transition-all p-0 flex flex-col cursor-pointer"
              onClick={() => navigate({ type: "vuln-detail", id: vuln.id })}
            >
              <CardHeader className="p-5 pb-3">
                <div className="flex items-start justify-between mb-3">
                  <IconMapper
                    name={vuln.icon}
                    size={28}
                    className="text-cyan-400"
                  />
                  <SeverityBadge severity={vuln.severity} />
                </div>
                <CardTitle className="text-sm text-kali-text-primary group-hover:text-cyan-400 transition-colors mb-1">
                  {vuln.title}
                </CardTitle>
                <p className="text-[10px] text-kali-text-muted font-mono mb-2">
                  {vuln.owaspRef}
                </p>
                <CardDescription className="text-xs line-clamp-2 leading-relaxed">
                  {vuln.description}
                </CardDescription>
              </CardHeader>
              <CardFooter className="p-5 pt-3 mt-auto border-t border-kali-border">
                <div className="flex items-center gap-2 w-full">
                  <span className="text-[10px] text-kali-text-muted">
                    {vuln.examples.length} examples
                  </span>
                  <span className="text-gray-700">•</span>
                  <span className="text-[10px] text-kali-text-muted">
                    {vuln.labs.length} labs
                  </span>
                  <ExternalLink
                    size={12}
                    className="text-kali-text-muted ml-auto group-hover:text-cyan-400 transition-colors"
                  />
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Start - Tools by Category */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <BookOpen size={20} className="text-green-400" />
          <h2 className="text-lg font-bold text-kali-text-primary">
            Kali Tools by Category
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {toolCategories.map((cat) => {
            const tools = kaliTools.filter((t) => t.category === cat);
            return (
              <Card key={cat} className="p-0 flex flex-col">
                <CardHeader className="p-5 pb-3">
                  <CardTitle className="text-sm text-cyan-400">{cat}</CardTitle>
                </CardHeader>
                <CardContent className="p-5 pt-0">
                  <div className="space-y-2">
                    {tools.map((tool) => (
                      <button
                        key={tool.name}
                        onClick={() =>
                          navigate({ type: "tool-detail", id: tool.name })
                        }
                        className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-kali-surface-hover hover:bg-kali-border/50 border border-transparent hover:border-cyan-500/30 text-sm text-kali-text-secondary hover:text-cyan-400 transition-all"
                      >
                        <span className="font-mono text-xs">{tool.name}</span>
                        <ExternalLink
                          size={12}
                          className="text-kali-text-muted"
                        />
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
