import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";
import culturalPhoto from "../assets/school/news-cultural-nigeria.jpg";
import roboticsPhoto from "../assets/school/news-robotics.jpg";
import sportsPhoto from "../assets/school/news-sports.jpg";

const STORIES = [
  {
    date: "14 NOV 2026",
    title: "STEM & Robotics Fair Open to Parents",
    summary:
      "Join our senior secondary scholars as they present solar and robotics prototypes.",
    image: roboticsPhoto,
    imageAlt: "Robotics model",
  },
  {
    date: "02 NOV 2026",
    title: "Crimson House Wins 28th Inter-House Sports",
    summary:
      "Track relays, swimming heats, and house chants filled the Ikeja GRA campus.",
    image: sportsPhoto,
    imageAlt: "Students racing on a track",
  },
];

const UPCOMING = [
  {
    month: "DEC",
    day: "18",
    title: "Christmas Carols & Nativity",
    meta: "10:00 AM • Main Auditorium",
  },
  {
    month: "JAN",
    day: "12",
    title: "Last Term Resumption",
    meta: "7:45 AM • All Divisions",
  },
  {
    month: "FEB",
    day: "14",
    title: "Entrance Screening Day",
    meta: "9:00 AM • Exam Hall",
  },
];

export default function NewsEventsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-5 py-12">
      <div>
        <p className="text-[11px] font-semibold text-slate-400">
          <Link to="/" className="hover:text-[#881337]">
            Home
          </Link>{" "}
          / News &amp; Events
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
          News &amp; Upcoming Events
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Campus announcements, term calendar dates, and stories from our Ikeja
          GRA community.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <img
              src={culturalPhoto}
              alt="Nigerian community gathering in traditional dress"
              className="aspect-16/8 w-full object-cover"
            />
            <div className="p-6">
              <div className="flex items-center gap-2 text-[11px]">
                <span className="font-bold text-[#881337]">Campus Life</span>
                <span className="text-slate-400">18 OCT 2026</span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-slate-900">
                Annual Nigerian Cultural Heritage Day Celebrated in Colour
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Pupils across Creche, Nursery, Primary, and Secondary came
                together on the Ikeja GRA main field to celebrate Nigeria&apos;s
                cultural richness with talking drums, traditional attire, and
                a parent-hosted tasting pavilion.
              </p>
            </div>
          </article>

          <div>
            <h2 className="text-sm font-bold text-slate-900">Recent Stories</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {STORIES.map((story) => (
                <article
                  key={story.title}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <img
                    src={story.image}
                    alt={story.imageAlt}
                    className="h-36 w-full object-cover"
                  />
                  <div className="p-4">
                    <p className="text-[10px] font-semibold text-slate-400">
                      {story.date}
                    </p>
                    <h3 className="mt-1 text-sm font-bold text-slate-900">
                      {story.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {story.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Calendar size={16} className="text-[#881337]" /> Upcoming Events
          </div>
          <div className="mt-4 space-y-3">
            {UPCOMING.map((event) => (
              <div
                key={event.title}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3"
              >
                <div className="w-12 flex-none rounded-lg bg-[#881337] py-1.5 text-center text-white">
                  <p className="text-[9px] font-bold uppercase">
                    {event.month}
                  </p>
                  <p className="text-sm font-extrabold leading-tight">
                    {event.day}
                  </p>
                </div>
                <div className="text-xs">
                  <p className="font-bold text-slate-900">{event.title}</p>
                  <p className="text-[11px] text-slate-500">{event.meta}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
