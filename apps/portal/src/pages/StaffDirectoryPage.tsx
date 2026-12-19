import { useState } from "react";
import { Link } from "react-router-dom";
import womanPhoto from "../assets/school/staff-01-female.jpg";
import manPhoto from "../assets/school/staff-02-male.jpg";
import headPhoto from "../assets/school/head-of-school.jpg";


const STAFF = [
  {
    name: "Dr. Olufunke Babatunde",
    title: "Head of School",
    dept: "Educational Leadership",
    bio: "Leads whole-school academic standards, accreditation, and parent partnerships across all divisions.",
    image: headPhoto,
  },
  {
    name: "Mr. Chinedu Okafor",
    title: "Vice Principal",
    dept: "Physics & Further Maths",
    bio: "Coordinates Senior Secondary examination readiness, lab safety, and STEM competitions.",
    image: manPhoto,
  },
  {
    name: "Mrs. Zainab Ibrahim",
    title: "Division Coordinator",
    dept: "Montessori & Literacy",
    bio: "Oversees early years phonics, reading intervention, and classroom pastoral care.",
    image: womanPhoto,
  },
  {
    name: "Mr. Tunde Adebayo",
    title: "Department Head",
    dept: "Mathematics & Computing",
    bio: "Directs curriculum alignment, coding clubs, and continuous assessment moderation.",
    image: manPhoto,
  },
];

type StaffMember = (typeof STAFF)[number];

export default function StaffDirectoryPage() {
  const [selected, setSelected] = useState<StaffMember | null>(null);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-5 py-12">
      <div>
        <p className="text-[11px] font-semibold text-slate-400">
          <Link to="/" className="hover:text-[#881337]">
            Home
          </Link>{" "}
          / Staff Directory
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
          Staff Directory
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Click any faculty card to view qualifications, teaching philosophy,
          and department bio.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STAFF.map((member) => {
          const isActive = selected?.name === member.name;
          return (
            <button
              key={member.name}
              type="button"
              onClick={() => setSelected(member)}
              className={`overflow-hidden rounded-xl border bg-white text-left transition ${
                isActive
                  ? "border-2 border-[#881337]"
                  : "border-slate-200 hover:shadow-sm"
              }`}
            >
              <div className="relative">
                <img
                  src={member.image}
                  alt={`Portrait of ${member.name}`}
                  className="aspect-4/3 w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <p className="text-[11px] font-semibold text-[#881337]">
                  {member.title}
                </p>
                <h2 className="mt-0.5 text-sm font-bold text-slate-900">
                  {member.name}
                </h2>
                <p className="mt-1 text-xs text-slate-500">{member.dept}</p>
              </div>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-5 text-sm">
          <p className="text-xs font-bold text-[#881337]">
            {selected.title} • {selected.dept}
          </p>
          <h3 className="mt-0.5 font-bold text-slate-900">{selected.name}</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            {selected.bio}
          </p>
        </div>
      )}
    </div>
  );
}
