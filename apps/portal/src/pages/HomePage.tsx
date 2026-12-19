import { Link } from "react-router-dom";
import {
  Info,
  BookOpen,
  ClipboardCheck,
  Image,
  Users,
  Newspaper,
  MapPin,
  Lock,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import heroPhoto from "../assets/school/hero-students.jpg";
import headPhoto from "../assets/school/head-of-school.jpg";
import culturalPhoto from "../assets/school/news-cultural-nigeria.jpg";
import roboticsPhoto from "../assets/school/news-robotics.jpg";

const EXPLORE_CARDS = [
  {
    title: "About Us",
    desc: "Our 28-year heritage, mission, values, and leadership team.",
    to: "/about",
    icon: Info,
  },
  {
    title: "Academics",
    desc: "Creche, Nursery, Primary, and Secondary pathways.",
    to: "/academics",
    icon: BookOpen,
  },
  {
    title: "Admissions",
    desc: "Application steps, tuition schedule, key dates, and online form.",
    to: "/admissions",
    icon: ClipboardCheck,
  },
  {
    title: "Gallery",
    desc: "Campus life albums: Inter-House Sports, Graduation, and Labs.",
    to: "/gallery",
    icon: Image,
  },
  {
    title: "Staff Directory",
    desc: "Meet our dedicated educators, coordinators, and subject heads.",
    to: "/staff",
    icon: Users,
  },
  {
    title: "News & Events",
    desc: "Term calendar, cultural day highlights, and PTA updates.",
    to: "/news",
    icon: Newspaper,
  },
  {
    title: "Contact",
    desc: "Ikeja GRA campus map, admissions desk lines, and visiting hours.",
    to: "/contact",
    icon: MapPin,
  },
  {
    title: "Portal Login",
    desc: "Sign in to Admin, Teacher, Student, or Parent portals.",
    to: "/portals",
    icon: Lock,
    highlight: true,
  },
];

const LATEST_NEWS = [
  {
    date: "18 OCT 2026",
    title: "Annual Nigerian Cultural Heritage Day",
    summary:
      "Pupils showcase traditional attire, drama, and cuisine across all three houses.",
    image: culturalPhoto,
    imageAlt: "Nigerian cultural gathering in traditional dress",
  },
  {
    date: "14 NOV 2026",
    title: "STEM & Robotics Fair Open to Parents",
    summary:
      "Join our senior secondary scholars as they present solar and agritech prototypes.",
    image: roboticsPhoto,
    imageAlt: "Robotics model",
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="relative isolate flex min-h-125 items-center overflow-hidden bg-slate-950 text-white sm:min-h-140">
        <img
          src={heroPhoto}
          alt="Students walking together to school"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950/85 via-slate-950/60 to-slate-950/15"
        />
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#881337] px-3 py-1 text-xs font-semibold">
              2026/2027 Admissions Open
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Meadowbrook Hall School
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              “Rooted in Truth, Built for Tomorrow.” Nurturing curious minds and
              principled leaders from Creche to Senior Secondary in Ikeja GRA,
              Lagos.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#881337] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#70102d]"
              >
                Apply Now <ArrowRight size={14} />
              </Link>
              <Link
                to="/about"
                className="rounded-lg bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
              >
                Discover Our School
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-14">
        <h2 className="text-xl font-bold text-slate-900">
          Explore Meadowbrook Hall
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Jump directly to any department, campus life showcase, or digital
          portal.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPLORE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                to={card.to}
                className={`rounded-xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${
                  card.highlight
                    ? "border-[#881337] bg-[#881337] text-white"
                    : "border-slate-200 bg-white text-slate-800"
                }`}
              >
                <span
                  className={`grid size-8 place-items-center rounded-lg ${
                    card.highlight
                      ? "bg-white/15 text-white"
                      : "bg-rose-50 text-[#881337]"
                  }`}
                >
                  <Icon size={16} />
                </span>
                <h3 className="mt-3 text-sm font-bold">{card.title}</h3>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    card.highlight ? "text-rose-100" : "text-slate-500"
                  }`}
                >
                  {card.desc}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-[#881337] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-10 text-center sm:grid-cols-3 sm:px-5">
          <div>
            <p className="text-3xl font-extrabold">1,420+</p>
            <p className="mt-1 text-xs text-rose-100">Enrolled Students</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold">118</p>
            <p className="mt-1 text-xs text-rose-100">Qualified Educators</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold">28 Years</p>
            <p className="mt-1 text-xs text-rose-100">
              Academic Excellence in Lagos
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-5 sm:py-14 lg:grid-cols-[1.05fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex items-center gap-3.5">
            <figure className="relative size-14 flex-none overflow-hidden rounded-full bg-rose-50">
              <img
                src={headPhoto}
                alt="Portrait of the Head of School"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </figure>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#881337]">
                Welcome from the Head of School
              </p>
              <h2 className="text-base font-bold text-slate-900">
                Dr. (Mrs.) Olufunke Babatunde
              </h2>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            “At Meadowbrook Hall School, every child is known by name and
            guided to discover their strengths. Whether in our Montessori rooms
            or our Cambridge-accredited science laboratories, we partner
            closely with parents to raise confident, compassionate young
            Nigerians ready for the world.”
          </p>

          <Link
            to="/about"
            className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#881337] hover:underline"
          >
            Read Full Welcome &amp; School Story <ChevronRight size={14} />
          </Link>
        </div>

        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900">
              Latest News &amp; Events
            </h2>
            <Link
              to="/news"
              className="text-xs font-bold text-[#881337] hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="mt-4 space-y-3.5">
            {LATEST_NEWS.map((item) => (
              <Link
                key={item.title}
                to="/news"
                className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-[#FAF9F7] p-3 transition hover:border-rose-200 sm:gap-3.5"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-16 w-20 flex-none rounded-lg object-cover sm:w-24"
                />
                <div className="min-w-0 flex-1 text-xs">
                  <p className="text-[10px] font-bold uppercase text-[#881337]">
                    {item.date}
                  </p>
                  <h3 className="mt-0.5 font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
