import { useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, FileSpreadsheet, GraduationCap } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import StudentSummaryRow from "../../components/student/StudentSummaryRow.tsx";
import StudentSubjectCatalog, {
  type StudentSubjectItem,
} from "../../components/student/StudentSubjectCatalog.tsx";
import StudentSelfTestRunner, {
  type SelfTestQuestion,
} from "../../components/student/StudentSelfTestRunner.tsx";
import StudentGovernanceFooter from "../../components/student/StudentGovernanceFooter.tsx";

const INITIAL_SUBJECTS: StudentSubjectItem[] = [
  {
    id: "phy-201",
    code: "PHY 201",
    name: "Physics & Lab Mechanics",
    teacher: "Dr. Femi Alabi",
    category: "Science",
    completedTopics: 7,
    totalTopics: 9,
    caScore: "82%",
    lastTestScore: "80%",
  },
  {
    id: "mth-201",
    code: "MTH 201",
    name: "Mathematics & Trigonometry",
    teacher: "Mr. Lawal",
    category: "Core",
    completedTopics: 8,
    totalTopics: 10,
    caScore: "79%",
    lastTestScore: "75%",
  },
  {
    id: "td-201",
    code: "TD 201",
    name: "Technical Drawing & Orthographic Views",
    teacher: "Arch. K. Balogun",
    category: "Technical",
    completedTopics: 6,
    totalTopics: 8,
    caScore: "84%",
    lastTestScore: "90%",
  },
  {
    id: "chm-201",
    code: "CHM 201",
    name: "Chemistry & Volumetric Analysis",
    teacher: "Mr. T. Lawal",
    category: "Science",
    completedTopics: 5,
    totalTopics: 8,
    caScore: "74%",
    lastTestScore: "70%",
  },
  {
    id: "eng-201",
    code: "ENG 201",
    name: "English Language & Comprehension",
    teacher: "Mrs. Oluayo",
    category: "Core",
    completedTopics: 6,
    totalTopics: 8,
    caScore: "77%",
    lastTestScore: "80%",
  },
];

const QUESTIONS: SelfTestQuestion[] = [
  {
    id: "q1",
    subjectId: "phy-201",
    prompt:
      "A projectile is launched horizontally from a height h with initial speed v (neglecting air resistance). Which factor primarily determines its time of flight?",
    options: [
      "Horizontal launch speed v",
      "Vertical height h and gravitational acceleration g",
      "Mass of the projectile only",
      "Angle of elevation along the ground",
    ],
    correctIndex: 1,
    explanation:
      "For horizontal launch (initial vertical velocity = 0), vertical fall satisfies h = 0.5 * g * t^2, so time of flight depends on height h and gravity g.",
  },
  {
    id: "q2",
    subjectId: "phy-201",
    prompt:
      "When reading a vernier caliper, how is the final measurement obtained?",
    options: [
      "Main scale reading minus vernier coincidence",
      "Main scale reading + (vernier coincidence × least count)",
      "Vernier coincidence divided by main scale reading",
      "Zero error added twice to main scale",
    ],
    correctIndex: 1,
    explanation:
      "Total reading equals the main scale reading immediately before the zero mark plus the coinciding vernier division multiplied by the instrument's least count.",
  },
  {
    id: "q3",
    subjectId: "mth-201",
    prompt:
      "If sin(theta) = 3/5 and theta is in the first quadrant, what is cos(theta)?",
    options: ["4/5", "3/4", "5/4", "2/5"],
    correctIndex: 0,
    explanation:
      "Using sin^2(theta) + cos^2(theta) = 1 in Quadrant I (positive cosine): cos(theta) = sqrt(1 - 9/25) = 4/5.",
  },
  {
    id: "q4",
    subjectId: "td-201",
    prompt:
      "In first-angle orthographic projection, where is the plan (top view) placed relative to the front elevation?",
    options: [
      "Directly below the front elevation",
      "Directly above the front elevation",
      "To the left of the front elevation",
      "Inside the title block",
    ],
    correctIndex: 0,
    explanation:
      "In first-angle projection, looking down onto the object projects the top view (plan) directly below the front elevation.",
  },
];

export default function StudentSubjects() {
  const toast = useToast();
  const [subjects, setSubjects] = useState<StudentSubjectItem[]>(INITIAL_SUBJECTS);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(INITIAL_SUBJECTS[0].id);

  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId);

  const handleCompleteQuiz = (subjectId: string, scoreLabel: string) => {
    setSubjects((prev) =>
      prev.map((s) => (s.id === subjectId ? { ...s, lastTestScore: scoreLabel } : s))
    );
    toast(`Self-test recorded: ${scoreLabel}`);
  };

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
         trail={[
          { label: "Student Portal & Academics", to: "/student" },
          { label: "Subjects & Self-Tests" },
        ]}
      />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            Subjects &amp; Self-Tests Workspace
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Review enrolled subjects, syllabus coverage, and continuous assessment standing, and run
            interactive self-tests to prepare for class assessments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/student"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3.5 py-2 text-xs font-medium text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <Calendar className="h-4 w-4 text-[#615E83]" />
            Dashboard &amp; Notices
          </Link>
          <Link
            to="/student/report-card"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            <FileSpreadsheet className="h-4 w-4" />
            Report Card &amp; Grades
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.06)]">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
            <GraduationCap className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#757575]">
              ACTIVE STUDENT ACADEMIC PROFILE
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-[#2D2D2D]">Samuel Adebayo</span>
              <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[11px] font-semibold text-[#3F01AD]">
                SSS 2A (MIS/2024/0142)
              </span>
              <span className="text-xs font-medium text-[#BD4FFC]">Term 3 • Science Arm</span>
            </div>
          </div>
        </div>
      </div>

      <StudentSummaryRow
        activeSubjectsCount={subjects.length}
        attendanceScore="95.4% Attendance"
        responseSla="Practice Ready"
      />

      <div className="grid gap-5 lg:grid-cols-12">
        <StudentSubjectCatalog
          subjects={subjects}
          selectedSubjectId={selectedSubjectId}
          onSelectSubject={setSelectedSubjectId}
          onStartSelfTest={(id) => setSelectedSubjectId(id)}
        />
        <StudentSelfTestRunner
          subject={selectedSubject}
          questions={QUESTIONS}
          onCompleteQuiz={handleCompleteQuiz}
        />
      </div>

      <StudentGovernanceFooter />
    </div>
  );
}