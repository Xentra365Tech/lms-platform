import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ClipboardCheck,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Sparkles,
  FileSpreadsheet,
  Upload,
} from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import StudentProfileBanner from "../../components/student/StudentProfileBanner.tsx";
import StudentGovernanceFooter from "../../components/student/StudentGovernanceFooter.tsx";
import {
  useStudentPortal,
  ALL_SUBJECTS,
} from "../../context/StudentContext.tsx";

interface PracticeQuestion {
  id: string;
  subjectId: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: "pq-1",
    subjectId: "mth",
    prompt: "Solve for x if log10(x) + log10(4) = log10(20).",
    options: ["x = 4", "x = 5", "x = 16", "x = 80"],
    correctIndex: 1,
    explanation: "By the product law of logarithms, log10(4x) = log10(20), so 4x = 20 and x = 5.",
  },
  {
    id: "pq-2",
    subjectId: "mth",
    prompt: "In a right-angled triangle, if the opposite side is 8 cm and hypotenuse is 10 cm, what is sin(theta)?",
    options: ["0.60", "0.75", "0.80", "1.25"],
    correctIndex: 2,
    explanation: "sin(theta) = Opposite / Hypotenuse = 8 / 10 = 0.80.",
  },
  {
    id: "pq-3",
    subjectId: "phy",
    prompt: "A body starts from rest and accelerates uniformly at 3 m/s^2 for 4 seconds. What is its velocity?",
    options: ["7 m/s", "12 m/s", "24 m/s", "0.75 m/s"],
    correctIndex: 1,
    explanation: "Using v = u + at with u = 0, a = 3 m/s^2, and t = 4 s gives v = 0 + (3)(4) = 12 m/s.",
  },
  {
    id: "pq-4",
    subjectId: "phy",
    prompt: "Which wave property remains unchanged when a wave passes from one medium into another?",
    options: ["Wavelength", "Wave speed", "Frequency", "Amplitude"],
    correctIndex: 2,
    explanation: "Frequency is determined by the wave source and stays constant across media boundaries, while speed and wavelength change.",
  },
  {
    id: "pq-5",
    subjectId: "chm",
    prompt: "How many moles of NaOH are present in 0.5 dm^3 of a 0.2 mol/dm^3 solution?",
    options: ["0.10 mol", "0.40 mol", "2.50 mol", "1.00 mol"],
    correctIndex: 0,
    explanation: "Moles = Molarity × Volume (in dm^3) = 0.2 × 0.5 = 0.10 mol.",
  },
  {
    id: "pq-6",
    subjectId: "eng",
    prompt: "Choose the option that best completes: Neither the students nor the teacher ___ present.",
    options: ["are", "were", "was", "have been"],
    correctIndex: 2,
    explanation: "With 'neither...nor', the verb agrees with the nearer subject ('the teacher', singular), so 'was' is grammatically accurate.",
  },
  {
    id: "pq-7",
    subjectId: "td",
    prompt: "Which line convention is standard for representing hidden edges in orthographic projection?",
    options: ["Continuous thick line", "Short dashed line", "Chain thin center line", "Zigzag break line"],
    correctIndex: 1,
    explanation: "Short, evenly spaced dashed lines represent hidden features or edges behind visible surfaces.",
  },
  {
    id: "pq-8",
    subjectId: "bsc",
    prompt: "Which simple machine acts as a force multiplier when the effort arm is longer than the load arm?",
    options: ["Class 1 lever with fulcrum near load", "Inclined plane at 90 degrees", "Single fixed pulley", "Class 3 lever"],
    correctIndex: 0,
    explanation: "Placing the fulcrum closer to the load increases the effort-to-load lever arm ratio, giving mechanical advantage greater than 1.",
  },
];

export default function StudentAssessments() {
  const toast = useToast();
  const { registeredSubjects, assignments, submitAssignment } = useStudentPortal();

  const [activeTab, setActiveTab] = useState<"selftests" | "assignments">("selftests");
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    registeredSubjects[0]?.id ?? "mth"
  );

  useEffect(() => {
    if (!registeredSubjects.some((s) => s.id === selectedSubjectId)) {
      setSelectedSubjectId(registeredSubjects[0]?.id ?? "");
    }
  }, [registeredSubjects, selectedSubjectId]);

  const subjectQuestions = PRACTICE_QUESTIONS.filter(
    (q) => q.subjectId === selectedSubjectId
  );
  const activeSubject = registeredSubjects.find((s) => s.id === selectedSubjectId);

  const [qIndex, setQIndex] = useState(0);
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [scoreCount, setScoreCount] = useState(0);
  const [completedQuiz, setCompletedQuiz] = useState(false);
  const [quizHistory, setQuizHistory] = useState<Record<string, string>>({
    mth: "85%",
    phy: "75%",
  });

  useEffect(() => {
    setQIndex(0);
    setPickedOption(null);
    setChecked(false);
    setScoreCount(0);
    setCompletedQuiz(false);
  }, [selectedSubjectId]);

  const currentQ = subjectQuestions[qIndex];

  const handleCheck = () => {
    if (pickedOption === null || !currentQ || checked) return;
    setChecked(true);
    if (pickedOption === currentQ.correctIndex) {
      setScoreCount((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 < subjectQuestions.length) {
      setQIndex((prev) => prev + 1);
      setPickedOption(null);
      setChecked(false);
    } else {
      setCompletedQuiz(true);
      if (activeSubject && subjectQuestions.length > 0) {
        const pct = `${Math.round((scoreCount / subjectQuestions.length) * 100)}%`;
        setQuizHistory((prev) => ({ ...prev, [activeSubject.id]: pct }));
        toast(`Completed ${activeSubject.name} self-test: ${pct}`);
      }
    }
  };

  const handleRestartQuiz = () => {
    setQIndex(0);
    setPickedOption(null);
    setChecked(false);
    setScoreCount(0);
    setCompletedQuiz(false);
  };

  const registeredAssignments = assignments
    .filter((a) => registeredSubjects.some((s) => s.id === a.subjectId))
    .map((a) => ({
      ...a,
      subject: ALL_SUBJECTS.find((s) => s.id === a.subjectId),
    }));

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Student Portal", to: "/student" },
          { label: "Self-Tests & Assignments" },
        ]}
      />

      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            Self-Tests &amp; Class Assignments
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Practice subject self-tests with instant explanations and track or submit class
            assignments across your registered subjects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex rounded-lg border border-[#E5E5EF] bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("selftests")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === "selftests"
                  ? "bg-[#F0E5FC] text-[#3F01AD]"
                  : "text-[#615E83] hover:text-[#2D2D2D]"
              }`}
            >
              Self-Tests ({PRACTICE_QUESTIONS.length} Qs)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("assignments")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === "assignments"
                  ? "bg-[#F0E5FC] text-[#3F01AD]"
                  : "text-[#615E83] hover:text-[#2D2D2D]"
              }`}
            >
              Assignments ({registeredAssignments.length})
            </button>
          </div>

          <Link
            to="/student/grades"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            <FileSpreadsheet className="h-4 w-4" />
            Reports &amp; Grades
          </Link>
        </div>
      </div>

      <StudentProfileBanner />

      {activeTab === "selftests" ? (
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left 4 Cols: Registered Subject Self-Test Selector */}
          <div className="space-y-2.5 rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-4">
            <p className="px-1 text-[11px] font-bold uppercase tracking-wide text-[#757575]">
              SELECT REGISTERED SUBJECT
            </p>

            <div className="space-y-2">
              {registeredSubjects.map((subj) => {
                const count = PRACTICE_QUESTIONS.filter(
                  (q) => q.subjectId === subj.id
                ).length;
                const isSelected = subj.id === selectedSubjectId;

                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => setSelectedSubjectId(subj.id)}
                    className={`flex w-full items-center justify-between rounded-lg border p-3 text-left transition ${
                      isSelected
                        ? "border-[#BD4FFC]/50 bg-[#F5EEFF]"
                        : "border-[#E5E5EF] bg-white hover:bg-[#F8F9FC]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="rounded bg-[#EBF1FF] px-1.5 py-0.5 text-[10px] font-bold text-[#3F01AD]">
                          {subj.code}
                        </span>
                        <span className="text-[10px] text-[#757575]">
                          {count > 0 ? `${count} questions` : "Revision bank"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-bold text-[#2D2D2D]">{subj.name}</p>
                    </div>

                    <span className="rounded bg-white px-2 py-1 text-[11px] font-bold text-[#3F01AD]">
                      {quizHistory[subj.id] ?? "New"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 8 Cols: Interactive Self-Test Runner */}
          <div className="flex flex-col rounded-lg border border-[#E5E5EF] bg-white shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EF] p-4">
              <div>
                <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#3F01AD]">
                  INTERACTIVE PRACTICE SELF-TEST
                </span>
                <h2 className="mt-1 text-base font-bold text-[#2D2D2D]">
                  {activeSubject ? `${activeSubject.name} (${activeSubject.code})` : "Self-Test"}
                </h2>
              </div>

              {subjectQuestions.length > 0 && !completedQuiz && (
                <span className="rounded-lg bg-[#EBF1FF] px-3 py-1.5 text-xs font-semibold text-[#3F01AD]">
                  Question {qIndex + 1} of {subjectQuestions.length}
                </span>
              )}
            </div>

            <div className="flex-1 bg-[#FAFBFD] p-5">
              {!currentQ ? (
                <div className="rounded-lg border border-dashed border-[#E5E5EF] bg-white p-8 text-center">
                  <ClipboardCheck className="mx-auto h-7 w-7 text-[#BD4FFC]" />
                  <p className="mt-2 text-sm font-bold text-[#2D2D2D]">
                    Practice questions ready in Mathematics, Physics, Chemistry, English, Technical
                    Drawing &amp; Basic Science
                  </p>
                  <p className="mt-1 text-xs text-[#757575]">
                    Select one of those subjects on the left to start an interactive drill.
                  </p>
                </div>
              ) : completedQuiz ? (
                <div className="rounded-lg border border-[#E5E5EF] bg-white p-6 text-center">
                  <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#F0E5FC] text-[#3F01AD]">
                    <Sparkles className="h-6 w-6" />
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#2D2D2D]">Self-Test Completed</h3>
                  <p className="mt-1 text-xs text-[#757575]">
                    Score: {scoreCount} / {subjectQuestions.length} in {activeSubject?.name}
                  </p>
                  <div className="mt-3 inline-block rounded-lg bg-[#F0E5FC] px-4 py-2 text-xl font-bold text-[#3F01AD]">
                    {Math.round((scoreCount / subjectQuestions.length) * 100)}%
                  </div>
                  <div className="mt-5 flex justify-center">
                    <button
                      type="button"
                      onClick={handleRestartQuiz}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Practice Again
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-lg border border-[#E5E5EF] bg-white p-4">
                    <p className="text-sm font-semibold leading-relaxed text-[#2D2D2D]">
                      {currentQ.prompt}
                    </p>

                    <div className="mt-4 space-y-2.5">
                      {currentQ.options.map((opt, idx) => {
                        const isPicked = pickedOption === idx;
                        const isRight = idx === currentQ.correctIndex;

                        let style =
                          "border-[#E5E5EF] bg-[#F8F9FC] text-[#2D2D2D] hover:border-[#BD4FFC]";
                        if (checked) {
                          if (isRight) {
                            style = "border-[#2E7D32] bg-[#ECFDF3] text-[#14532D]";
                          } else if (isPicked) {
                            style = "border-[#B42318] bg-[#FEF3F2] text-[#7A271A]";
                          }
                        } else if (isPicked) {
                          style = "border-[#BD4FFC] bg-[#F5EEFF] font-semibold text-[#3F01AD]";
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={checked}
                            onClick={() => setPickedOption(idx)}
                            className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-xs transition ${style}`}
                          >
                            <span>
                              <strong className="mr-2">{String.fromCharCode(65 + idx)}.</strong>
                              {opt}
                            </span>
                            {checked && isRight && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2E7D32]" />
                            )}
                            {checked && isPicked && !isRight && (
                              <XCircle className="h-4 w-4 shrink-0 text-[#B42318]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {checked && (
                    <div className="rounded-lg border border-[#E5E5EF] bg-white p-4 text-xs">
                      <p className="font-bold text-[#3F01AD]">Worked Explanation</p>
                      <p className="mt-1 leading-relaxed text-[#615E83]">
                        {currentQ.explanation}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handleRestartQuiz}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3.5 py-2 text-xs font-medium text-[#615E83] hover:text-[#2D2D2D]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </button>

                    {!checked ? (
                      <button
                        type="button"
                        disabled={pickedOption === null}
                        onClick={handleCheck}
                        className="rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Check Answer
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
                      >
                        {qIndex + 1 < subjectQuestions.length
                          ? "Next Question"
                          : "Finish Self-Test"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Assignments List */
        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#2D2D2D]">
                Registered Subject Assignments
              </h2>
              <p className="text-xs text-[#757575]">
                Submit pending homework and view graded continuous assessment tasks
              </p>
            </div>
            <span className="rounded bg-[#F0E5FC] px-3 py-1 text-xs font-semibold text-[#3F01AD]">
              {registeredAssignments.length} Tasks
            </span>
          </div>

          <div className="divide-y divide-[#E5E5EF]">
            {registeredAssignments.map((item) => {
              const badgeStyle =
                item.status === "Graded"
                  ? "bg-[#ECFDF3] text-[#2E7D32]"
                  : item.status === "Submitted"
                    ? "bg-[#EBF1FF] text-[#3F01AD]"
                    : "bg-[#F0E5FC] text-[#3F01AD]";

              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 py-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[10px] font-bold text-[#3F01AD]">
                        {item.subject?.code} • {item.subject?.name}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}
                      >
                        {item.status}
                        {item.scoreLabel ? ` (${item.scoreLabel})` : ""}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-[#2D2D2D]">{item.title}</p>
                    <p className="text-xs text-[#757575]">
                      Due: {item.dueDate} • Max Score: {item.maxScore} pts • Teacher:{" "}
                      {item.subject?.teacher}
                    </p>
                  </div>

                  <div>
                    {item.status === "Pending" ? (
                      <button
                        type="button"
                        onClick={() => {
                          submitAssignment(item.id);
                          toast(`Submitted "${item.title}"`);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        Mark Submitted
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3.5 py-2 text-xs font-semibold text-[#615E83]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#2E7D32]" />
                        {item.status}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <StudentGovernanceFooter />
    </div>
  );
}