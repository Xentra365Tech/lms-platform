import { GraduationCap } from "lucide-react";
import { useStudentPortal } from "../../context/StudentContext.tsx";

export default function StudentProfileBanner() {
  const { studentName, admissionNo, classLevel, stream, registeredSubjects } = useStudentPortal();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.06)]">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
          <GraduationCap className="h-5 w-5" />
        </span>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wide text-[#757575]">
            ACTIVE STUDENT ACADEMIC PROFILE
          </p>
          <div className="mt-0.5 flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-[#2D2D2D]">{studentName}</span>
            <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[11px] font-semibold text-[#3F01AD]">
              {classLevel} ({admissionNo})
            </span>
            <span className="text-xs font-medium text-[#BD4FFC]">{stream} Stream</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-lg bg-[#EBF1FF] px-3 py-1.5 font-semibold text-[#3F01AD]">
          {registeredSubjects.length} Registered Subjects
        </span>
        <span className="rounded-lg bg-[#F8F9FC] px-3 py-1.5 font-medium text-[#615E83]">
          2026/2027 • Term 3
        </span>
      </div>
    </div>
  );
}