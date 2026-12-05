import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Download,
  Search,
  BookOpen,
  Video,
  Eye,
  X,
} from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import StudentProfileBanner from "../../components/student/StudentProfileBanner.tsx";
import StudentGovernanceFooter from "../../components/student/StudentGovernanceFooter.tsx";
import {
  useStudentPortal,
  TEACHER_MODULES,
  ALL_SUBJECTS,
  type TeacherModuleItem,
} from "../../context/StudentContext.tsx";

const MODULE_TYPES: Array<"All" | TeacherModuleItem["type"]> = [
  "All",
  "Textbook",
  "Lecture Note",
  "Lab Manual",
  "Past Questions",
];

export default function StudentModules() {
  const toast = useToast();
  const { registeredIds, registeredSubjects } = useStudentPortal();
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<"All" | TeacherModuleItem["type"]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewModule, setPreviewModule] = useState<TeacherModuleItem | null>(null);

  const availableModules = TEACHER_MODULES.filter((mod) =>
    registeredIds.includes(mod.subjectId)
  ).map((mod) => ({
    ...mod,
    subject: ALL_SUBJECTS.find((s) => s.id === mod.subjectId),
  }));

  const filteredModules = availableModules.filter((mod) => {
    const matchesSubject =
      selectedSubjectFilter === "all" || mod.subjectId === selectedSubjectFilter;
    const matchesType = selectedType === "All" || mod.type === selectedType;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      mod.title.toLowerCase().includes(q) ||
      mod.uploadedBy.toLowerCase().includes(q) ||
      (mod.subject?.name.toLowerCase().includes(q) ?? false);
    return matchesSubject && matchesType && matchesQuery;
  });

  const handleDownload = (mod: (typeof availableModules)[number]) => {
    toast(`Downloading "${mod.title}" (${mod.fileSize})`);
  };

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Student Portal", to: "/student" },
          { label: "Modules & Textbooks" },
        ]}
      />

      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            Modules, Textbooks &amp; Study Materials
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Access textbooks, lecture notes, lab manuals, and revision packs uploaded by your
            teachers for your {registeredSubjects.length} registered subjects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/student/outline"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3.5 py-2 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <BookOpen className="h-4 w-4 text-[#3F01AD]" />
            Subjects Outline
          </Link>
          <Link
            to="/student/videos"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            <Video className="h-4 w-4" />
            Video Lessons
          </Link>
        </div>
      </div>

      <StudentProfileBanner />

      {/* Filter Bar */}
      <div className="space-y-3 rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-[240px] flex-1 items-center gap-2 rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-sm text-[#757575] sm:max-w-md">
            <Search className="h-4 w-4 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search textbooks, notes, or teacher..."
              className="w-full bg-transparent text-xs text-[#2D2D2D] outline-none placeholder:text-[#757575]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {MODULE_TYPES.map((type) => {
              const active = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#F0E5FC] text-[#3F01AD]"
                      : "bg-[#F8F9FC] text-[#615E83] hover:text-[#2D2D2D]"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-t border-[#E5E5EF] pt-3">
          <button
            type="button"
            onClick={() => setSelectedSubjectFilter("all")}
            className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
              selectedSubjectFilter === "all"
                ? "bg-[#BD4FFC] text-white"
                : "bg-[#F8F9FC] text-[#615E83] hover:text-[#2D2D2D]"
            }`}
          >
            All Registered ({availableModules.length})
          </button>
          {registeredSubjects.map((subj) => {
            const active = selectedSubjectFilter === subj.id;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => setSelectedSubjectFilter(subj.id)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                  active
                    ? "bg-[#3F01AD] text-white"
                    : "bg-[#EBF1FF] text-[#615E83] hover:text-[#2D2D2D]"
                }`}
              >
                {subj.code} • {subj.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Preview Reader Banner if Selected */}
      {previewModule && (
        <div className="rounded-lg border border-[#BD4FFC]/50 bg-[#FAF6FF] p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="rounded bg-[#F0E5FC] px-2.5 py-0.5 text-[11px] font-bold text-[#3F01AD]">
                MODULE READER PREVIEW • {previewModule.type}
              </span>
              <h2 className="mt-1.5 text-base font-bold text-[#2D2D2D]">
                {previewModule.title}
              </h2>
              <p className="text-xs text-[#757575]">
                Uploaded by {previewModule.uploadedBy} • {previewModule.pages} pages •{" "}
                {previewModule.fileSize}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPreviewModule(null)}
              aria-label="Close reader preview"
              className="grid size-8 place-items-center rounded-lg border border-[#E5E5EF] bg-white text-[#615E83] hover:text-[#2D2D2D]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 rounded-lg border border-[#E5E5EF] bg-white p-4 text-xs leading-relaxed text-[#2D2D2D]">
            <p className="font-semibold text-[#3F01AD]">Chapter Overview &amp; Study Notes</p>
            <p className="mt-1.5 text-[#615E83]">
              This study resource covers key definitions, worked examples, and end-of-section
              revision exercises aligned with your current term&apos;s scheme of work. Download the
              full material to read offline or annotate alongside your class notebook.
            </p>
          </div>
        </div>
      )}

      {/* Module Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredModules.map((mod) => (
          <div
            key={mod.id}
            className="flex flex-col justify-between rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.08)]"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[10px] font-bold text-[#3F01AD]">
                    {mod.subject?.code ?? "SUBJ"}
                  </span>
                  <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[10px] font-semibold text-[#3F01AD]">
                    {mod.type}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[#757575]">{mod.fileSize}</span>
              </div>

              <div className="mt-3 flex items-start gap-2.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#F8F9FC] text-[#3F01AD]">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold leading-snug text-[#2D2D2D]">{mod.title}</h3>
                  <p className="mt-1 text-xs text-[#757575]">
                    {mod.subject?.name} • {mod.pages} pages
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 border-t border-[#E5E5EF] pt-3">
              <p className="text-[11px] text-[#757575]">
                By <strong className="text-[#2D2D2D]">{mod.uploadedBy}</strong> •{" "}
                {mod.uploadedAt}
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewModule(mod)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3 py-1.5 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
                >
                  <Eye className="h-3.5 w-3.5 text-[#3F01AD]" />
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload(mod)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#BD4FFC] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-95"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredModules.length === 0 && (
          <div className="rounded-lg border border-[#E5E5EF] bg-white p-8 text-center text-xs text-[#757575] md:col-span-2 xl:col-span-3">
            No modules match your current subject or filter selection.
          </div>
        )}
      </div>

      <StudentGovernanceFooter />
    </div>
  );
}