import { useEffect, useState } from "react";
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
  ChevronLeft,
} from "lucide-react";
import heroPhoto from "../assets/school/hero-students.jpg";
import headPhoto from "../assets/school/head-of-school.jpg";
import culturalPhoto from "../assets/school/news-cultural-nigeria.jpg";
import roboticsPhoto from "../assets/school/news-robotics.jpg";
import { useSiteContent } from "../context/SiteContentContext";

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

const FALLBACK_NEWS_IMAGES = [culturalPhoto, roboticsPhoto];

export default function HomePage() {
  const { content } = useSiteContent();
  const { schoolInfo, headWelcome, stats, news } = content;

  const slides =
    schoolInfo.heroSlides && schoolInfo.heroSlides.length > 0
      ? schoolInfo.heroSlides
      : [
          schoolInfo.heroImage || heroPhoto,
          heroPhoto,
          heroPhoto,
          heroPhoto,
          heroPhoto,
        ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [slides.length, isPaused]);

  const activeIndex = currentSlide % slides.length;

  const goPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div>
      <section
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative isolate flex min-h-125 items-center overflow-hidden bg-slate-950 text-white sm:min-h-140"
      >
        {/* Stacked Carousel Slides with Smooth Fade */}
        {slides.map((slideSrc, idx) => (
          <img
            key={`hero-slide-${idx}`}
            src={slideSrc || heroPhoto}
            alt={`Meadowbrook Hall campus highlight ${idx + 1}`}
            onError={(e) => {
              if (e.currentTarget.src !== heroPhoto) {
                e.currentTarget.src = heroPhoto;
              }
            }}
            className={`absolute inset-0 -z-20 h-full w-full object-cover object-center transition-opacity duration-700 ${
              idx === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950/85 via-slate-950/60 to-slate-950/15"
        />

        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#881337] px-3 py-1 text-xs font-semibold">
              {schoolInfo.admissionsBadge}
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {schoolInfo.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              “{schoolInfo.tagline}” Nurturing curious minds and principled
              leaders from Creche to Senior Secondary in {schoolInfo.location}.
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

          {/* Carousel Controls & Slide Dots */}
          {slides.length > 1 && (
            <div className="mt-10 flex items-center justify-between">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Hero slides"
              >
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-selected={idx === activeIndex}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-8 bg-[#881337]"
                        : "w-2.5 bg-white/50 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="grid size-9 place-items-center rounded-full border border-white/25 bg-slate-950/50 text-white backdrop-blur-xs transition hover:bg-[#881337]"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="grid size-9 place-items-center rounded-full border border-white/25 bg-slate-950/50 text-white backdrop-blur-xs transition hover:bg-[#881337]"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-14">
        <h2 className="text-xl font-bold text-slate-900">
          Explore {schoolInfo.shortName}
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
            <p className="text-3xl font-extrabold">{stats.students}</p>
            <p className="mt-1 text-xs text-rose-100">Enrolled Students</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold">{stats.educators}</p>
            <p className="mt-1 text-xs text-rose-100">Qualified Educators</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold">{stats.years}</p>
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
                src={headWelcome.image || headPhoto}
                alt={`Portrait of ${headWelcome.name}`}
                onError={(e) => {
                  if (e.currentTarget.src !== headPhoto) {
                    e.currentTarget.src = headPhoto;
                  }
                }}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </figure>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#881337]">
                {headWelcome.roleTitle}
              </p>
              <h2 className="text-base font-bold text-slate-900">
                {headWelcome.name}
              </h2>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            “{headWelcome.message}”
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
            {news.slice(0, 2).map((item, idx) => (
              <Link
                key={item.id}
                to="/news"
                className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-[#FAF9F7] p-3 transition hover:border-rose-200 sm:gap-3.5"
              >
                <img
                  src={item.image || FALLBACK_NEWS_IMAGES[idx] || culturalPhoto}
                  alt={item.title}
                  className="h-16 w-20 flex-none rounded-lg object-cover sm:w-24"
                  onError={(e) => {
                    const fallback = FALLBACK_NEWS_IMAGES[idx] || culturalPhoto;
                    if (e.currentTarget.src !== fallback) {
                      e.currentTarget.src = fallback;
                    }
                  }}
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