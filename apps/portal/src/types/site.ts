export interface SchoolInfo {
  name: string;
  shortName: string;
  tagline: string;
  location: string;
  admissionsBadge: string;
  heroImage: string;
  heroSlides: string[];
  loginPhoto?: string;
  address: string;
  admissionsPhone: string;
  frontDeskPhone: string;
  admissionsEmail: string;
  infoEmail: string;
  weekdayHours: string;
  saturdayHours: string;
}

export interface HeadOfSchoolWelcome {
  name: string;
  roleTitle: string;
  image: string;
  message: string;
}

export interface AboutContent {
  heroSubtitle: string;
  historyTitle: string;
  historyBody: string;
  mission: string;
  vision: string;
  values: string[];
}

export interface AcademicDivision {
  id: "creche" | "nursery" | "primary" | "secondary";
  label: string;
  ageRange: string;
  summary: string;
  highlights: string[];
  image: string;
}

export interface SchoolStats {
  students: string;
  educators: string;
  years: string;
}

export interface TuitionItem {
  division: string;
  fee: string;
}

export interface KeyDateItem {
  id: number;
  label: string;
  date: string;
}

export interface NewsItem {
  id: number;
  category: string;
  date: string;
  title: string;
  summary: string;
  image: string;
}

export interface EventItem {
  id: number;
  month: string;
  day: string;
  title: string;
  meta: string;
}

export interface StaffMember {
  id: number;
  name: string;
  title: string;
  dept: string;
  bio: string;
  image?: string;
}

export interface GalleryHighlight {
  id: number;
  album: "cultural" | "sports" | "early-years" | "stem";
  title: string;
  caption: string;
  image: string;
}

export interface SiteContent {
  schoolInfo: SchoolInfo;
  headWelcome: HeadOfSchoolWelcome;
  about: AboutContent;
  academics: AcademicDivision[];
  stats: SchoolStats;
  tuition: TuitionItem[];
  keyDates: KeyDateItem[];
  news: NewsItem[];
  upcomingEvents: EventItem[];
  staff: StaffMember[];
  galleryHighlights: GalleryHighlight[];
}