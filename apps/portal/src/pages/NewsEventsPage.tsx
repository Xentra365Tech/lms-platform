import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";
import culturalPhoto from "../assets/school/news-cultural-nigeria.jpg";
import roboticsPhoto from "../assets/school/news-robotics.jpg";
import sportsPhoto from "../assets/school/news-sports.jpg";
import { useSiteContent } from "../context/SiteContentContext";

const FALLBACK_IMAGES = [culturalPhoto, roboticsPhoto, sportsPhoto];

export default function NewsEventsPage() {
  const { content } = useSiteContent();
  const featured = content.news[0];
  const recentStories = content.news.slice(1);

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
          Campus announcements, term calendar dates, and stories from our{" "}
          {content.schoolInfo.location} community.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          {featured && (
            <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <img
                src={featured.image || culturalPhoto}
                alt={featured.title}
                onError={(e) => {
                  if (e.currentTarget.src !== culturalPhoto) {
                    e.currentTarget.src = culturalPhoto;
                  }
                }}
                className="aspect-16/8 w-full object-cover"
              />
              <div className="p-6">
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="font-bold text-[#881337]">
                    {featured.category}
                  </span>
                  <span className="text-slate-400">{featured.date}</span>
                </div>
                <h2 className="mt-2 text-xl font-bold text-slate-900">
                  {featured.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {featured.summary}
                </p>
              </div>
            </article>
          )}

          {recentStories.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Recent Stories
              </h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {recentStories.map((story, idx) => {
                  const fallback =
                    FALLBACK_IMAGES[(idx + 1) % FALLBACK_IMAGES.length] ||
                    roboticsPhoto;
                  return (
                    <article
                      key={story.id}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                    >
                      <img
                        src={story.image || fallback}
                        alt={story.title}
                        onError={(e) => {
                          if (e.currentTarget.src !== fallback) {
                            e.currentTarget.src = fallback;
                          }
                        }}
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
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Calendar size={16} className="text-[#881337]" /> Upcoming Events
          </div>
          <div className="mt-4 space-y-3">
            {content.upcomingEvents.map((event) => (
              <div
                key={event.id}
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