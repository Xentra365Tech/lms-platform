import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Baby,
  BookOpen,
  GraduationCap,
  Microscope,
  ArrowRight,
} from "lucide-react";
import crechePhoto from "../assets/school/division-creche.jpg";
import nurseryPhoto from "../assets/school/classroom-kenya.jpg";
import primaryPhoto from "../assets/school/classroom-accra.jpg";
import secondaryPhoto from "../assets/school/division-secondary.jpg";
import { useSiteContent } from "../context/SiteContentContext";
import type { AcademicDivision } from "../types/site";

const DIVISION_META: Record<
  AcademicDivision["id"],
  {
    shortTitle: string;
    badge: string;
    fallbackImage: string;
    imageAlt: string;
    facilities: string[];
    icon: typeof Baby;
  }
> = {
  creche: {
    shortTitle: "Creche",
    badge: "Ages 6 months – 2 years",
    fallbackImage: crechePhoto,
    imageAlt: "Teacher playing with young children",
    facilities: [
      "Air-conditioned Nap Suites",
      "Soft-Play Indoor Courtyard",
      "Pediatric Sick Bay & Nurse",
      "CCTV-Monitored Nursery Wing",
    ],
    icon: Baby,
  },
  nursery: {
    shortTitle: "Nursery",
    badge: "Ages 2 – 5 years (EYFS)",
    fallbackImage: nurseryPhoto,
    imageAlt: "Children learning together in class",
    facilities: [
      "Montessori Learning Studios",
      "Outdoor Sand & Water Zone",
      "Library Reading Corner",
      "Dedicated Dining Hall",
    ],
    icon: BookOpen,
  },
  primary: {
    shortTitle: "Primary",
    badge: "Years 1 – 6 (Ages 6 – 11)",
    fallbackImage: primaryPhoto,
    imageAlt: "Teacher guiding a classroom lesson",
    facilities: [
      "Junior ICT & Makerspace",
      "Science Discovery Lab",
      "25m Swimming Pool & Track",
      "Guided Homework Clubs",
    ],
    icon: GraduationCap,
  },
  secondary: {
    shortTitle: "Secondary",
    badge: "JSS 1 – SSS 3 (WAEC & IGCSE)",
    fallbackImage: secondaryPhoto,
    imageAlt: "Teacher guiding a student in a science lab",
    facilities: [
      "Physics, Chemistry & Biology Labs",
      "Digital Research Library",
      "Boarding Houses & Study Halls",
      "University Advisory Center",
    ],
    icon: Microscope,
  },
};

export default function AcademicsPage() {
  const { content } = useSiteContent();
  const divisions = content.academics;
  const [activeId, setActiveId] = useState<AcademicDivision["id"]>(
    divisions[0]?.id ?? "creche",
  );

  const current =
    divisions.find((division) => division.id === activeId) ?? divisions[0];
  const meta = current ? DIVISION_META[current.id] : DIVISION_META.creche;

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-5 py-12">
      <div>
        <p className="text-[11px] font-semibold text-slate-400">
          <Link to="/" className="hover:text-[#881337]">
            Home
          </Link>{" "}
          / Academics
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
          Academic Divisions
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Select a school section below to inspect its curriculum framework,
          core subjects, and learning facilities.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {divisions.map((division) => {
          const divMeta = DIVISION_META[division.id] ?? DIVISION_META.creche;
          const Icon = divMeta.icon;
          const selected = division.id === current?.id;
          return (
            <button
              key={division.id}
              type="button"
              onClick={() => setActiveId(division.id)}
              className={`rounded-xl border p-4 text-left transition ${
                selected
                  ? "border-2 border-[#881337] bg-white shadow-xs"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <span className="grid size-8 place-items-center rounded-lg bg-rose-50 text-[#881337]">
                <Icon size={16} />
              </span>
              <p className="mt-3 text-sm font-bold text-slate-900">
                {divMeta.shortTitle}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                {division.ageRange}
              </p>
            </button>
          );
        })}
      </div>

      {current && (
        <section className="grid items-start gap-8 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="inline-block rounded-full bg-rose-50 px-3 py-1 text-[11px] font-semibold text-[#881337]">
              {divisionAgeBadge(current.ageRange, meta.badge)}
            </span>
            <h2 className="mt-3 text-xl font-bold text-slate-900">
              {current.label}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {current.summary}
            </p>

            <div className="mt-6 grid gap-6 text-xs sm:grid-cols-2">
              <div>
                <h3 className="font-bold text-slate-900">Core Learning Areas</h3>
                <ul className="mt-2 space-y-1.5 text-slate-600">
                  {current.highlights.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Dedicated Facilities</h3>
                <ul className="mt-2 space-y-1.5 text-slate-600">
                  {meta.facilities.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <Link
              to="/admissions"
              className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-[#881337] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#70102d]"
            >
              Apply for This Division <ArrowRight size={14} />
            </Link>
          </div>

          <figure className="overflow-hidden rounded-xl bg-slate-100">
            <img
              src={current.image || meta.fallbackImage}
              alt={meta.imageAlt}
              onError={(e) => {
                if (e.currentTarget.src !== meta.fallbackImage) {
                  e.currentTarget.src = meta.fallbackImage;
                }
              }}
              className="aspect-4/3 w-full object-cover"
              loading="lazy"
            />
          </figure>
        </section>
      )}
    </div>
  );
}

function divisionAgeBadge(ageRange: string, fallback: string) {
  return ageRange.trim() ? ageRange : fallback;
}