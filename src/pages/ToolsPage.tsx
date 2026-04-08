import { useState } from "react";
import { Wrench, Search, ExternalLink } from "lucide-react";
import type { PageType } from "../App";
import { IconMapper } from "../components/IconMapper";
import { kaliTools } from "../data/vulnerabilities";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";

interface Props {
  navigate: (page: PageType) => void;
}

export function ToolsPage({ navigate }: Props) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [...new Set(kaliTools.map((t) => t.category))];

  const filtered = kaliTools.filter((tool) => {
    const matchSearch =
      tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = !selectedCategory || tool.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const categoryIcons: Record<string, string> = {
    "Information Gathering": "Search",
    "Vulnerability Analysis": "Bug",
    "Web Application Analysis": "Globe",
    Exploitation: "Flame",
    "Password Attacks": "Key",
    "Sniffing & Spoofing": "Wifi",
    "Post Exploitation": "Rocket",
    "Wireless Attacks": "Radio",
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 pb-20 lg:pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shrink-0">
          <Wrench size={20} className="text-kali-text-primary" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-kali-text-primary">
            Kali Linux Tools
          </h1>
          <p className="text-xs sm:text-sm text-kali-text-secondary">
            {kaliTools.length} tools across {categories.length} categories
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Input
          type="text"
          icon={<Search size={16} />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm kiếm tool... (Nmap, SQLMap, Burp...)"
        />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            !selectedCategory
              ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30"
              : "bg-kali-surface border border-kali-border text-kali-text-secondary hover:border-kali-border hover:bg-kali-surface-hover"
          }`}
        >
          Tất cả
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() =>
              setSelectedCategory(selectedCategory === cat ? null : cat)
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              selectedCategory === cat
                ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30"
                : "bg-kali-surface border border-kali-border text-kali-text-secondary hover:border-kali-border hover:bg-kali-surface-hover"
            }`}
          >
            <span className="flex items-center gap-2">
              <IconMapper name={categoryIcons[cat] || "Wrench"} size={16} />{" "}
              {cat}
            </span>
          </button>
        ))}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((tool) => (
          <Card
            key={tool.name}
            onClick={() => navigate({ type: "tool-detail", id: tool.id })}
            className="group cursor-pointer hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5 transition-all p-0 flex flex-col"
          >
            <CardContent className="p-5 flex flex-col h-full">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold font-mono text-kali-text-primary group-hover:text-cyan-400 transition-colors">
                  {tool.name}
                </h3>
                <ExternalLink
                  size={14}
                  className="text-kali-text-muted group-hover:text-cyan-400 transition-colors shrink-0"
                />
              </div>

              <div className="mb-3">
                <Badge
                  variant="outline"
                  className="gap-1 bg-kali-surface text-kali-text-secondary border-kali-border"
                >
                  <IconMapper
                    name={categoryIcons[tool.category] || "Wrench"}
                    size={12}
                  />{" "}
                  {tool.category}
                </Badge>
              </div>

              <p className="text-xs text-kali-text-secondary line-clamp-2 leading-relaxed flex-1">
                {tool.description}
              </p>
              <div className="mt-3 pt-3 border-t border-kali-border">
                <code className="text-[10px] text-cyan-400/60 font-mono">
                  {(
                    tool.usage ||
                    tool.commands?.[0] ||
                    "No command examples"
                  ).slice(0, 50)}
                  ...
                </code>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-kali-text-muted">
          <Search size={32} className="mx-auto mb-3 opacity-50" />
          <p>Không tìm thấy tool nào phù hợp.</p>
        </div>
      )}
    </div>
  );
}
