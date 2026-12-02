export interface StudentLessonSlot {
  id: string;
  time: string;
  subject: string;
  teacher: string;
  room: string;
  day: string;
}

interface StudentTimetableCardProps {
  lessons: StudentLessonSlot[];
  selectedDay: string;
  onSelectDay: (day: string) => void;
  days: string[];
}

export default function StudentTimetableCard({
  lessons,
  selectedDay,
  onSelectDay,
  days,
}: StudentTimetableCardProps) {
  const filtered = lessons.filter((item) => item.day === selectedDay);

  return (
    <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-2">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#2D2D2D]">Class Timetable</h2>
          <p className="text-xs text-[#757575]">Period blocks with break intervals excluded</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {days.map((day) => {
            const active = day === selectedDay;
            return (
              <button
                key={day}
                type="button"
                onClick={() => onSelectDay(day)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-[#F0E5FC] text-[#3F01AD]"
                    : "bg-[#EBF1FF] text-[#615E83] hover:text-[#2D2D2D]"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-[#E5E5EF]">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
          >
            <div>
              <p className="font-medium text-[#2D2D2D]">{item.subject}</p>
              <p className="text-xs text-[#757575]">
                {item.teacher} • {item.room}
              </p>
            </div>
            <span className="rounded-lg bg-[#F0E5FC] px-3 py-1 text-xs font-medium text-[#3F01AD]">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}