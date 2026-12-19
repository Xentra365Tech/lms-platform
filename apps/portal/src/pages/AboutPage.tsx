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

const CORE_VALUES = [
  {
    title: "Integrity",
    desc: "Honesty and accountability in classrooms, sports, and community life.",
    icon: ShieldCheck,
  },
  {
    title: "Excellence",
    desc: "Striving for personal best in scholarship, STEM, and creative expression.",
    icon: Award,
  },
  {
    title: "Respect",
    desc: "Celebrating Nigeria's rich cultural diversity and valuing every voice.",
    icon: HeartHandshake,
  },
  {
    title: "Service",
    desc: "Using knowledge to uplift our Lagos neighborhood and wider nation.",
    icon: Sparkles,
  },
];

const LEADERSHIP = [
  {
    role: "Head of School",
    name: "Dr. (Mrs.) Olufunke Babatunde",
    bio: "PhD Educational Leadership (University of Lagos). 24 years leading Nigerian and British-Nigerian schools.",
    image: headPhoto,
  },
  {
    role: "Vice Principal, Academics",
    name: "Mr. Chinedu Okafor",
    bio: "M.Ed. Physics & PGDE. Oversees Cambridge IGCSE, WAEC readiness, and STEM curriculum.",
    image: staffManPhoto,
  },
  {
    role: "Head of Early Years & Primary",
    name: "Mrs. Zainab Ibrahim",
    bio: "AMI Montessori Diploma & B.Ed. Leads our Creche, Nursery, and Key Stage 1–2 pastoral teams.",
    image: staffWomanPhoto,
  },
];

export default function AboutPage() {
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
          Founded in 1998 in Ikeja GRA, Meadowbrook Hall School has grown from a
          24-pupil nursery into one of Lagos&apos;s most respected
          British-Nigerian schools.
        </p>
      </div>

      <section className="grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 md:grid-cols-2">
        <div className="space-y-3 text-sm leading-relaxed text-slate-600">
          <h2 className="text-xl font-bold text-slate-900">
            28 Years of Shaping Principled Leaders
          </h2>
          <p>
            Established by Chief (Mrs.) Abimbola Olatunji in September 1998,
            Meadowbrook Hall began with a clear conviction: Nigerian children
            deserve an education that matches global academic benchmarks while
            staying deeply anchored in community, respect, and civic
            responsibility.
          </p>
          <p>
            Today, our purpose-built 4-acre campus hosts Early Years, Primary,
            and Senior Secondary divisions, accredited by the Lagos State
            Ministry of Education, WAEC, NECO, and Cambridge Assessment
            International Education.
          </p>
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
            To provide an inspiring, inclusive learning environment where
            every student develops intellectual curiosity, moral integrity,
            and practical skills to thrive in university and society.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <span className="grid size-9 place-items-center rounded-lg bg-rose-50 text-[#881337]">
            <Eye size={18} />
          </span>
          <h2 className="mt-3 text-base font-bold text-slate-900">Our Vision</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            To be West Africa&apos;s benchmark for holistic British-Nigerian
            education—recognized for academic rigor, creative arts, and
            graduates who lead with empathy.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">Core Values</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <span className="grid size-8 place-items-center rounded-lg bg-rose-50 text-[#881337]">
                  <Icon size={16} />
                </span>
                <h3 className="mt-3 text-sm font-bold text-slate-900">
                  {value.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {value.desc}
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
          {LEADERSHIP.map((leader) => (
            <div
              key={leader.name}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <div className="relative">
                <img
                  src={leader.image}
                  alt={`Portrait of ${leader.name}`}
                  className="aspect-4/3 w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <p className="text-[11px] font-semibold text-[#881337]">
                  {leader.role}
                </p>
                <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                  {leader.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {leader.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
