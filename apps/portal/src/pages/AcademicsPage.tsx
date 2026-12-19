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

const DIVISIONS = [
  {
    id: "creche",
    title: "Creche",
    ages: "Ages 6 months – 2 years",
    badge: "Ages 6 months – 2 years",
    heading: "Creche & Toddler Care",
    desc: "Guided by the British Early Years Foundation Stage (EYFS) and Montessori sensory principles, our Creche provides a calm, hygienic, and stimulating home-away-from-home with a 1:3 caregiver-to-child ratio.",
    learning: [
      "Sensory & Motor Development",
      "Early Language & Storytelling",
      "Music, Rhythm & Movement",
      "Social & Emotional Bonding",
    ],
    facilities: [
      "Air-conditioned Nap Suites",
      "Soft-Play Indoor Courtyard",
      "Pediatric Sick Bay & Nurse",
      "CCTV-Monitored Nursery Wing",
    ],
    image: crechePhoto,
    imageAlt: "Teacher playing with young children",
    icon: Baby,
  },
  {
    id: "nursery",
    title: "Nursery",
    ages: "Ages 2 – 5 years (EYFS)",
    badge: "Ages 2 – 5 years (EYFS)",
    heading: "Nursery & Reception",
    desc: "Play-based inquiry builds early phonics, numeracy confidence, curiosity, and independence before transitioning into Primary.",
    learning: [
      "Synthetic Phonics & Reading Readiness",
      "Hands-On Numeracy & Shapes",
      "Creative Arts & Role Play",
      "Good Habits & Circle Time",
    ],
    facilities: [
      "Montessori Learning Studios",
      "Outdoor Sand & Water Zone",
      "Library Reading Corner",
      "Dedicated Dining Hall",
    ],
    image: nurseryPhoto,
    imageAlt: "Children learning together in class",
    icon: BookOpen,
  },
  {
    id: "primary",
    title: "Primary",
    ages: "Years 1 – 6 (Ages 6 – 11)",
    badge: "Years 1 – 6 (Ages 6 – 11)",
    heading: "Primary School",
    desc: "A balanced British-Nigerian curriculum combining core literacy and mathematics with coding, Yoruba, and sciences.",
    learning: [
      "English, Mathematics & Sciences",
      "Computing & Robotics Foundations",
      "Nigerian Studies & Languages",
      "Music, Art & Athletics",
    ],
    facilities: [
      "Junior ICT & Makerspace",
      "Science Discovery Lab",
      "25m Swimming Pool & Track",
      "Guided Homework Clubs",
    ],
    image: primaryPhoto,
    imageAlt: "Teacher guiding a classroom lesson",
    icon: GraduationCap,
  },
  {
    id: "secondary",
    title: "Secondary",
    ages: "JSS 1 – SSS 3 (WAEC & IGCSE)",
    badge: "JSS 1 – SSS 3 (WAEC & IGCSE)",
    heading: "Secondary College",
    desc: "Rigorous preparation for BECE, WAEC/NECO, and Cambridge IGCSE with university counseling and leadership tracks.",
    learning: [
      "STEM, Humanities & Commerce Tracks",
      "Further Mathematics & Applied ICT",
      "Debate, MUN & Entrepreneurship",
      "Exam Readiness & Mock Clinics",
    ],
    facilities: [
      "Physics, Chemistry & Biology Labs",
      "Digital Research Library",
      "Boarding Houses & Study Halls",
      "University Advisory Center",
    ],
    image: secondaryPhoto,
    imageAlt: "Teacher guiding a student in a science lab",
    icon: Microscope,
  },
];

export default function AcademicsPage() {
  const [activeId, setActiveId] = useState("creche");
  const current = DIVISIONS.find((division) => division.id === activeId) ?? DIVISIONS[0];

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
        {DIVISIONS.map((division) => {
          const Icon = division.icon;
          const selected = division.id === current.id;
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
                {division.title}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                {division.ages}
              </p>
            </button>
          );
        })}
      </div>

      <section className="grid items-start gap-8 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <span className="inline-block rounded-full bg-rose-50 px-3 py-1 text-[11px] font-semibold text-[#881337]">
            {current.badge}
          </span>
          <h2 className="mt-3 text-xl font-bold text-slate-900">
            {current.heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {current.desc}
          </p>

          <div className="mt-6 grid gap-6 text-xs sm:grid-cols-2">
            <div>
              <h3 className="font-bold text-slate-900">Core Learning Areas</h3>
              <ul className="mt-2 space-y-1.5 text-slate-600">
                {current.learning.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Dedicated Facilities</h3>
              <ul className="mt-2 space-y-1.5 text-slate-600">
                {current.facilities.map((item) => (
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
            src={current.image}
            alt={current.imageAlt}
            className="aspect-4/3 w-full object-cover"
            loading="lazy"
          />
        </figure>
      </section>
    </div>
  );
}
