import { Link } from "react-router-dom";
import { CheckCircle2, Lock, Plus, Check, Calendar, Sparkles } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import StudentProfileBanner from "../../components/student/StudentProfileBanner.tsx";
import StudentGovernanceFooter from "../../components/student/StudentGovernanceFooter.tsx";
import {
  useStudentPortal,
  ALL_SUBJECTS,
  type ClassLevel,
  type StreamType,
} from "../../context/StudentContext.tsx";

const CLASS_LEVELS: ClassLevel[] = ["JSS 1", "JSS 2", "JSS 3", "SS 1", "SS 2", "SS 3"];
const SENIOR_STREAMS: StreamType[] = ["Science", "Commercial", "Arts"];

export default function StudentSubjectRegistration() {
  const toast = useToast();
  const {
    classLevel,
    setClassLevel,
    stream,
    setStream,
    registeredIds,
    toggleSubject,
    applyRecommendedPreset,
    registeredSubjects,
  } = useStudentPortal();

  const isSenior = classLevel.startsWith("SS");
  const totalPeriods = registeredSubjects.reduce((sum, s) => sum + s.weeklyPeriods, 0);

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Student Portal", to: "/student" },
          { label: "Subject Registration" },
        ]}
      />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            Term Subject Registration (JSS 1 – SS 3)
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Register the subjects you are offering for the current term. Core subjects are
            automatically included; Senior Secondary students (SS 1 – SS 3) can customize stream
            and trade electives.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              applyRecommendedPreset(classLevel, stream);
              toast(`Applied recommended ${classLevel} (${stream}) subject combination`);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3.5 py-2 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <Sparkles className="h-4 w-4 text-[#BD4FFC]" />
            Reset to Recommended
          </button>
          <Link
            to="/student/timetable"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            <Calendar className="h-4 w-4" />
            View Updated Timetable
          </Link>
        </div>
      </div>

      <StudentProfileBanner />

      {/* Class Level & Senior Stream Selector */}
      <div className="grid gap-4 rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#757575]">
            1. SELECT CLASS LEVEL (JSS 1 – SS 3)
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {CLASS_LEVELS.map((lvl) => {
              const active = classLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setClassLevel(lvl);
                    toast(`Switched class level to ${lvl}`);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[#BD4FFC] text-white"
                      : "border border-[#E5E5EF] bg-[#F8F9FC] text-[#2D2D2D] hover:border-[#BD4FFC]"
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#757575]">
            2. ACADEMIC STREAM {isSenior ? "(SENIOR SECONDARY)" : "(JUNIOR GENERAL)"}
          </p>
          {isSenior ? (
            <div className="mt-2.5 flex flex-wrap gap-2">
              {SENIOR_STREAMS.map((st) => {
                const active = stream === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      setStream(st);
                      toast(`Switched senior stream to ${st}`);
                    }}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-[#3F01AD] text-white"
                        : "border border-[#E5E5EF] bg-[#F8F9FC] text-[#2D2D2D] hover:border-[#3F01AD]"
                    }`}
                  >
                    {st}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-2.5 rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3.5 py-2 text-xs text-[#615E83]">
              Junior Secondary (JSS 1 – JSS 3) follows the unified Basic Education curriculum.
            </div>
          )}
        </div>
      </div>

      {/* Main Split: Subject Selection Grid + Registration Summary */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-3 rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#2D2D2D]">
              Available Curriculum Subjects
            </h2>
            <span className="text-xs text-[#757575]">
              Click an elective subject to register or drop
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {ALL_SUBJECTS.map((subj) => {
              const isCompulsory = subj.compulsoryFor.includes(classLevel);
              const isRegistered = registeredIds.includes(subj.id);

              return (
                <div
                  key={subj.id}
                  onClick={() => {
                    if (!isCompulsory) toggleSubject(subj.id);
                  }}
                  role={isCompulsory ? undefined : "button"}
                  tabIndex={isCompulsory ? undefined : 0}
                  onKeyDown={(e) => {
                    if (!isCompulsory && (e.key === "Enter" || e.key === " ")) {
                      toggleSubject(subj.id);
                    }
                  }}
                  className={`flex items-start justify-between gap-3 rounded-lg border p-3.5 transition ${
                    isRegistered
                      ? "border-[#BD4FFC]/50 bg-[#F5EEFF]"
                      : "border-[#E5E5EF] bg-white hover:bg-[#F8F9FC]"
                  } ${isCompulsory ? "cursor-default" : "cursor-pointer"}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[10px] font-bold text-[#3F01AD]">
                        {subj.code}
                      </span>
                      <span className="rounded bg-white px-2 py-0.5 text-[10px] font-medium text-[#615E83]">
                        {subj.category}
                      </span>
                      {isCompulsory && (
                        <span className="inline-flex items-center gap-1 rounded bg-[#F0E5FC] px-2 py-0.5 text-[10px] font-semibold text-[#3F01AD]">
                          <Lock className="h-2.5 w-2.5" /> Compulsory
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-[#2D2D2D]">{subj.name}</p>
                    <p className="text-xs text-[#757575]">
                      {subj.teacher} • {subj.weeklyPeriods} periods/wk
                    </p>
                  </div>

                  <span
                    className={`mt-1 grid size-7 shrink-0 place-items-center rounded-lg ${
                      isRegistered
                        ? "bg-[#BD4FFC] text-white"
                        : "border border-[#E5E5EF] bg-white text-[#757575]"
                    }`}
                  >
                    {isRegistered ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Summary Card */}
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <h2 className="text-base font-bold text-[#2D2D2D]">Registration Slip Summary</h2>
            <p className="mt-1 text-xs text-[#757575]">
              Your registered subjects automatically populate your Class Timetable, Outlines,
              Modules, and Self-Tests.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-[#F8F9FC] p-3.5 text-xs">
              <div>
                <p className="text-[#757575]">Total Subjects</p>
                <p className="mt-0.5 text-lg font-bold text-[#2D2D2D]">
                  {registeredSubjects.length}
                </p>
              </div>
              <div>
                <p className="text-[#757575]">Weekly Periods</p>
                <p className="mt-0.5 text-lg font-bold text-[#3F01AD]">{totalPeriods} hrs</p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {registeredSubjects.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-lg border border-[#E5E5EF] px-3 py-2 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#2E7D32]" />
                    <span className="font-semibold text-[#2D2D2D]">{s.name}</span>
                  </div>
                  <span className="text-[11px] text-[#757575]">{s.code}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                toast(
                  `Confirmed ${registeredSubjects.length} subjects for ${classLevel} (${stream})`
                )
              }
              className="mt-4 w-full rounded-lg bg-[#BD4FFC] py-2.5 text-xs font-semibold text-white hover:opacity-95"
            >
              Confirm Subject Registration
            </button>
          </div>
        </div>
      </div>

      <StudentGovernanceFooter />
    </div>
  );
}