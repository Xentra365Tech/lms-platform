import { CheckCircle2, BookOpen, Calendar, Award } from "lucide-react";

interface StudentKpiGridProps {
  attendanceRate: string;
  subjectCount: number;
  todayLessonsCount: number;
  termAverage: string;
}

export default function StudentKpiGrid({
  attendanceRate,
  subjectCount,
  todayLessonsCount,
  termAverage,
}: StudentKpiGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="flex items-center justify-between text-xs font-medium text-[#757575]">
          <span>TERM ATTENDANCE</span>
          <CheckCircle2 className="h-4 w-4 text-[#2E7D32]" />
        </div>
        <div className="mt-2 text-2xl font-bold text-[#2D2D2D]">{attendanceRate}</div>
        <div className="mt-1 text-xs text-[#2E7D32]">Verified daily roll call</div>
      </div>

      <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="flex items-center justify-between text-xs font-medium text-[#757575]">
          <span>ENROLLED SUBJECTS</span>
          <BookOpen className="h-4 w-4 text-[#BD4FFC]" />
        </div>
        <div className="mt-2 text-2xl font-bold text-[#2D2D2D]">{subjectCount}</div>
        <div className="mt-1 text-xs text-[#757575]">Current class arm</div>
      </div>

      <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="flex items-center justify-between text-xs font-medium text-[#757575]">
          <span>TODAY&apos;S SCHEDULE</span>
          <Calendar className="h-4 w-4 text-[#3F01AD]" />
        </div>
        <div className="mt-2 text-2xl font-bold text-[#2D2D2D]">{todayLessonsCount}</div>
        <div className="mt-1 text-xs text-[#757575]">Breaks excluded</div>
      </div>

      <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="flex items-center justify-between text-xs font-medium text-[#757575]">
          <span>CURRENT CA AVERAGE</span>
          <Award className="h-4 w-4 text-[#BD4FFC]" />
        </div>
        <div className="mt-2 text-2xl font-bold text-[#2D2D2D]">{termAverage}</div>
        <div className="mt-1 text-xs text-[#615E83]">Continuous assessment</div>
      </div>
    </div>
  );
}