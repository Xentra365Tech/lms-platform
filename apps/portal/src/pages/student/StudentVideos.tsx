import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Video,
  Play,
  Clock,
  User,
  BookOpen,
  FileText,
  CheckCircle2,
} from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import StudentProfileBanner from "../../components/student/StudentProfileBanner.tsx";
import StudentGovernanceFooter from "../../components/student/StudentGovernanceFooter.tsx";
import {
  useStudentPortal,
  TEACHER_VIDEOS,
  ALL_SUBJECTS,
} from "../../context/StudentContext.tsx";

export default function StudentVideos() {
  const toast = useToast();
  const { registeredIds, registeredSubjects } = useStudentPortal();
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>("all");
  const [watchedIds, setWatchedIds] = useState<string[]>(["vid-5"]);

  const availableVideos = TEACHER_VIDEOS.filter((vid) =>
    registeredIds.includes(vid.subjectId)
  ).map((vid) => ({
    ...vid,
    subject: ALL_SUBJECTS.find((s) => s.id === vid.subjectId),
  }));

  const filteredVideos = availableVideos.filter(
    (vid) => selectedSubjectFilter === "all" || vid.subjectId === selectedSubjectFilter
  );

  const [activeVideoId, setActiveVideoId] = useState<string>(
    filteredVideos[0]?.id ?? availableVideos[0]?.id ?? ""
  );

  useEffect(() => {
    if (!filteredVideos.some((v) => v.id === activeVideoId)) {
      setActiveVideoId(filteredVideos[0]?.id ?? availableVideos[0]?.id ?? "");
    }
  }, [filteredVideos, availableVideos, activeVideoId]);

  const activeVideo =
    filteredVideos.find((v) => v.id === activeVideoId) ??
    availableVideos.find((v) => v.id === activeVideoId) ??
    filteredVideos[0];

  const handlePlayLesson = (videoId: string, title: string) => {
    setActiveVideoId(videoId);
    if (!watchedIds.includes(videoId)) {
      setWatchedIds((prev) => [...prev, videoId]);
    }
    toast(`Playing lesson: ${title}`);
  };

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Student Portal", to: "/student" },
          { label: "Video Lessons" },
        ]}
      />

      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            Recorded Video Lessons &amp; Demonstrations
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Watch recorded lectures, worked derivations, and practical demonstrations uploaded by
            your subject teachers for your registered subjects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/student/modules"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3.5 py-2 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <FileText className="h-4 w-4 text-[#3F01AD]" />
            Modules &amp; Textbooks
          </Link>
          <Link
            to="/student/assessments"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            <BookOpen className="h-4 w-4" />
            Self-Tests &amp; Assignments
          </Link>
        </div>
      </div>

      <StudentProfileBanner />

      {/* Subject Filter Strip */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white p-3.5 shadow-[0_2px_6px_rgba(13,10,44,0.06)]">
        <button
          type="button"
          onClick={() => setSelectedSubjectFilter("all")}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
            selectedSubjectFilter === "all"
              ? "bg-[#BD4FFC] text-white"
              : "bg-[#F8F9FC] text-[#615E83] hover:text-[#2D2D2D]"
          }`}
        >
          All Registered Videos ({availableVideos.length})
        </button>
        {registeredSubjects.map((subj) => {
          const active = selectedSubjectFilter === subj.id;
          return (
            <button
              key={subj.id}
              type="button"
              onClick={() => setSelectedSubjectFilter(subj.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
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

      {/* Main Split: Active Lesson Player Stage + Lesson Playlist */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-7">
          {activeVideo ? (
            <>
              <div className="flex flex-col justify-between rounded-xl bg-[#141127] p-5 text-white sm:min-h-[240px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-[#F0E5FC]">
                    {activeVideo.subject?.code} • {activeVideo.topic}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2.5 py-1 text-xs font-medium">
                    <Clock className="h-3.5 w-3.5 text-[#BD4FFC]" />
                    {activeVideo.duration}
                  </span>
                </div>

                <div className="my-8 flex flex-col items-center text-center">
                  <button
                    type="button"
                    onClick={() => handlePlayLesson(activeVideo.id, activeVideo.title)}
                    className="grid size-14 place-items-center rounded-full bg-[#BD4FFC] text-white shadow-lg transition hover:scale-105"
                    aria-label="Play video lesson"
                  >
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </button>
                  <p className="mt-3 text-xs text-white/75">
                    Teacher Recorded Classroom &amp; Lab Stream
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-white/70">
                  <span>Instructor: {activeVideo.instructor}</span>
                  <span>Uploaded {activeVideo.uploadedAt}</span>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-[#2D2D2D]">{activeVideo.title}</h2>
                  {watchedIds.includes(activeVideo.id) && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-[11px] font-semibold text-[#2E7D32]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Reviewed
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#615E83]">
                  {activeVideo.summary}
                </p>
              </div>
            </>
          ) : (
            <p className="py-12 text-center text-xs text-[#757575]">
              No video lessons available for this filter.
            </p>
          )}
        </div>

        <div className="space-y-3 rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-5">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-bold text-[#2D2D2D]">
              Lesson Queue ({filteredVideos.length})
            </h2>
            <span className="text-xs text-[#757575]">{watchedIds.length} reviewed</span>
          </div>

          <div className="space-y-2.5">
            {filteredVideos.map((vid) => {
              const isSelected = activeVideo?.id === vid.id;
              const isWatched = watchedIds.includes(vid.id);

              return (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => handlePlayLesson(vid.id, vid.title)}
                  className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition ${
                    isSelected
                      ? "border-[#BD4FFC]/50 bg-[#F5EEFF]"
                      : "border-[#E5E5EF] bg-white hover:bg-[#F8F9FC]"
                  }`}
                >
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
                    <Video className="h-4 w-4" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-[#EBF1FF] px-1.5 py-0.5 text-[10px] font-bold text-[#3F01AD]">
                        {vid.subject?.code} • {vid.topic}
                      </span>
                      <span className="text-[11px] font-semibold text-[#615E83]">
                        {vid.duration}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-[#2D2D2D]">{vid.title}</p>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-[#757575]">
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {vid.instructor}
                      </span>
                      {isWatched && (
                        <span className="font-semibold text-[#2E7D32]">Reviewed</span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <StudentGovernanceFooter />
    </div>
  );
}