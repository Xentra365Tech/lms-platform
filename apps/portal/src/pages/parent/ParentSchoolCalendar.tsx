import { useState } from "react";
import { Calendar, ChevronRight, Download } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";

type EventCategory = "Academic" | "Excursions" | "Holidays";
type EventFilter = "All Events" | EventCategory;

interface SchoolEvent {
  date: string;
  title: string;
  sub: string;
  tag: string;
  category: EventCategory;
}

const EVENTS: SchoolEvent[] = [
  {
    date: "TODAY 03:30 PM",
    title: "Parent-Teacher Conference",
    sub: "Virtual Room 4 • Term 1 academic check-in",
    tag: "ACADEMIC REVIEW",
    category: "Academic",
  },
  {
    date: "FRI 09 OCT",
    title: "Mid-Term CA Submission Cutoff",
    sub: "Continuous assessment grading lock & fee clearance date",
    tag: "DEADLINE",
    category: "Academic",
  },
  {
    date: "THU 15 OCT",
    title: "Science Museum Excursion",
    sub: "Departure 08:30 AM • Signed permission slip required",
    tag: "EXCURSION",
    category: "Excursions",
  },
  {
    date: "MON 26 OCT",
    title: "Term 1 Mid-Term Break",
    sub: "Classes resume Monday, 02 Nov 2026",
    tag: "HOLIDAY",
    category: "Holidays",
  },
];

const EVENT_FILTERS: EventFilter[] = ["All Events", "Academic", "Excursions", "Holidays"];

export default function ParentSchoolCalendar() {
  const toast = useToast();
  const [filter, setFilter] = useState<EventFilter>("All Events");
  const filteredEvents = EVENTS.filter((event) => (
    filter === "All Events" || event.category === filter
  ));

  return (
    <div className="-m-4 sm:-m-6">
      <div className="border-b border-slate-100 bg-white px-6 py-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>School Communication &amp; Scheduling</span>
          <ChevronRight size={14} />
          <b className="text-ink">School Calendar</b>
        </div>
      </div>

      <div className="min-h-screen space-y-5 bg-indigo-50/50 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">School Calendar</h1>
            <p className="mt-1 text-sm text-slate-500">
              Key Term 1 dates, deadlines, excursions, and holidays.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-ghost text-xs"
              onClick={() => toast("Downloading Term 1 Calendar (.ics)...")}
            >
              <Download size={13} /> Export .ICS
            </button>
            <button
              type="button"
              className="btn btn-primary text-xs"
              onClick={() => toast("Synced School Calendar with Google & Apple Calendar!")}
            >
              <Calendar size={13} /> Sync Calendar
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {EVENT_FILTERS.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                filter === category
                  ? "bg-brand text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <section className="card space-y-3">
          {filteredEvents.map((event) => (
            <div
              key={event.title}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
            >
              <div className="flex items-start gap-3.5">
                <span className="w-24 flex-none rounded-xl bg-indigo-100 px-2.5 py-2 text-center text-[11px] font-bold leading-tight text-brand">
                  {event.date}
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{event.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{event.sub}</p>
                  <p className="mt-1 text-[10px] font-bold uppercase text-brand">{event.tag}</p>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-ghost py-1.5 text-xs"
                onClick={() => toast(`Reminder set for ${event.title}`)}
              >
                + Remind Me
              </button>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
