import { createContext, useContext, useState, type ReactNode } from "react";
import type { SiteContent } from "../types/site";

import heroPhoto from "../assets/school/hero-students.jpg";
import headPhoto from "../assets/school/head-of-school.jpg";
import womanPhoto from "../assets/school/staff-01-female.jpg";
import manPhoto from "../assets/school/staff-02-male.jpg";
import culturalPhoto from "../assets/school/news-cultural-nigeria.jpg";
import roboticsPhoto from "../assets/school/news-robotics.jpg";
import sportsPhoto from "../assets/school/news-sports.jpg";
import crechePhoto from "../assets/school/division-creche.jpg";
import sciencePhoto from "../assets/school/division-secondary.jpg";
import loginimg from "../assets/school/loginimg.jpeg";

const STORAGE_KEY = "meadowbrook_site_content_v2";

export const DEFAULT_CONTENT: SiteContent = {
  schoolInfo: {
    name: "Meadowbrook Hall School",
    shortName: "Meadowbrook Hall",
    tagline: "Rooted in Truth, Built for Tomorrow.",
    location: "Ikeja GRA, Lagos",
    admissionsBadge: "2026/2027 Admissions Open",
    heroImage: heroPhoto,
    loginPhoto: loginimg,
    heroSlides: [heroPhoto, heroPhoto, heroPhoto, heroPhoto, heroPhoto],
    address: "14 Oduduwa Crescent, Ikeja GRA, Lagos, Nigeria",
    admissionsPhone: "+234 803 456 8920",
    frontDeskPhone: "+234 809 211 4400",
    admissionsEmail: "admissions@meadowbrookhall.edu.ng",
    infoEmail: "info@meadowbrookhall.edu.ng",
    weekdayHours: "Monday – Friday: 7:30 AM – 4:00 PM",
    saturdayHours: "Saturday (Tours by Appointment): 9:00 AM – 1:00 PM",
  },
  headWelcome: {
    name: "Dr. (Mrs.) Olufunke Babatunde",
    roleTitle: "Welcome from the Head of School",
    image: headPhoto,
    message:
      "At Meadowbrook Hall School, every child is known by name and guided to discover their strengths. Whether in our Montessori rooms or our Cambridge-accredited science laboratories, we partner closely with parents to raise confident, compassionate young Nigerians ready for the world.",
  },
  about: {
    heroSubtitle:
      "Founded in 1998 in Ikeja GRA, Meadowbrook Hall has grown from a 24-pupil nursery into one of Lagos's most respected British-Nigerian schools.",
    historyTitle: "28 Years of Shaping Principled Leaders",
    historyBody:
      "Established by Chief (Mrs.) Abimbola Olatunji in September 1998, Meadowbrook Hall began with a clear conviction: Nigerian children deserve an education that matches global academic benchmarks while staying deeply anchored in community, respect, and civic responsibility.\n\nToday, our purpose-built 4-acre campus hosts Early Years, Primary, and Senior Secondary divisions, accredited by the Lagos State Ministry of Education, WAEC, NECO, and Cambridge Assessment International Education.",
    mission:
      "To provide an inspiring, inclusive learning environment where every student develops intellectual curiosity, moral integrity, and practical skills to thrive in university and society.",
    vision:
      "To be West Africa's benchmark for holistic British-Nigerian education—recognized for academic rigor, creative arts, and graduates who lead with empathy.",
    values: ["Integrity", "Excellence", "Respect", "Service"],
  },
  academics: [
    {
      id: "creche",
      label: "Creche & Toddler Care",
      ageRange: "Ages 6 months – 2 years",
      summary:
        "Guided by the British Early Years Foundation Stage (EYFS) and Montessori sensory principles, our Creche provides a calm, hygienic, and stimulating home-away-from-home with a 1:3 caregiver-to-child ratio.",
      highlights: [
        "Sensory & Motor Development",
        "Early Language & Storytelling",
        "Music, Rhythm & Movement",
        "Social & Emotional Bonding",
      ],
      image: crechePhoto,
    },
    {
      id: "nursery",
      label: "Nursery & Reception",
      ageRange: "Ages 2 – 5 years (EYFS)",
      summary:
        "Play-based inquiry builds early phonics, numeracy confidence, curiosity, and independence before transitioning into Primary.",
      highlights: [
        "Synthetic Phonics & Reading Readiness",
        "Hands-On Numeracy & Shapes",
        "Creative Arts & Role Play",
        "Good Habits & Circle Time",
      ],
      image: crechePhoto,
    },
    {
      id: "primary",
      label: "Primary School",
      ageRange: "Years 1 – 6 (Ages 6 – 11)",
      summary:
        "A balanced British-Nigerian curriculum combining core literacy and mathematics with coding, Yoruba, and sciences.",
      highlights: [
        "English, Mathematics & Sciences",
        "Computing & Robotics Foundations",
        "Nigerian Studies & Languages",
        "Music, Art & Athletics",
      ],
      image: heroPhoto,
    },
    {
      id: "secondary",
      label: "Secondary College",
      ageRange: "JSS 1 – SSS 3 (WAEC & IGCSE)",
      summary:
        "Rigorous preparation for BECE, WAEC/NECO, and Cambridge IGCSE with university counseling and leadership tracks.",
      highlights: [
        "STEM, Humanities & Commerce Tracks",
        "Further Mathematics & Applied ICT",
        "Debate, MUN & Entrepreneurship",
        "Exam Readiness & Mock Clinics",
      ],
      image: sciencePhoto,
    },
  ],
  stats: {
    students: "1,420+",
    educators: "118",
    years: "28 Years",
  },
  tuition: [
    { division: "Creche & Toddler", fee: "₦320,000" },
    { division: "Nursery (1–3)", fee: "₦385,000" },
    { division: "Primary (Years 1–6)", fee: "₦460,000" },
    { division: "Secondary (JSS 1–SSS 3)", fee: "₦595,000" },
  ],
  keyDates: [
    { id: 1, label: "First Entrance Screening", date: "14 FEB 2026" },
    { id: 2, label: "Second Entrance Screening", date: "16 MAY 2026" },
    { id: 3, label: "2026/2027 Session Resumption", date: "14 SEP 2026" },
  ],
  news: [
    {
      id: 1,
      category: "Campus Life",
      date: "18 OCT 2026",
      title: "Annual Nigerian Cultural Heritage Day Celebrated in Colour",
      summary:
        "Pupils across Creche, Nursery, Primary, and Secondary came together on the Ikeja GRA main field to celebrate Nigeria's cultural richness with talking drums, traditional attire, and a parent-hosted tasting pavilion.",
      image: culturalPhoto,
    },
    {
      id: 2,
      category: "Academics",
      date: "14 NOV 2026",
      title: "STEM & Robotics Fair Open to Parents",
      summary:
        "Join our senior secondary scholars as they present solar and robotics prototypes.",
      image: roboticsPhoto,
    },
    {
      id: 3,
      category: "Sports",
      date: "02 NOV 2026",
      title: "Crimson House Wins 28th Inter-House Sports",
      summary:
        "Track relays, swimming heats, and house chants filled the Ikeja GRA campus.",
      image: sportsPhoto,
    },
  ],
  upcomingEvents: [
    {
      id: 1,
      month: "DEC",
      day: "18",
      title: "Christmas Carols & Nativity",
      meta: "10:00 AM • Main Auditorium",
    },
    {
      id: 2,
      month: "JAN",
      day: "12",
      title: "Last Term Resumption",
      meta: "7:45 AM • All Divisions",
    },
    {
      id: 3,
      month: "FEB",
      day: "14",
      title: "Entrance Screening Day",
      meta: "9:00 AM • Exam Hall",
    },
  ],
  staff: [
    {
      id: 1,
      name: "Dr. Olufunke Babatunde",
      title: "Head of School",
      dept: "Educational Leadership",
      bio: "Leads whole-school academic standards, accreditation, and parent partnerships across all divisions.",
      image: headPhoto,
    },
    {
      id: 2,
      name: "Mr. Chinedu Okafor",
      title: "Vice Principal",
      dept: "Physics & Further Maths",
      bio: "Coordinates Senior Secondary examination readiness, lab safety, and STEM competitions.",
      image: manPhoto,
    },
    {
      id: 3,
      name: "Mrs. Zainab Ibrahim",
      title: "Division Coordinator",
      dept: "Montessori & Literacy",
      bio: "Oversees early years phonics, reading intervention, and classroom pastoral care.",
      image: womanPhoto,
    },
    {
      id: 4,
      name: "Mr. Tunde Adebayo",
      title: "Department Head",
      dept: "Mathematics & Computing",
      bio: "Directs curriculum alignment, coding clubs, and continuous assessment moderation.",
      image: manPhoto,
    },
  ],
  galleryHighlights: [
    {
      id: 1,
      album: "early-years",
      title: "A School Day Begins",
      caption: "Students walking to school.",
      image: heroPhoto,
    },
    {
      id: 2,
      album: "sports",
      title: "Track & Field",
      caption: "A school track race.",
      image: sportsPhoto,
    },
    {
      id: 3,
      album: "cultural",
      title: "Culture & Heritage",
      caption: "A Nigerian community gathering.",
      image: culturalPhoto,
    },
    {
      id: 4,
      album: "early-years",
      title: "Learning Through Play",
      caption: "A teacher and young learners.",
      image: crechePhoto,
    },
    {
      id: 5,
      album: "stem",
      title: "Robotics & Design",
      caption: "A robotics model.",
      image: roboticsPhoto,
    },
    {
      id: 6,
      album: "stem",
      title: "Science in Practice",
      caption: "A teacher guiding a science lesson.",
      image: sciencePhoto,
    },
  ],
};

interface SiteContentContextValue {
  content: SiteContent;
  updateSection: <K extends keyof SiteContent>(
    section: K,
    value: SiteContent[K],
  ) => void;
  updateAllSections: (next: SiteContent) => void;
  resetContent: () => void;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return DEFAULT_CONTENT;
      const parsed = JSON.parse(saved) as Partial<SiteContent>;
      return {
        ...DEFAULT_CONTENT,
        ...parsed,
        schoolInfo: {
          ...DEFAULT_CONTENT.schoolInfo,
          ...parsed.schoolInfo,
          heroSlides:
            parsed.schoolInfo?.heroSlides &&
            parsed.schoolInfo.heroSlides.length > 0
              ? parsed.schoolInfo.heroSlides
              : DEFAULT_CONTENT.schoolInfo.heroSlides,
        },
        headWelcome: { ...DEFAULT_CONTENT.headWelcome, ...parsed.headWelcome },
        about: { ...DEFAULT_CONTENT.about, ...parsed.about },
        academics: parsed.academics ?? DEFAULT_CONTENT.academics,
        stats: { ...DEFAULT_CONTENT.stats, ...parsed.stats },
        tuition: parsed.tuition ?? DEFAULT_CONTENT.tuition,
        keyDates: parsed.keyDates ?? DEFAULT_CONTENT.keyDates,
        news: parsed.news ?? DEFAULT_CONTENT.news,
        upcomingEvents: parsed.upcomingEvents ?? DEFAULT_CONTENT.upcomingEvents,
        staff: parsed.staff ?? DEFAULT_CONTENT.staff,
        galleryHighlights:
          parsed.galleryHighlights ?? DEFAULT_CONTENT.galleryHighlights,
      };
    } catch {
      return DEFAULT_CONTENT;
    }
  });

  const saveContent = (next: SiteContent) => {
    setContent(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (err) {
      console.error("Storage quota exceeded when saving site content:", err);
      alert(
        "Browser storage limit reached. Remove an uploaded photo or use a smaller image.",
      );
    }
  };

  const updateSection = <K extends keyof SiteContent>(
    section: K,
    value: SiteContent[K],
  ) => {
    saveContent({ ...content, [section]: value });
  };

  const updateAllSections = (next: SiteContent) => {
    saveContent(next);
  };

  const resetContent = () => {
    localStorage.removeItem(STORAGE_KEY);
    setContent(DEFAULT_CONTENT);
  };

  return (
    <SiteContentContext.Provider
      value={{ content, updateSection, updateAllSections, resetContent }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error("useSiteContent must be used inside SiteContentProvider");
  }
  return ctx;
}