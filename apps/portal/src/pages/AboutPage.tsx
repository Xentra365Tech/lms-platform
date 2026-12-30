import { Link } from "react-router-dom";
import {
  Compass,
  Eye,
  ShieldCheck,
  Award,
  HeartHandshake,
  Sparkles,
} from "lucide-react";
import campusPhoto from "../assets/school/campus-building.jpg";
import headPhoto from "../assets/school/head-of-school.jpg";
import staffWomanPhoto from "../assets/school/staff-01-female.jpg";
import staffManPhoto from "../assets/school/staff-02-male.jpg";
import { useSiteContent } from "../context/SiteContentContext";

const VALUE_ICONS = [ShieldCheck, Award, HeartHandshake, Sparkles];

const VALUE_DESCRIPTIONS = [
  "Honesty and accountability in classrooms, sports, and community life.",
  "Striving for personal best in scholarship, STEM, and creative expression.",
  "Celebrating Nigeria's rich cultural diversity and valuing every voice.",
  "Using knowledge to uplift our Lagos neighborhood and wider nation.",
];

const FALLBACK_LEADERS = [headPhoto, staffManPhoto, staffWomanPhoto];

export default function AboutPage() {
  const { content } = useSiteContent();
  const { about, staff } = content;

  const historyParagraphs = about.historyBody
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const leadership = staff.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-5 py-12">
      <div>
        <p className="text-[11px] font-semibold text-slate-400">
          <Link to="/" className="hover:text-[#881337]">
            Home
          </Link>{" "}
          / About Us
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
          Our Story, Vision &amp; Leadership
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-500">
          {about.heroSubtitle}
        </p>
      </div>

      <section className="grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 md:grid-cols-2">
        <div className="space-y-3 text-sm leading-relaxed text-slate-600">
          <h2 className="text-xl font-bold text-slate-900">
            {about.historyTitle}
          </h2>
          {historyParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
        <figure className="relative overflow-hidden rounded-xl bg-slate-100">
          <img
            src={campusPhoto}
            alt="Modern school building among trees"
            className="aspect-16/10 w-full object-cover"
            loading="lazy"
          />
        </figure>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <span className="grid size-9 place-items-center rounded-lg bg-rose-50 text-[#881337]">
            <Compass size={18} />
          </span>
          <h2 className="mt-3 text-base font-bold text-slate-900">Our Mission</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            {about.mission}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <span className="grid size-9 place-items-center rounded-lg bg-rose-50 text-[#881337]">
            <Eye size={18} />
          </span>
          <h2 className="mt-3 text-base font-bold text-slate-900">Our Vision</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            {about.vision}
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">Core Values</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((title, idx) => {
            const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
            const desc =
              VALUE_DESCRIPTIONS[idx] ??
              "Guiding principle across academics, character, and campus life.";
            return (
              <div
                key={`${title}-${idx}`}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <span className="grid size-8 place-items-center rounded-lg bg-rose-50 text-[#881337]">
                  <Icon size={16} />
                </span>
                <h3 className="mt-3 text-sm font-bold text-slate-900">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              School Leadership Team
            </h2>
            <p className="text-xs text-slate-500">
              Experienced educators guiding academic standards, pastoral care,
              and school operations.
            </p>
          </div>
          <Link
            to="/staff"
            className="text-xs font-bold text-[#881337] hover:underline"
          >
            View Full Staff Directory →
          </Link>
        </div>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {leadership.map((leader, idx) => {
            const portrait =
              leader.image ||
              FALLBACK_LEADERS[idx % FALLBACK_LEADERS.length] ||
              headPhoto;
            return (
              <div
                key={leader.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div className="relative">
                  <img
                    src={portrait}
                    alt={`Portrait of ${leader.name}`}
                    onError={(e) => {
                      const fallback =
                        FALLBACK_LEADERS[idx % FALLBACK_LEADERS.length] ||
                        headPhoto;
                      if (e.currentTarget.src !== fallback) {
                        e.currentTarget.src = fallback;
                      }
                    }}
                    className="aspect-4/3 w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-semibold text-[#881337]">
                    {leader.title}
                  </p>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                    {leader.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                    {leader.bio}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}