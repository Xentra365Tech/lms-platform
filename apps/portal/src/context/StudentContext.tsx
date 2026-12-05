import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type ClassLevel = "JSS 1" | "JSS 2" | "JSS 3" | "SS 1" | "SS 2" | "SS 3";
export type StreamType = "Junior General" | "Science" | "Commercial" | "Arts";

export interface AcademicSubject {
  id: string;
  code: string;
  name: string;
  teacher: string;
  category: "Core" | "Science" | "Commercial" | "Arts" | "Trade/Elective";
  compulsoryFor: ClassLevel[];
  recommendedStreams: StreamType[];
  weeklyPeriods: number;
  outline: Array<{
    week: string;
    topic: string;
    subtopics: string[];
    status: "Completed" | "In Progress" | "Upcoming";
  }>;
  ca1: number;
  ca2: number;
  exam: number;
}

export interface TimetableSlot {
  id: string;
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
  time: string;
  subjectId: string;
  room: string;
}

export interface TeacherModuleItem {
  id: string;
  subjectId: string;
  title: string;
  type: "Textbook" | "Lecture Note" | "Lab Manual" | "Past Questions";
  uploadedBy: string;
  uploadedAt: string;
  fileSize: string;
  pages: number;
}

export interface TeacherVideoItem {
  id: string;
  subjectId: string;
  title: string;
  topic: string;
  instructor: string;
  duration: string;
  uploadedAt: string;
  summary: string;
}

export interface StudentAssignmentItem {
  id: string;
  subjectId: string;
  title: string;
  dueDate: string;
  maxScore: number;
  status: "Pending" | "Submitted" | "Graded";
  scoreLabel?: string;
}

export const ALL_SUBJECTS: AcademicSubject[] = [
  {
    id: "mth",
    code: "MTH",
    name: "Mathematics",
    teacher: "Mr. Lawal",
    category: "Core",
    compulsoryFor: ["JSS 1", "JSS 2", "JSS 3", "SS 1", "SS 2", "SS 3"],
    recommendedStreams: ["Junior General", "Science", "Commercial", "Arts"],
    weeklyPeriods: 5,
    ca1: 17,
    ca2: 18,
    exam: 51,
    outline: [
      { week: "Weeks 1–3", topic: "Indices, Logarithms & Surds", subtopics: ["Laws of indices", "Logarithmic equations", "Rationalizing surds"], status: "Completed" },
      { week: "Weeks 4–6", topic: "Quadratic Equations & Graphs", subtopics: ["Factorization", "Completing the square", "Graphical roots"], status: "Completed" },
      { week: "Weeks 7–9", topic: "Trigonometry & Sine/Cosine Rules", subtopics: ["Angles of elevation", "Bearings", "3D triangles"], status: "In Progress" },
      { week: "Weeks 10–12", topic: "Introductory Calculus & Revision", subtopics: ["Gradient of curves", "Differentiation from first principles"], status: "Upcoming" },
    ],
  },
  {
    id: "eng",
    code: "ENG",
    name: "English Language",
    teacher: "Mrs. Oluayo",
    category: "Core",
    compulsoryFor: ["JSS 1", "JSS 2", "JSS 3", "SS 1", "SS 2", "SS 3"],
    recommendedStreams: ["Junior General", "Science", "Commercial", "Arts"],
    weeklyPeriods: 5,
    ca1: 16,
    ca2: 17,
    exam: 48,
    outline: [
      { week: "Weeks 1–3", topic: "Comprehension & Summary Writing", subtopics: ["Main idea extraction", "Sentence economy"], status: "Completed" },
      { week: "Weeks 4–7", topic: "Lexis, Structure & Oral English", subtopics: ["Vowel & consonant clusters", "Stress patterns", "Concord rules"], status: "In Progress" },
      { week: "Weeks 8–11", topic: "Argumentative & Formal Essay Writing", subtopics: ["Letter to the editor", "Debate structure"], status: "Upcoming" },
    ],
  },
  {
    id: "phy",
    code: "PHY",
    name: "Physics",
    teacher: "Dr. Femi Alabi",
    category: "Science",
    compulsoryFor: [],
    recommendedStreams: ["Science"],
    weeklyPeriods: 4,
    ca1: 18,
    ca2: 18,
    exam: 53,
    outline: [
      { week: "Weeks 1–3", topic: "Vectors & Projectile Motion", subtopics: ["Resolution of vectors", "Range & time of flight"], status: "Completed" },
      { week: "Weeks 4–7", topic: "Equilibrium of Forces & Simple Harmonic Motion", subtopics: ["Moments", "Center of gravity", "Simple pendulum"], status: "In Progress" },
      { week: "Weeks 8–11", topic: "Waves, Optics & Refraction", subtopics: ["Snell's law", "Lenses & mirrors"], status: "Upcoming" },
    ],
  },
  {
    id: "chm",
    code: "CHM",
    name: "Chemistry",
    teacher: "Mr. T. Lawal",
    category: "Science",
    compulsoryFor: [],
    recommendedStreams: ["Science"],
    weeklyPeriods: 4,
    ca1: 15,
    ca2: 16,
    exam: 46,
    outline: [
      { week: "Weeks 1–4", topic: "Stoichiometry & Volumetric Analysis", subtopics: ["Mole concept", "Acid-base titration"], status: "Completed" },
      { week: "Weeks 5–8", topic: "Chemical Equilibrium & Rates of Reaction", subtopics: ["Le Chatelier's principle", "Catalysts"], status: "In Progress" },
      { week: "Weeks 9–11", topic: "Hydrocarbons & Organic Chemistry", subtopics: ["Alkanes, alkenes, alkynes"], status: "Upcoming" },
    ],
  },
  {
    id: "bio",
    code: "BIO",
    name: "Biology",
    teacher: "Mrs. P. Danjuma",
    category: "Science",
    compulsoryFor: [],
    recommendedStreams: ["Science", "Arts"],
    weeklyPeriods: 3,
    ca1: 16,
    ca2: 17,
    exam: 49,
    outline: [
      { week: "Weeks 1–4", topic: "Cell Structure & Transport Systems", subtopics: ["Osmosis & diffusion", "Mammalian circulatory system"], status: "Completed" },
      { week: "Weeks 5–8", topic: "Ecology & Nutrient Cycling", subtopics: ["Food webs", "Carbon & nitrogen cycles"], status: "In Progress" },
      { week: "Weeks 9–11", topic: "Genetics & Heredity", subtopics: ["Mendelian inheritance", "Variation"], status: "Upcoming" },
    ],
  },
  {
    id: "td",
    code: "TD",
    name: "Technical Drawing",
    teacher: "Arch. K. Balogun",
    category: "Trade/Elective",
    compulsoryFor: [],
    recommendedStreams: ["Science"],
    weeklyPeriods: 3,
    ca1: 19,
    ca2: 18,
    exam: 54,
    outline: [
      { week: "Weeks 1–4", topic: "First & Third Angle Orthographic Projection", subtopics: ["Plan, front & end elevations", "Sectional views"], status: "Completed" },
      { week: "Weeks 5–8", topic: "Isometric & Oblique Drawing", subtopics: ["Isometric circles", "Exploded assemblies"], status: "In Progress" },
      { week: "Weeks 9–11", topic: "Building & Mechanical Working Drawings", subtopics: ["Floor plans", "Title block standards"], status: "Upcoming" },
    ],
  },
  {
    id: "fmth",
    code: "FMTH",
    name: "Further Mathematics",
    teacher: "Engr. B. Adeleke",
    category: "Science",
    compulsoryFor: [],
    recommendedStreams: ["Science"],
    weeklyPeriods: 3,
    ca1: 17,
    ca2: 16,
    exam: 50,
    outline: [
      { week: "Weeks 1–4", topic: "Polynomials & Partial Fractions", subtopics: ["Remainder theorem", "Factor theorem"], status: "Completed" },
      { week: "Weeks 5–8", topic: "Matrices, Determinants & Vectors", subtopics: ["3x3 determinants", "Dot & cross products"], status: "In Progress" },
      { week: "Weeks 9–11", topic: "Mechanics: Kinematics & Newton's Laws", subtopics: ["Connected particles", "Impulse & momentum"], status: "Upcoming" },
    ],
  },
  {
    id: "ecn",
    code: "ECN",
    name: "Economics",
    teacher: "Mr. Kazeem",
    category: "Commercial",
    compulsoryFor: [],
    recommendedStreams: ["Commercial", "Science", "Arts"],
    weeklyPeriods: 3,
    ca1: 15,
    ca2: 16,
    exam: 45,
    outline: [
      { week: "Weeks 1–4", topic: "Theory of Demand, Supply & Elasticity", subtopics: ["Price elasticity", "Market equilibrium"], status: "Completed" },
      { week: "Weeks 5–8", topic: "National Income Accounting & Money", subtopics: ["GDP vs GNP", "Inflation control"], status: "In Progress" },
      { week: "Weeks 9–11", topic: "International Trade & Balance of Payments", subtopics: ["Comparative advantage", "Exchange rates"], status: "Upcoming" },
    ],
  },
  {
    id: "acc",
    code: "ACC",
    name: "Financial Accounting",
    teacher: "Mrs. Raji",
    category: "Commercial",
    compulsoryFor: [],
    recommendedStreams: ["Commercial"],
    weeklyPeriods: 4,
    ca1: 16,
    ca2: 15,
    exam: 47,
    outline: [
      { week: "Weeks 1–4", topic: "Books of Original Entry & Ledgers", subtopics: ["Cash book", "Trial balance"], status: "Completed" },
      { week: "Weeks 5–8", topic: "Final Accounts & Adjustments", subtopics: ["Accruals & prepayments", "Depreciation"], status: "In Progress" },
    ],
  },
  {
    id: "lit",
    code: "LIT",
    name: "Literature-in-English",
    teacher: "Mrs. Odeyemi",
    category: "Arts",
    compulsoryFor: [],
    recommendedStreams: ["Arts"],
    weeklyPeriods: 3,
    ca1: 16,
    ca2: 17,
    exam: 49,
    outline: [
      { week: "Weeks 1–4", topic: "Literary Appreciation & Figures of Speech", subtopics: ["Irony, metaphor, imagery"], status: "Completed" },
      { week: "Weeks 5–8", topic: "African & Non-African Prose Analysis", subtopics: ["Character arcs", "Themes & setting"], status: "In Progress" },
    ],
  },
  {
    id: "gov",
    code: "GOV",
    name: "Government",
    teacher: "Mr. Buruji",
    category: "Arts",
    compulsoryFor: [],
    recommendedStreams: ["Arts", "Commercial"],
    weeklyPeriods: 3,
    ca1: 15,
    ca2: 16,
    exam: 46,
    outline: [
      { week: "Weeks 1–4", topic: "Constitutional Development in Nigeria", subtopics: ["Pre-independence constitutions", "Federalism"], status: "Completed" },
      { week: "Weeks 5–8", topic: "Arms of Government & Separation of Powers", subtopics: ["Legislature, Executive, Judiciary"], status: "In Progress" },
    ],
  },
  {
    id: "bsc",
    code: "BSC",
    name: "Basic Science & Technology",
    teacher: "Mr. Abdulraheem",
    category: "Core",
    compulsoryFor: ["JSS 1", "JSS 2", "JSS 3"],
    recommendedStreams: ["Junior General"],
    weeklyPeriods: 4,
    ca1: 17,
    ca2: 18,
    exam: 52,
    outline: [
      { week: "Weeks 1–4", topic: "Energy, Simple Machines & Forces", subtopics: ["Levers & pulleys", "Mechanical advantage"], status: "Completed" },
      { week: "Weeks 5–8", topic: "Basic Electricity & Magnetism", subtopics: ["Series & parallel circuits", "Electromagnets"], status: "In Progress" },
    ],
  },
  {
    id: "civ",
    code: "CIV",
    name: "Civic Education",
    teacher: "Mrs. Adamu",
    category: "Core",
    compulsoryFor: ["JSS 1", "JSS 2", "JSS 3", "SS 1", "SS 2", "SS 3"],
    recommendedStreams: ["Junior General", "Science", "Commercial", "Arts"],
    weeklyPeriods: 2,
    ca1: 17,
    ca2: 18,
    exam: 50,
    outline: [
      { week: "Weeks 1–5", topic: "Citizenship, Rule of Law & Human Rights", subtopics: ["Constitutional duties", "Civic responsibilities"], status: "Completed" },
      { week: "Weeks 6–10", topic: "Democracy & National Development", subtopics: ["Electoral integrity", "Public service"], status: "In Progress" },
    ],
  },
];

export const MASTER_TIMETABLE: TimetableSlot[] = [
  { id: "mon-1", day: "Monday", time: "08:00 – 08:45", subjectId: "mth", room: "Main Hall / Block A" },
  { id: "mon-2", day: "Monday", time: "08:45 – 09:30", subjectId: "phy", room: "Science Lab 1" },
  { id: "mon-3", day: "Monday", time: "10:00 – 10:45", subjectId: "eng", room: "Block A - Rm 4" },
  { id: "mon-4", day: "Monday", time: "11:30 – 12:15", subjectId: "ecn", room: "Commercial Rm 2" },
  { id: "mon-5", day: "Monday", time: "12:15 – 01:00", subjectId: "bsc", room: "Junior Lab" },
  { id: "tue-1", day: "Tuesday", time: "08:00 – 08:45", subjectId: "chm", room: "Chemistry Lab" },
  { id: "tue-2", day: "Tuesday", time: "08:45 – 09:30", subjectId: "td", room: "Drawing Studio" },
  { id: "tue-3", day: "Tuesday", time: "10:00 – 10:45", subjectId: "acc", room: "Commercial Rm 1" },
  { id: "tue-4", day: "Tuesday", time: "11:30 – 12:15", subjectId: "lit", room: "Arts Studio" },
  { id: "wed-1", day: "Wednesday", time: "08:00 – 08:45", subjectId: "mth", room: "Block A - Rm 4" },
  { id: "wed-2", day: "Wednesday", time: "08:45 – 09:30", subjectId: "bio", room: "Biology Lab" },
  { id: "wed-3", day: "Wednesday", time: "10:00 – 10:45", subjectId: "fmth", room: "Block A - Rm 2" },
  { id: "wed-4", day: "Wednesday", time: "11:30 – 12:15", subjectId: "gov", room: "Arts Rm 3" },
  { id: "thu-1", day: "Thursday", time: "08:00 – 08:45", subjectId: "eng", room: "Block A - Rm 4" },
  { id: "thu-2", day: "Thursday", time: "09:30 – 10:15", subjectId: "phy", room: "Science Lab 1" },
  { id: "thu-3", day: "Thursday", time: "11:00 – 11:45", subjectId: "civ", room: "Block B - Rm 1" },
  { id: "fri-1", day: "Friday", time: "08:00 – 08:45", subjectId: "chm", room: "Chemistry Lab" },
  { id: "fri-2", day: "Friday", time: "09:00 – 09:45", subjectId: "mth", room: "Block A - Rm 4" },
  { id: "fri-3", day: "Friday", time: "10:30 – 11:15", subjectId: "td", room: "Drawing Studio" },
];

export const TEACHER_MODULES: TeacherModuleItem[] = [
  { id: "mod-1", subjectId: "phy", title: "New School Physics — Mechanics & Waves Compendium", type: "Textbook", uploadedBy: "Dr. Femi Alabi", uploadedAt: "2 days ago", fileSize: "8.4 MB", pages: 142 },
  { id: "mod-2", subjectId: "phy", title: "Projectile Motion & Vernier Caliper Lab Manual", type: "Lab Manual", uploadedBy: "Dr. Femi Alabi", uploadedAt: "Yesterday", fileSize: "1.9 MB", pages: 18 },
  { id: "mod-3", subjectId: "mth", title: "Essential Trigonometry & Sine/Cosine Rule Worked Examples", type: "Lecture Note", uploadedBy: "Mr. Lawal", uploadedAt: "3 days ago", fileSize: "3.1 MB", pages: 34 },
  { id: "mod-4", subjectId: "chm", title: "Volumetric Analysis & Titration Calculation Guide", type: "Lab Manual", uploadedBy: "Mr. T. Lawal", uploadedAt: "4 days ago", fileSize: "2.4 MB", pages: 22 },
  { id: "mod-5", subjectId: "td", title: "First & Third Angle Orthographic Projection Workbook", type: "Textbook", uploadedBy: "Arch. K. Balogun", uploadedAt: "1 week ago", fileSize: "6.2 MB", pages: 68 },
  { id: "mod-6", subjectId: "eng", title: "WAEC/NECO Summary Writing & Oral English Drill Pack", type: "Past Questions", uploadedBy: "Mrs. Oluayo", uploadedAt: "5 days ago", fileSize: "2.8 MB", pages: 45 },
  { id: "mod-7", subjectId: "bio", title: "Cell Biology & Ecology Illustrated Notes", type: "Lecture Note", uploadedBy: "Mrs. P. Danjuma", uploadedAt: "1 week ago", fileSize: "4.5 MB", pages: 52 },
  { id: "mod-8", subjectId: "fmth", title: "Matrices, Determinants & Vector Mechanics Notes", type: "Lecture Note", uploadedBy: "Engr. B. Adeleke", uploadedAt: "6 days ago", fileSize: "3.7 MB", pages: 40 },
  { id: "mod-9", subjectId: "ecn", title: "Demand, Supply & National Income Revision Guide", type: "Textbook", uploadedBy: "Mr. Kazeem", uploadedAt: "1 week ago", fileSize: "5.0 MB", pages: 76 },
  { id: "mod-10", subjectId: "acc", title: "Final Accounts & Trial Balance Practice Sheets", type: "Past Questions", uploadedBy: "Mrs. Raji", uploadedAt: "3 days ago", fileSize: "2.1 MB", pages: 28 },
  { id: "mod-11", subjectId: "lit", title: "Prose & Poetry Literary Devices Study Guide", type: "Lecture Note", uploadedBy: "Mrs. Odeyemi", uploadedAt: "4 days ago", fileSize: "1.8 MB", pages: 25 },
  { id: "mod-12", subjectId: "gov", title: "Nigerian Constitutional History Timeline", type: "Lecture Note", uploadedBy: "Mr. Buruji", uploadedAt: "5 days ago", fileSize: "2.3 MB", pages: 30 },
  { id: "mod-13", subjectId: "bsc", title: "Junior Secondary Simple Machines & Circuits Handbook", type: "Textbook", uploadedBy: "Mr. Abdulraheem", uploadedAt: "2 days ago", fileSize: "4.8 MB", pages: 64 },
  { id: "mod-14", subjectId: "civ", title: "Citizenship & Rule of Law Term 3 Handout", type: "Lecture Note", uploadedBy: "Mrs. Adamu", uploadedAt: "1 week ago", fileSize: "1.5 MB", pages: 19 },
];

export const TEACHER_VIDEOS: TeacherVideoItem[] = [
  { id: "vid-1", subjectId: "phy", title: "Resolving Projectile Velocity Components & Range", topic: "Vectors & Projectiles", instructor: "Dr. Femi Alabi", duration: "18:42", uploadedAt: "2 days ago", summary: "Step-by-step derivation of time of flight, maximum height, and horizontal range with worked numerical problems." },
  { id: "vid-2", subjectId: "mth", title: "Solving Bearings & Sine/Cosine Rule Triangles", topic: "Trigonometry", instructor: "Mr. Lawal", duration: "24:15", uploadedAt: "4 days ago", summary: "Visual breakdown of three-figure bearings and selecting between sine and cosine rules in exam questions." },
  { id: "vid-3", subjectId: "td", title: "Constructing First-Angle Orthographic Elevations", topic: "Orthographic Projection", instructor: "Arch. K. Balogun", duration: "21:08", uploadedAt: "5 days ago", summary: "Live drafting walkthrough projecting front, end, and plan views with hidden detail lines." },
  { id: "vid-4", subjectId: "chm", title: "Acid-Base Titration Endpoint & Molarity Calculations", topic: "Volumetric Analysis", instructor: "Mr. T. Lawal", duration: "16:30", uploadedAt: "1 week ago", summary: "Laboratory demonstration using methyl orange and phenolphthalein indicators with concordant titre calculations." },
  { id: "vid-5", subjectId: "eng", title: "Mastering Comprehension & Concise Summary Answers", topic: "Summary Writing", instructor: "Mrs. Oluayo", duration: "15:10", uploadedAt: "6 days ago", summary: "How to eliminate preamble clutter and write crisp, full-mark summary sentences." },
  { id: "vid-6", subjectId: "bsc", title: "Building Series & Parallel Circuits in the Lab", topic: "Basic Electricity", instructor: "Mr. Abdulraheem", duration: "14:50", uploadedAt: "3 days ago", summary: "Practical demonstration comparing bulb brightness and current flow in series versus parallel loops." },
];

export const INITIAL_ASSIGNMENTS: StudentAssignmentItem[] = [
  { id: "asg-1", subjectId: "phy", title: "Projectile Motion & Error Analysis Lab Report", dueDate: "Tomorrow, 11:59 PM", maxScore: 20, status: "Pending" },
  { id: "asg-2", subjectId: "mth", title: "Trigonometry & Bearings Problem Set 4", dueDate: "In 3 days", maxScore: 20, status: "Pending" },
  { id: "asg-3", subjectId: "td", title: "Orthographic Block Sectional Elevation Sheet", dueDate: "Submitted", maxScore: 20, status: "Graded", scoreLabel: "19 / 20" },
  { id: "asg-4", subjectId: "eng", title: "Formal Letter & Summary Passage Exercise", dueDate: "Submitted", maxScore: 20, status: "Submitted" },
];

interface StudentContextValue {
  studentName: string;
  admissionNo: string;
  classLevel: ClassLevel;
  setClassLevel: (level: ClassLevel) => void;
  stream: StreamType;
  setStream: (stream: StreamType) => void;
  registeredIds: string[];
  toggleSubject: (subjectId: string) => void;
  applyRecommendedPreset: (level: ClassLevel, stream: StreamType) => void;
  registeredSubjects: AcademicSubject[];
  assignments: StudentAssignmentItem[];
  submitAssignment: (assignmentId: string) => void;
}

const StudentContext = createContext<StudentContextValue | null>(null);

const DEFAULT_REGISTERED = ["mth", "eng", "civ", "phy", "chm", "bio", "td", "fmth"];

export function StudentProvider({ children }: { children: ReactNode }) {
  const [classLevel, setClassLevelState] = useState<ClassLevel>("SS 2");
  const [stream, setStreamState] = useState<StreamType>("Science");
  const [registeredIds, setRegisteredIds] = useState<string[]>(() => {
    if (typeof window === "undefined") return DEFAULT_REGISTERED;
    try {
      const saved = window.localStorage.getItem("lms_student_registered_subjects");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_REGISTERED;
  });

  const [assignments, setAssignments] = useState<StudentAssignmentItem[]>(INITIAL_ASSIGNMENTS);

  useEffect(() => {
    try {
      window.localStorage.setItem("lms_student_registered_subjects", JSON.stringify(registeredIds));
    } catch {
      // ignore storage errors
    }
  }, [registeredIds]);

  const applyRecommendedPreset = (level: ClassLevel, nextStream: StreamType) => {
    const isJunior = level.startsWith("JSS");
    const effectiveStream: StreamType = isJunior ? "Junior General" : nextStream === "Junior General" ? "Science" : nextStream;
    setClassLevelState(level);
    setStreamState(effectiveStream);

    const matching = ALL_SUBJECTS.filter(
      (s) =>
        s.compulsoryFor.includes(level) ||
        s.recommendedStreams.includes(effectiveStream)
    ).map((s) => s.id);

    setRegisteredIds(matching);
  };

  const setClassLevel = (level: ClassLevel) => {
    applyRecommendedPreset(level, stream);
  };

  const setStream = (nextStream: StreamType) => {
    applyRecommendedPreset(classLevel, nextStream);
  };

  const toggleSubject = (subjectId: string) => {
    const subject = ALL_SUBJECTS.find((s) => s.id === subjectId);
    if (!subject) return;
    if (subject.compulsoryFor.includes(classLevel)) return;

    setRegisteredIds((prev) =>
      prev.includes(subjectId) ? prev.filter((id) => id !== subjectId) : [...prev, subjectId]
    );
  };

  const submitAssignment = (assignmentId: string) => {
    setAssignments((prev) =>
      prev.map((a) => (a.id === assignmentId ? { ...a, status: "Submitted", dueDate: "Submitted just now" } : a))
    );
  };

  const registeredSubjects = ALL_SUBJECTS.filter((s) => registeredIds.includes(s.id));

  return (
    <StudentContext.Provider
      value={{
        studentName: "Samuel Adebayo",
        admissionNo: "MIS/2024/0142",
        classLevel,
        setClassLevel,
        stream,
        setStream,
        registeredIds,
        toggleSubject,
        applyRecommendedPreset,
        registeredSubjects,
        assignments,
        submitAssignment,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudentPortal() {
  const ctx = useContext(StudentContext);
  if (!ctx) {
    throw new Error("useStudentPortal must be used within a StudentProvider");
  }
  return ctx;
}