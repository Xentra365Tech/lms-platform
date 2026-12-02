import { Bell } from "lucide-react";

export interface StudentNoticeItem {
  id: string;
  title: string;
  tag: string;
  date: string;
  summary: string;
}

interface StudentNoticesCardProps {
  notices: StudentNoticeItem[];
}

export default function StudentNoticesCard({ notices }: StudentNoticesCardProps) {
  return (
    <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-[#BD4FFC]" />
          <h2 className="text-base font-semibold text-[#2D2D2D]">Notices &amp; Bulletins</h2>
        </div>
        <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-xs text-[#615E83]">
          {notices.length} Active
        </span>
      </div>

      <div className="space-y-3">
        {notices.map((notice) => (
          <div
            key={notice.id}
            className="rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[11px] font-medium text-[#3F01AD]">
                {notice.tag}
              </span>
              <span className="text-[11px] text-[#757575]">{notice.date}</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-[#2D2D2D]">{notice.title}</p>
            <p className="mt-1 text-xs text-[#757575]">{notice.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}