import { useState } from "react";
import { Search, BookOpen, PlayCircle, CheckCircle2, Clock } from "lucide-react";

export interface StudentSubjectItem {
  id: string;
  code: string;
  name: string;
  teacher: string;
  category: "Core" | "Science" | "Technical";
  completedTopics: number;
  totalTopics: number;
  caScore: string;
  lastTestScore: string;
}

interface StudentSubjectCatalogProps {
  subjects: StudentSubjectItem[];
  selectedSubjectId: string;
  onSelectSubject: (subjectId: string) => void;
  onStartSelfTest: (subjectId: string) => void;
}

const CATEGORIES: Array<"All" | "Core" | "Science" | "Technical"> = [
  "All",
  "Core",
  "Science",
  "Technical",
];

export default function StudentSubjectCatalog({
  subjects,
  selectedSubjectId,
  onSelectSubject,
  onStartSelfTest,
}: StudentSubjectCatalogProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | "Core" | "Science" | "Technical">("All");

  const filtered = subjects.filter((item) => {
    const matchesCat = category === "All" || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.teacher.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-5">
      <div className="flex items-center gap-2 rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-sm text-[#757575]">
        <Search className="h-4 w-4 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search subjects, codes, or teachers..."
          className="w-full bg-transparent text-xs text-[#2D2D2D] outline-none placeholder:text-[#757575]"
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                active
                  ? "bg-[#F0E5FC] text-[#3F01AD]"
                  : "bg-[#F8F9FC] text-[#615E83] hover:text-[#2D2D2D]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-3 space-y-2.5">
        {filtered.map((subj) => {
          const isSelected = subj.id === selectedSubjectId;
          const pct = Math.round((subj.completedTopics / Math.max(subj.totalTopics, 1)) * 100);

          return (
            <div
              key={subj.id}
              onClick={() => onSelectSubject(subj.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onSelectSubject(subj.id);
              }}
              className={`cursor-pointer rounded-lg border p-3.5 transition ${
                isSelected
                  ? "border-[#BD4FFC]/50 bg-[#F5EEFF]"
                  : "border-[#E5E5EF] bg-white hover:bg-[#F8F9FC]"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded bg-[#EBF1FF] px-1.5 py-0.5 text-[10px] font-semibold text-[#615E83]">
                        {subj.code}
                      </span>
                      <span className="text-[10px] font-medium text-[#757575]">
                        {subj.category}
                      </span>
                    </div>
                    <h3 className="mt-0.5 text-sm font-bold text-[#2D2D2D]">{subj.name}</h3>
                    <p className="text-xs text-[#757575]">{subj.teacher}</p>
                  </div>
                </div>

                <span className="rounded bg-white px-2 py-1 text-[11px] font-bold text-[#3F01AD] shadow-2xs">
                  CA: {subj.caScore}
                </span>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-[11px] text-[#615E83]">
                  <span>
                    Syllabus: {subj.completedTopics}/{subj.totalTopics} topics ({pct}%)
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#2D2D2D]">
                    <CheckCircle2 className="h-3 w-3 text-[#2E7D32]" />
                    Quiz: {subj.lastTestScore}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E5EF]">
                  <div
                    className="h-full rounded-full bg-[#BD4FFC]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[#E5E5EF]/80 pt-2.5">
                <span className="inline-flex items-center gap-1 text-[11px] text-[#757575]">
                  <Clock className="h-3 w-3" />
                  Practice Quiz Ready
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartSelfTest(subj.id);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#BD4FFC] px-3 py-1.5 text-[11px] font-semibold text-white hover:opacity-95"
                >
                  <PlayCircle className="h-3.5 w-3.5" />
                  Practice Quiz
                </button>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <p className="py-6 text-center text-xs text-[#757575]">
            No subjects match your current filter.
          </p>
        )}
      </div>
    </div>
  );
}