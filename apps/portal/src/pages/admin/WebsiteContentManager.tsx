import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  ExternalLink,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import { useSiteContent } from "../../context/SiteContentContext";
import ImagePickerField from "../../components/ImagePickerField";
import type {
  AcademicDivision,
  EventItem,
  GalleryHighlight,
  KeyDateItem,
  NewsItem,
  StaffMember,
  TuitionItem,
} from "../../types/site";

type TabKey =
  | "general"
  | "about"
  | "academics"
  | "admissions"
  | "news"
  | "staff"
  | "gallery";

export default function WebsiteContentManager() {
  const { content, updateAllSections, resetContent } = useSiteContent();
  const [activeTab, setActiveTab] = useState<TabKey>("general");
  const [savedBanner, setSavedBanner] = useState(false);

  // Draft states synced with latest SiteContent
  const [schoolInfo, setSchoolInfo] = useState(content.schoolInfo);
  const [headWelcome, setHeadWelcome] = useState(content.headWelcome);
  const [stats, setStats] = useState(content.stats);
  const [about, setAbout] = useState(content.about);
  const [academics, setAcademics] = useState<AcademicDivision[]>(
    content.academics,
  );
  const [tuition, setTuition] = useState<TuitionItem[]>(content.tuition);
  const [keyDates, setKeyDates] = useState<KeyDateItem[]>(content.keyDates);
  const [news, setNews] = useState<NewsItem[]>(content.news);
  const [events, setEvents] = useState<EventItem[]>(content.upcomingEvents);
  const [staff, setStaff] = useState<StaffMember[]>(content.staff);
  const [gallery, setGallery] = useState<GalleryHighlight[]>(
    content.galleryHighlights,
  );

  useEffect(() => {
    setSchoolInfo(content.schoolInfo);
    setHeadWelcome(content.headWelcome);
    setStats(content.stats);
    setAbout(content.about);
    setAcademics(content.academics);
    setTuition(content.tuition);
    setKeyDates(content.keyDates);
    setNews(content.news);
    setEvents(content.upcomingEvents);
    setStaff(content.staff);
    setGallery(content.galleryHighlights);
  }, [content]);

  const notifySaved = () => {
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const handleSaveAll = () => {
    const normalizedSlides =
      schoolInfo.heroSlides && schoolInfo.heroSlides.length > 0
        ? schoolInfo.heroSlides
        : [schoolInfo.heroImage, "", "", "", ""];

    updateAllSections({
      schoolInfo: {
        ...schoolInfo,
        heroImage: normalizedSlides[0] || schoolInfo.heroImage,
        heroSlides: normalizedSlides,
      },
      headWelcome,
      stats,
      about,
      academics,
      tuition,
      keyDates,
      news,
      upcomingEvents: events,
      staff,
      galleryHighlights: gallery,
    });
    notifySaved();
  };

  const handleReset = () => {
    if (!window.confirm("Reset all public website content back to defaults?")) {
      return;
    }
    resetContent();
    notifySaved();
  };

  const tabs: { key: TabKey; label: string }[] = [
    { key: "general", label: "Home & Contact" },
    { key: "about", label: "About Us" },
    { key: "academics", label: "Academics" },
    { key: "admissions", label: "Admissions & Tuition" },
    { key: "news", label: "News & Events" },
    { key: "staff", label: "Staff Directory" },
    { key: "gallery", label: "Gallery" },
  ];

  const heroSlides =
    schoolInfo.heroSlides && schoolInfo.heroSlides.length > 0
      ? schoolInfo.heroSlides
      : [schoolInfo.heroImage, "", "", "", ""];

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Public Website CMS
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Edit banners, pages, tuition, news, staff, and gallery photos across
            the public school site.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/"
            className="btn btn-ghost border border-slate-200 bg-white text-xs text-slate-700 hover:bg-indigo-50 hover:text-brand"
          >
            <ExternalLink size={14} /> View Public Site
          </Link>
          <button
            type="button"
            onClick={handleReset}
            className="btn btn-ghost border border-slate-200 bg-white text-xs text-slate-600"
          >
            <RotateCcw size={14} /> Reset Defaults
          </button>
          <button
            type="button"
            onClick={handleSaveAll}
            className="btn btn-primary text-xs"
          >
            <Save size={14} /> Publish Changes
          </button>
        </div>
      </div>

      {savedBanner && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <span className="flex items-center gap-2">
            <Check size={16} /> Changes published! Open the public website to
            see your updates live.
          </span>
          <Link to="/" className="underline hover:text-emerald-950">
            Go to Homepage →
          </Link>
        </div>
      )}

      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActiveTab(t.key)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === t.key
                ? "bg-brand text-white"
                : "bg-white text-slate-600 hover:bg-indigo-50 hover:text-brand"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: HOME, HERO CAROUSEL & CONTACT */}
      {activeTab === "general" && (
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-xs">
          <h2 className="text-sm font-bold text-slate-900">
            Homepage Hero Carousel &amp; School Identity
          </h2>

          <div className="space-y-3">
            <p className="font-semibold text-slate-700">
              Homepage Hero Carousel Slides (5 Images)
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              {heroSlides.map((slideImg, slideIdx) => (
                <ImagePickerField
                  key={slideIdx}
                  label={`Slide ${slideIdx + 1} Photo`}
                  value={slideImg}
                  aspectClass="h-24 w-36"
                  onChange={(nextImg) => {
                    const updatedSlides = [...heroSlides];
                    updatedSlides[slideIdx] = nextImg;
                    setSchoolInfo({
                      ...schoolInfo,
                      heroImage:
                        slideIdx === 0 ? nextImg : schoolInfo.heroImage,
                      heroSlides: updatedSlides,
                    });
                  }}
                />
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="font-semibold text-slate-700">
              Portal Login Background Photo
            </p>
            <ImagePickerField
              label="Login Page Campus Photo"
              value={schoolInfo.loginPhoto ?? ""}
              aspectClass="h-24 w-36"
              onChange={(nextImg) =>
                setSchoolInfo({
                  ...schoolInfo,
                  loginPhoto: nextImg,
                })
              }
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 font-semibold text-slate-700">
              Full School Name
              <input
                value={schoolInfo.name}
                onChange={(e) =>
                  setSchoolInfo({ ...schoolInfo, name: e.target.value })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="grid gap-1 font-semibold text-slate-700">
              Short Name (Navbar)
              <input
                value={schoolInfo.shortName}
                onChange={(e) =>
                  setSchoolInfo({ ...schoolInfo, shortName: e.target.value })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="grid gap-1 font-semibold text-slate-700">
              School Motto / Tagline
              <input
                value={schoolInfo.tagline}
                onChange={(e) =>
                  setSchoolInfo({ ...schoolInfo, tagline: e.target.value })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="grid gap-1 font-semibold text-slate-700">
              Hero Admissions Badge
              <input
                value={schoolInfo.admissionsBadge}
                onChange={(e) =>
                  setSchoolInfo({
                    ...schoolInfo,
                    admissionsBadge: e.target.value,
                  })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
          </div>

          <h2 className="pt-2 text-sm font-bold text-slate-900">
            Head of School Welcome Card (Homepage)
          </h2>
          <div className="space-y-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
            <ImagePickerField
              label="Head of School Portrait"
              value={headWelcome.image}
              aspectClass="h-24 w-24"
              onChange={(nextImg) =>
                setHeadWelcome({ ...headWelcome, image: nextImg })
              }
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="grid gap-1 font-semibold text-slate-700">
                Section Label
                <input
                  value={headWelcome.roleTitle}
                  onChange={(e) =>
                    setHeadWelcome({
                      ...headWelcome,
                      roleTitle: e.target.value,
                    })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-normal outline-none focus:border-brand"
                />
              </label>
              <label className="grid gap-1 font-semibold text-slate-700">
                Head of School Name
                <input
                  value={headWelcome.name}
                  onChange={(e) =>
                    setHeadWelcome({ ...headWelcome, name: e.target.value })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-normal outline-none focus:border-brand"
                />
              </label>
            </div>
            <label className="grid gap-1 font-semibold text-slate-700">
              Welcome Message
              <textarea
                rows={3}
                value={headWelcome.message}
                onChange={(e) =>
                  setHeadWelcome({ ...headWelcome, message: e.target.value })
                }
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
          </div>

          <h2 className="pt-2 text-sm font-bold text-slate-900">
            Homepage Statistics Strip
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="grid gap-1 font-semibold text-slate-700">
              Enrolled Students
              <input
                value={stats.students}
                onChange={(e) =>
                  setStats({ ...stats, students: e.target.value })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="grid gap-1 font-semibold text-slate-700">
              Qualified Educators
              <input
                value={stats.educators}
                onChange={(e) =>
                  setStats({ ...stats, educators: e.target.value })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="grid gap-1 font-semibold text-slate-700">
              Years of Excellence
              <input
                value={stats.years}
                onChange={(e) => setStats({ ...stats, years: e.target.value })}
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
          </div>

          <h2 className="pt-2 text-sm font-bold text-slate-900">
            Contact &amp; Footer Details
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 font-semibold text-slate-700 sm:col-span-2">
              Campus Address
              <input
                value={schoolInfo.address}
                onChange={(e) =>
                  setSchoolInfo({ ...schoolInfo, address: e.target.value })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="grid gap-1 font-semibold text-slate-700">
              Admissions Phone
              <input
                value={schoolInfo.admissionsPhone}
                onChange={(e) =>
                  setSchoolInfo({
                    ...schoolInfo,
                    admissionsPhone: e.target.value,
                  })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="grid gap-1 font-semibold text-slate-700">
              Front Desk Phone
              <input
                value={schoolInfo.frontDeskPhone}
                onChange={(e) =>
                  setSchoolInfo({
                    ...schoolInfo,
                    frontDeskPhone: e.target.value,
                  })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="grid gap-1 font-semibold text-slate-700">
              Admissions Email
              <input
                value={schoolInfo.admissionsEmail}
                onChange={(e) =>
                  setSchoolInfo({
                    ...schoolInfo,
                    admissionsEmail: e.target.value,
                  })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="grid gap-1 font-semibold text-slate-700">
              General Info Email
              <input
                value={schoolInfo.infoEmail}
                onChange={(e) =>
                  setSchoolInfo({ ...schoolInfo, infoEmail: e.target.value })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="grid gap-1 font-semibold text-slate-700">
              Weekday Hours
              <input
                value={schoolInfo.weekdayHours}
                onChange={(e) =>
                  setSchoolInfo({
                    ...schoolInfo,
                    weekdayHours: e.target.value,
                  })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="grid gap-1 font-semibold text-slate-700">
              Saturday Hours
              <input
                value={schoolInfo.saturdayHours}
                onChange={(e) =>
                  setSchoolInfo({
                    ...schoolInfo,
                    saturdayHours: e.target.value,
                  })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
          </div>
        </div>
      )}

      {/* TAB 2: ABOUT US */}
      {activeTab === "about" && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-xs">
          <h2 className="text-sm font-bold text-slate-900">
            About Us Page Content
          </h2>
          <label className="grid gap-1 font-semibold text-slate-700">
            Page Intro Subtitle
            <textarea
              rows={2}
              value={about.heroSubtitle}
              onChange={(e) =>
                setAbout({ ...about, heroSubtitle: e.target.value })
              }
              className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
            />
          </label>
          <label className="grid gap-1 font-semibold text-slate-700">
            Heritage Heading
            <input
              value={about.historyTitle}
              onChange={(e) =>
                setAbout({ ...about, historyTitle: e.target.value })
              }
              className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
            />
          </label>
          <label className="grid gap-1 font-semibold text-slate-700">
            School History Paragraphs (separate paragraphs with a new line)
            <textarea
              rows={4}
              value={about.historyBody}
              onChange={(e) =>
                setAbout({ ...about, historyBody: e.target.value })
              }
              className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 font-semibold text-slate-700">
              Mission Statement
              <textarea
                rows={3}
                value={about.mission}
                onChange={(e) =>
                  setAbout({ ...about, mission: e.target.value })
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="grid gap-1 font-semibold text-slate-700">
              Vision Statement
              <textarea
                rows={3}
                value={about.vision}
                onChange={(e) => setAbout({ ...about, vision: e.target.value })}
                className="rounded-lg border border-slate-200 px-3 py-2 font-normal outline-none focus:border-brand"
              />
            </label>
          </div>
          <div className="space-y-2">
            <p className="font-semibold text-slate-700">Core Values</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {about.values.map((val, idx) => (
                <input
                  key={idx}
                  value={val}
                  onChange={(e) => {
                    const next = [...about.values];
                    next[idx] = e.target.value;
                    setAbout({ ...about, values: next });
                  }}
                  className="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-brand"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ACADEMICS */}
      {activeTab === "academics" && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs">
          <h2 className="text-sm font-bold text-slate-900">
            Academic Divisions (Creche to Secondary)
          </h2>
          {academics.map((div, idx) => (
            <div
              key={div.id}
              className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  value={div.label}
                  onChange={(e) => {
                    const next = [...academics];
                    next[idx] = { ...div, label: e.target.value };
                    setAcademics(next);
                  }}
                  placeholder="Division Title"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-bold outline-none focus:border-brand"
                />
                <input
                  value={div.ageRange}
                  onChange={(e) => {
                    const next = [...academics];
                    next[idx] = { ...div, ageRange: e.target.value };
                    setAcademics(next);
                  }}
                  placeholder="Age Range"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 outline-none focus:border-brand"
                />
              </div>
              <textarea
                rows={2}
                value={div.summary}
                onChange={(e) => {
                  const next = [...academics];
                  next[idx] = { ...div, summary: e.target.value };
                  setAcademics(next);
                }}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 outline-none focus:border-brand"
              />
              <div className="space-y-1.5">
                <p className="font-semibold text-slate-600">
                  Core Learning Areas
                </p>
                {div.highlights.map((hl, hIdx) => (
                  <input
                    key={hIdx}
                    value={hl}
                    onChange={(e) => {
                      const nextHighlights = [...div.highlights];
                      nextHighlights[hIdx] = e.target.value;
                      const next = [...academics];
                      next[idx] = { ...div, highlights: nextHighlights };
                      setAcademics(next);
                    }}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 outline-none focus:border-brand"
                  />
                ))}
              </div>
              <ImagePickerField
                label="Division Banner Photo"
                value={div.image}
                onChange={(nextImg) => {
                  const next = [...academics];
                  next[idx] = { ...div, image: nextImg };
                  setAcademics(next);
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: ADMISSIONS & TUITION */}
      {activeTab === "admissions" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs">
            <h2 className="text-sm font-bold text-slate-900">
              Termly Tuition Schedule
            </h2>
            {tuition.map((row, idx) => (
              <div key={row.division} className="grid grid-cols-2 gap-3">
                <input
                  value={row.division}
                  onChange={(e) => {
                    const next = [...tuition];
                    next[idx] = { ...row, division: e.target.value };
                    setTuition(next);
                  }}
                  className="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-brand"
                />
                <input
                  value={row.fee}
                  onChange={(e) => {
                    const next = [...tuition];
                    next[idx] = { ...row, fee: e.target.value };
                    setTuition(next);
                  }}
                  className="rounded-lg border border-slate-200 px-3 py-2 font-bold outline-none focus:border-brand"
                />
              </div>
            ))}
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                Admissions Key Dates
              </h2>
              <button
                type="button"
                onClick={() =>
                  setKeyDates([
                    ...keyDates,
                    {
                      id: Date.now(),
                      label: "New Screening Date",
                      date: "01 AUG 2026",
                    },
                  ])
                }
                className="btn btn-ghost text-xs text-brand hover:bg-indigo-50"
              >
                <Plus size={14} /> Add Date
              </button>
            </div>
            {keyDates.map((d, idx) => (
              <div key={d.id} className="flex items-center gap-2">
                <input
                  value={d.label}
                  onChange={(e) => {
                    const next = [...keyDates];
                    next[idx] = { ...d, label: e.target.value };
                    setKeyDates(next);
                  }}
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-brand"
                />
                <input
                  value={d.date}
                  onChange={(e) => {
                    const next = [...keyDates];
                    next[idx] = { ...d, date: e.target.value };
                    setKeyDates(next);
                  }}
                  className="w-32 rounded-lg border border-slate-200 px-3 py-2 font-bold outline-none focus:border-brand"
                />
                <button
                  type="button"
                  onClick={() =>
                    setKeyDates(keyDates.filter((item) => item.id !== d.id))
                  }
                  className="btn btn-ghost p-1.5 text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: NEWS & EVENTS */}
      {activeTab === "news" && (
        <div className="space-y-6">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                News Stories (First item is featured)
              </h2>
              <button
                type="button"
                onClick={() =>
                  setNews([
                    {
                      id: Date.now(),
                      category: "Announcement",
                      date: "20 DEC 2026",
                      title: "New Campus Update",
                      summary: "Enter story summary here...",
                      image: "",
                    },
                    ...news,
                  ])
                }
                className="btn btn-primary text-xs"
              >
                <Plus size={14} /> Post News
              </button>
            </div>

            {news.map((item, idx) => (
              <div
                key={item.id}
                className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="flex flex-wrap gap-2">
                  <input
                    value={item.category}
                    onChange={(e) => {
                      const next = [...news];
                      next[idx] = { ...item, category: e.target.value };
                      setNews(next);
                    }}
                    placeholder="Category"
                    className="w-32 rounded-lg border border-slate-200 bg-white px-3 py-1.5 outline-none focus:border-brand"
                  />
                  <input
                    value={item.date}
                    onChange={(e) => {
                      const next = [...news];
                      next[idx] = { ...item, date: e.target.value };
                      setNews(next);
                    }}
                    placeholder="Date"
                    className="w-32 rounded-lg border border-slate-200 bg-white px-3 py-1.5 outline-none focus:border-brand"
                  />
                  <input
                    value={item.title}
                    onChange={(e) => {
                      const next = [...news];
                      next[idx] = { ...item, title: e.target.value };
                      setNews(next);
                    }}
                    placeholder="Headline"
                    className="min-w-48 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-bold outline-none focus:border-brand"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setNews(news.filter((n) => n.id !== item.id))
                    }
                    className="btn btn-ghost p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={item.summary}
                  onChange={(e) => {
                    const next = [...news];
                    next[idx] = { ...item, summary: e.target.value };
                    setNews(next);
                  }}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 outline-none focus:border-brand"
                />
                <ImagePickerField
                  label="Story Cover Image"
                  value={item.image}
                  onChange={(nextImg) => {
                    const next = [...news];
                    next[idx] = { ...item, image: nextImg };
                    setNews(next);
                  }}
                />
              </div>
            ))}
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                Upcoming Events Sidebar
              </h2>
              <button
                type="button"
                onClick={() =>
                  setEvents([
                    ...events,
                    {
                      id: Date.now(),
                      month: "MAR",
                      day: "10",
                      title: "Open House Day",
                      meta: "9:00 AM • Campus",
                    },
                  ])
                }
                className="btn btn-ghost text-xs text-brand hover:bg-indigo-50"
              >
                <Plus size={14} /> Add Event
              </button>
            </div>
            {events.map((ev, idx) => (
              <div key={ev.id} className="flex flex-wrap items-center gap-2">
                <input
                  value={ev.month}
                  onChange={(e) => {
                    const next = [...events];
                    next[idx] = { ...ev, month: e.target.value.toUpperCase() };
                    setEvents(next);
                  }}
                  maxLength={3}
                  className="w-16 rounded-lg border border-slate-200 px-2.5 py-2 text-center font-bold uppercase outline-none focus:border-brand"
                />
                <input
                  value={ev.day}
                  onChange={(e) => {
                    const next = [...events];
                    next[idx] = { ...ev, day: e.target.value };
                    setEvents(next);
                  }}
                  maxLength={2}
                  className="w-14 rounded-lg border border-slate-200 px-2.5 py-2 text-center font-bold outline-none focus:border-brand"
                />
                <input
                  value={ev.title}
                  onChange={(e) => {
                    const next = [...events];
                    next[idx] = { ...ev, title: e.target.value };
                    setEvents(next);
                  }}
                  className="min-w-44 flex-1 rounded-lg border border-slate-200 px-3 py-2 font-semibold outline-none focus:border-brand"
                />
                <input
                  value={ev.meta}
                  onChange={(e) => {
                    const next = [...events];
                    next[idx] = { ...ev, meta: e.target.value };
                    setEvents(next);
                  }}
                  className="min-w-44 flex-1 rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-brand"
                />
                <button
                  type="button"
                  onClick={() =>
                    setEvents(events.filter((item) => item.id !== ev.id))
                  }
                  className="btn btn-ghost p-1.5 text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: STAFF DIRECTORY */}
      {activeTab === "staff" && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              Leadership &amp; Faculty Directory
            </h2>
            <button
              type="button"
              onClick={() =>
                setStaff([
                  ...staff,
                  {
                    id: Date.now(),
                    name: "New Faculty Member",
                    title: "Subject Teacher",
                    dept: "Sciences",
                    bio: "Educator profile and teaching focus.",
                    image: "",
                  },
                ])
              }
              className="btn btn-primary text-xs"
            >
              <Plus size={14} /> Add Staff Member
            </button>
          </div>
          {staff.map((person, idx) => (
            <div
              key={person.id}
              className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="grid gap-2 sm:grid-cols-3">
                <input
                  value={person.name}
                  onChange={(e) => {
                    const next = [...staff];
                    next[idx] = { ...person, name: e.target.value };
                    setStaff(next);
                  }}
                  placeholder="Full Name"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-bold outline-none focus:border-brand"
                />
                <input
                  value={person.title}
                  onChange={(e) => {
                    const next = [...staff];
                    next[idx] = { ...person, title: e.target.value };
                    setStaff(next);
                  }}
                  placeholder="Role Title"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 outline-none focus:border-brand"
                />
                <div className="flex gap-2">
                  <input
                    value={person.dept}
                    onChange={(e) => {
                      const next = [...staff];
                      next[idx] = { ...person, dept: e.target.value };
                      setStaff(next);
                    }}
                    placeholder="Department"
                    className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 outline-none focus:border-brand"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setStaff(staff.filter((s) => s.id !== person.id))
                    }
                    className="btn btn-ghost p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
              <input
                value={person.bio}
                onChange={(e) => {
                  const next = [...staff];
                  next[idx] = { ...person, bio: e.target.value };
                  setStaff(next);
                }}
                placeholder="Short bio"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 outline-none focus:border-brand"
              />
              <ImagePickerField
                label="Faculty Portrait"
                value={person.image ?? ""}
                aspectClass="h-24 w-24"
                onChange={(nextImg) => {
                  const next = [...staff];
                  next[idx] = { ...person, image: nextImg };
                  setStaff(next);
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* TAB 7: GALLERY */}
      {activeTab === "gallery" && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Gallery Highlights
              </h2>
              <p className="text-[11px] text-slate-400">
                The first photo in each album automatically becomes that
                album&apos;s cover thumbnail.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setGallery([
                  {
                    id: Date.now(),
                    album: "cultural",
                    title: "New Campus Photo",
                    caption: "Photo caption description.",
                    image: "",
                  },
                  ...gallery,
                ])
              }
              className="btn btn-primary text-xs"
            >
              <Plus size={14} /> Add Photo
            </button>
          </div>
          {gallery.map((item, idx) => (
            <div
              key={item.id}
              className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="grid gap-2 sm:grid-cols-3">
                <select
                  value={item.album}
                  onChange={(e) => {
                    const next = [...gallery];
                    next[idx] = {
                      ...item,
                      album: e.target.value as GalleryHighlight["album"],
                    };
                    setGallery(next);
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 outline-none focus:border-brand"
                >
                  <option value="cultural">Culture &amp; Heritage</option>
                  <option value="sports">Sports &amp; Movement</option>
                  <option value="early-years">Creche &amp; Nursery</option>
                  <option value="stem">Science &amp; Robotics</option>
                </select>
                <input
                  value={item.title}
                  onChange={(e) => {
                    const next = [...gallery];
                    next[idx] = { ...item, title: e.target.value };
                    setGallery(next);
                  }}
                  placeholder="Photo Title"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-bold outline-none focus:border-brand"
                />
                <div className="flex gap-2">
                  <input
                    value={item.caption}
                    onChange={(e) => {
                      const next = [...gallery];
                      next[idx] = { ...item, caption: e.target.value };
                      setGallery(next);
                    }}
                    placeholder="Caption"
                    className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 outline-none focus:border-brand"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setGallery(gallery.filter((g) => g.id !== item.id))
                    }
                    className="btn btn-ghost p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
              <ImagePickerField
                label="Gallery Photo"
                value={item.image}
                onChange={(nextImg) => {
                  const next = [...gallery];
                  next[idx] = { ...item, image: nextImg };
                  setGallery(next);
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}