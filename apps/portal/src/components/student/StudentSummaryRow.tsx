import { BookOpen, GraduationCap, Clock } from "lucide-react";

interface StudentSummaryRowProps {
  activeSubjectsCount: number;
  attendanceScore: string;
  responseSla: string;
}

export default function StudentSummaryRow({
  activeSubjectsCount,
  attendanceScore,
  responseSla,
}: StudentSummaryRowProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
              ENROLLED SUBJECTS &amp; LABS
            </p>
            <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">
              {activeSubjectsCount}{" "}
              <span className="text-sm font-medium text-[#BD4FFC]">Active Courses</span>
            </p>
          </div>
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
            <BookOpen className="h-5 w-5" />
          </span>
        </div>
        <p className="mt-3 text-xs text-[#757575]">
          • Latest update: Physics Lab Guidelines posted at 10:51 AM
        </p>
      </div>

      <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
              TERM ATTENDANCE &amp; CA STANDING
            </p>
            <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">{attendanceScore}</p>
          </div>
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
            <GraduationCap className="h-5 w-5" />
          </span>
        </div>
        <p className="mt-3 text-xs text-[#757575]">
          • SSS 2A Form Master • <span className="font-medium text-[#BD4FFC]">Term 3 Active</span>
        </p>
      </div>

      <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
              FACULTY DESK RESPONSE SLA
            </p>
            <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">
              {responseSla}{" "}
              <span className="text-xs font-normal text-[#757575]">Avg Triage Speed</span>
            </p>
          </div>
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
            <Clock className="h-5 w-5" />
          </span>
        </div>
        <p className="mt-3 text-xs text-[#757575]">
          Staffed academic desk active 08:00 AM – 04:30 PM (WAT)
        </p>
      </div>
    </div>
  );
}