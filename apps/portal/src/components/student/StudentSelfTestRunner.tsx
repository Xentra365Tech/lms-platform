import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, Sparkles, ArrowRight } from "lucide-react";
import type { StudentSubjectItem } from "./StudentSubjectCatalog.tsx";

export interface SelfTestQuestion {
  id: string;
  subjectId: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface StudentSelfTestRunnerProps {
  subject: StudentSubjectItem | undefined;
  questions: SelfTestQuestion[];
  onCompleteQuiz?: (subjectId: string, scoreLabel: string) => void;
}

export default function StudentSelfTestRunner({
  subject,
  questions,
  onCompleteQuiz,
}: StudentSelfTestRunnerProps) {
  const subjectQuestions = subject
    ? questions.filter((q) => q.subjectId === subject.id)
    : [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setSubmitted(false);
    setCorrectCount(0);
    setFinished(false);
  }, [subject?.id]);

  const activeQuestion = subjectQuestions[currentIndex];

  const handleCheckAnswer = () => {
    if (selectedOption === null || !activeQuestion || submitted) return;
    setSubmitted(true);
    if (selectedOption === activeQuestion.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < subjectQuestions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setSubmitted(false);
    } else {
      setFinished(true);
      if (subject && subjectQuestions.length > 0) {
        const pct = Math.round((correctCount / subjectQuestions.length) * 100);
        onCompleteQuiz?.(subject.id, `${pct}%`);
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setSubmitted(false);
    setCorrectCount(0);
    setFinished(false);
  };

  return (
    <div className="flex flex-col rounded-lg border border-[#E5E5EF] bg-white shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EF] p-4">
        <div>
          <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#3F01AD]">
            SELF-ASSESSMENT SANDBOX
          </span>
          <h2 className="mt-1 text-base font-bold text-[#2D2D2D]">
            {subject ? `${subject.name} — Self-Test` : "Select a Subject"}
          </h2>
          <p className="text-xs text-[#757575]">
            {subject
              ? `${subject.code} • Instructor: ${subject.teacher} • Practice only (non-graded)`
              : "Choose a subject from the left catalog to begin"}
          </p>
        </div>

        {subjectQuestions.length > 0 && !finished && (
          <span className="rounded-lg bg-[#EBF1FF] px-3 py-1.5 text-xs font-semibold text-[#3F01AD]">
            Question {currentIndex + 1} of {subjectQuestions.length}
          </span>
        )}
      </div>

      <div className="flex-1 bg-[#FAFBFD] p-5">
        {!activeQuestion ? (
          <div className="rounded-lg border border-dashed border-[#E5E5EF] bg-white p-8 text-center">
            <p className="text-sm font-semibold text-[#2D2D2D]">
              Practice bank coming soon for this selection
            </p>
            <p className="mt-1 text-xs text-[#757575]">
              Pick Physics, Mathematics, or Technical Drawing on the left to run interactive questions.
            </p>
          </div>
        ) : finished ? (
          <div className="rounded-lg border border-[#E5E5EF] bg-white p-6 text-center shadow-2xs">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#F0E5FC] text-[#3F01AD]">
              <Sparkles className="h-6 w-6" />
            </span>
            <h3 className="mt-3 text-lg font-bold text-[#2D2D2D]">Practice Session Complete</h3>
            <p className="mt-1 text-xs text-[#757575]">
              You answered {correctCount} out of {subjectQuestions.length} questions correctly in{" "}
              {subject?.name}.
            </p>
            <div className="mt-4 inline-block rounded-lg bg-[#F0E5FC] px-4 py-2 text-xl font-bold text-[#3F01AD]">
              {Math.round((correctCount / subjectQuestions.length) * 100)}% Score
            </div>
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retry Self-Test
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-lg border border-[#E5E5EF] bg-white p-4">
              <p className="text-sm font-semibold leading-relaxed text-[#2D2D2D]">
                {activeQuestion.prompt}
              </p>

              <div className="mt-4 space-y-2.5">
                {activeQuestion.options.map((opt, idx) => {
                  const isPicked = selectedOption === idx;
                  const isCorrect = idx === activeQuestion.correctIndex;

                  let cardStyle =
                    "border-[#E5E5EF] bg-[#F8F9FC] text-[#2D2D2D] hover:border-[#BD4FFC]";
                  if (submitted) {
                    if (isCorrect) {
                      cardStyle = "border-[#2E7D32] bg-[#ECFDF3] text-[#14532D]";
                    } else if (isPicked) {
                      cardStyle = "border-[#B42318] bg-[#FEF3F2] text-[#7A271A]";
                    }
                  } else if (isPicked) {
                    cardStyle = "border-[#BD4FFC] bg-[#F5EEFF] text-[#3F01AD] font-medium";
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => setSelectedOption(idx)}
                      className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-xs transition ${cardStyle}`}
                    >
                      <span>
                        <strong className="mr-2">{String.fromCharCode(65 + idx)}.</strong>
                        {opt}
                      </span>
                      {submitted && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2E7D32]" />
                      )}
                      {submitted && isPicked && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-[#B42318]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {submitted && (
              <div className="rounded-lg border border-[#E5E5EF] bg-white p-4 text-xs">
                <p className="font-bold text-[#3F01AD]">Explanation</p>
                <p className="mt-1 leading-relaxed text-[#615E83]">{activeQuestion.explanation}</p>
              </div>
            )}

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3.5 py-2 text-xs font-medium text-[#615E83] hover:text-[#2D2D2D]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>

              {!submitted ? (
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={handleCheckAnswer}
                  className="rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Check Answer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
                >
                  {currentIndex + 1 < subjectQuestions.length ? "Next Question" : "Finish Self-Test"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}