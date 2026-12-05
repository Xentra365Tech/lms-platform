import { useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, BookOpen, Clock, MapPin, User } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import StudentProfileBanner from "../../components/student/StudentProfileBanner.tsx";
import StudentGovernanceFooter from "../../components/student/StudentGovernanceFooter.tsx";
import { useStudentPortal, MASTER_TIMETABLE } from "../../context/StudentContext.tsx";

const DAYS: Array<"Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday"> = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

export default function StudentTimetable() {
  const { registeredIds, registeredSubjects } = useStudentPortal();
  const [viewMode, setViewMode] = useState<"weekly" | "daily">("weekly");
  const [selectedDay, setSelectedDay] = useState<(typeof DAYS)[number]>("Monday");

  const registeredSlots = MASTER_TIMETABLE.filter((slot) =>
    registeredIds.includes(slot.subjectId)
  ).map((slot) => ({
    ...slot,
    subject: registeredSubjects.find((s) => s.id === slot.subjectId),
  }));

  const dailySlots = registeredSlots.filter((s) => s.day === selectedDay);

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Student Portal", to: "/student" },
          { label: "Class Timetable" },
        ]}
      />

      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">Personal Class Timetable</h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Generated automatically from your {registeredSubjects.length} registered subjects. Break
            periods are excluded from active lesson blocks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex rounded-lg border border-[#E5E5EF] bg-white p-1">
            <button
              type="button"
              onClick={() => setViewMode("weekly")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === "weekly"
                  ? "bg-[#F0E5FC] text-[#3F01AD]"
                  : "text-[#615E83] hover:text-[#2D2D2D]"
              }`}
            >
              Full Weekly Matrix
            </button>
            <button
              type="button"
              onClick={() => setViewMode("daily")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === "daily"
                  ? "bg-[#F0E5FC] text-[#3F01AD]"
                  : "text-[#615E83] hover:text-[#2D2D2D]"
              }`}
            >
              Day Focus
            </button>
          </div>

          <Link
            to="/student/registration"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            <BookOpen className="h-4 w-4" />
            Update Registered Subjects
          </Link>
        </div>
      </div>

      <StudentProfileBanner />

      {viewMode === "weekly" ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {DAYS.map((day) => {
            const slotsForDay = registeredSlots.filter((s) => s.day === day);
            return (
              <div
                key={day}
                className="flex flex-col rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.08)]"
              >
                <div className="mb-3 flex items-center justify-between border-b border-[#E5E5EF] pb-2.5">
                  <span className="text-sm font-bold text-[#2D2D2D]">{day}</span>
                  <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[11px] font-semibold text-[#3F01AD]">
                    {slotsForDay.length} {slotsForDay.length === 1 ? "class" : "classes"}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {slotsForDay.map((slot) => (
                    <div
                      key={slot.id}
                      className="rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3"
                    >
                      <div className="flex items-center justify-between gap-1 text-[11px] font-semibold text-[#3F01AD]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {slot.time}
                        </span>
                        <span className="rounded bg-white px-1.5 py-0.5 text-[10px] text-[#615E83]">
                          {slot.subject?.code}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-bold text-[#2D2D2D]">
                        {slot.subject?.name}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-[#757575]">
                        <User className="h-3 w-3 shrink-0" />
                        {slot.subject?.teacher}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#757575]">
                        <MapPin className="h-3 w-3 shrink-0" />
                        {slot.room}
                      </p>
                    </div>
                  ))}

                  {slotsForDay.length === 0 && (
                    <p className="py-6 text-center text-xs text-[#757575]">
                      No registered classes on {day}.
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#3F01AD]" />
              <h2 className="text-base font-bold text-[#2D2D2D]">{selectedDay} Schedule</h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {DAYS.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    selectedDay === day
                      ? "bg-[#BD4FFC] text-white"
                      : "bg-[#F8F9FC] text-[#615E83] hover:text-[#2D2D2D]"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#E5E5EF]">
            {dailySlots.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-[#F0E5FC] px-3 py-1.5 font-semibold text-[#3F01AD]">
                    {slot.time}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#2D2D2D]">
                      {slot.subject?.name}{" "}
                      <span className="ml-1 rounded bg-[#EBF1FF] px-1.5 py-0.5 text-[10px] text-[#615E83]">
                        {slot.subject?.code}
                      </span>
                    </p>
                    <p className="text-[#757575]">
                      Instructor: {slot.subject?.teacher} • Venue: {slot.room}
                    </p>
                  </div>
                </div>

                <Link
                  to="/student/outline"
                  className="rounded-lg border border-[#E5E5EF] bg-white px-3 py-1.5 font-semibold text-[#3F01AD] hover:border-[#BD4FFC]"
                >
                  View Subject Outline
                </Link>
              </div>
            ))}

            {dailySlots.length === 0 && (
              <p className="py-8 text-center text-xs text-[#757575]">
                No registered classes scheduled for {selectedDay}.
              </p>
            )}
          </div>
        </div>
      )}

      <StudentGovernanceFooter />
    </div>
  );
}