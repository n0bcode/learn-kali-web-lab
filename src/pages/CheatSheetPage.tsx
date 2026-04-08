import { useState } from "react";
import { FileText, Search } from "lucide-react";
import type { PageType } from "../App";
import { IconMapper } from "../components/IconMapper";
import { cheatSheets } from "../data/cheatSheets";
import { CheatSheetCommandCard } from "../components/CheatSheetCommandCard";

interface Props {
  navigate: (page: PageType) => void;
}

export function CheatSheetPage({ navigate }: Props) {
  void navigate;
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filtered = cheatSheets.filter((cs) => {
    if (selectedCategory && cs.category !== selectedCategory) return false;
    if (!search) return true;
    const s = search.toLowerCase();
    return (
      cs.category.toLowerCase().includes(s) ||
      cs.items.some(
        (item) =>
          item.title.toLowerCase().includes(s) ||
          item.content.toLowerCase().includes(s)
      )
    );
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 pb-20 lg:pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shrink-0">
          <FileText size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            Cheat Sheets
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            Quick reference cho pentesting
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm kiếm payload, command..."
          className="w-full pl-10 pr-4 py-3 bg-[#111827] border border-gray-800/50 rounded-xl text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-green-500/50"
        />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            !selectedCategory
              ? "bg-green-500/15 text-green-400 border border-green-500/30"
              : "bg-gray-800/50 text-gray-400 border border-gray-700"
          }`}
        >
          Tất cả
        </button>
        {cheatSheets.map((cs) => (
          <button
            key={cs.category}
            onClick={() =>
              setSelectedCategory(
                selectedCategory === cs.category ? null : cs.category
              )
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              selectedCategory === cs.category
                ? "bg-green-500/15 text-green-400 border border-green-500/30"
                : "bg-gray-800/50 text-gray-400 border border-gray-700"
            }`}
          >
            <span className="flex items-center gap-1">
              <IconMapper name={cs.icon} size={16} /> {cs.category}
            </span>
          </button>
        ))}
      </div>

      {/* Cheat Sheet Cards */}
      <div className="space-y-6">
        {filtered.map((cs) => (
          <div key={cs.category}>
            <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
              <IconMapper name={cs.icon} size={24} className="text-green-400" />{" "}
              {cs.category}
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {cs.items.map((item, idx) => (
                <CheatSheetCommandCard
                  key={idx}
                  itemId={`${cs.category}-${idx}`}
                  title={item.title}
                  content={item.content}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <FileText size={32} className="mx-auto mb-3 opacity-50" />
          <p>Không tìm thấy kết quả phù hợp.</p>
        </div>
      )}
    </div>
  );
}
