import { useState } from "react";
import { CheckCircle2, ChevronRight, Clock, FileText } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import ChildSwitcher, { CHILDREN_LIST } from "../../components/ChildSwitcher.tsx";

interface HomeworkTask {
  subject: string;
  title: string;
  due: string;
  status: "Graded" | "Pending";
  score: string;
  feedback: string;
}

const HOMEWORK_BY_CHILD: Record<string, HomeworkTask[]> = {
  samuel: [
    {
      subject: "Physics",
      title: "Physics Lab Report #1: Projectile Motion",
      due: "Due: Fri, 09 Oct 2026",
      status: "Graded",
      score: "26 / 30 (86.7% • Grade A)",
      feedback: "Accurate experimental data handling and solid trajectory graphs. Discuss air resistance in future reports.",
    },
    {
      subject: "Further Mathematics",
      title: "Further Maths Problem Set #4",
      due: "Due: Mon, 12 Oct 2026",
      status: "Pending",
      score: "Due Soon",
      feedback: "Assigned by Jenny Wilson • Polynomial roots and partial fractions.",
    },
  ],
  grace: [
    {
      subject: "Basic Science",
      title: "Plant Specimen Drying & Classification Project",
      due: "Due: Tomorrow, 08 Oct 2026",
      status: "Pending",
      score: "In Progress",
      feedback: "Previous practical scored 18/20 (90%) — Superb observation notes.",
    },
  ],
};

export default function HomeworkProjectTracker() {
  const toast = useToast();
  const [childId, setChildId] = useState(CHILDREN_LIST[0].id);
  const [multiMode, setMultiMode] = useState(false);

  const child = CHILDREN_LIST.find((candidate) => candidate.id === childId) ?? CHILDREN_LIST[0];
  const tasks = HOMEWORK_BY_CHILD[child.id] ?? [];

  return (
    <div className="-m-4 sm:-m-6">
      <div className="border-b border-slate-100 bg-white px-6 py-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Academic Performance Tracking</span>
          <ChevronRight size={14} />
          <b className="text-ink">Homework &amp; Project Tracker</b>
        </div>
      </div>

      <div className="min-h-screen space-y-5 bg-indigo-50/50 p-6">
        <div>
          <h1 className="text-xl font-bold">Homework &amp; Project Tracker</h1>
          <p className="mt-1 text-sm text-slate-500">
            Active homework tasks, deadlines, and teacher feedback for {child.name}.
          </p>
        </div>

        <ChildSwitcher
          selectedId={child.id}
          onSelect={setChildId}
          showMultiOption={multiMode}
          onToggleMultiOption={() => setMultiMode((current) => !current)}
        />

        <div className="space-y-4">
          {tasks.map((task) => (
            <section key={task.title} className="card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-brand">
                      {task.subject}
                    </span>
                    <span className="text-xs text-slate-400">{task.due}</span>
                  </div>
                  <h2 className="mt-1.5 text-base font-bold text-ink">{task.title}</h2>
                </div>

                {task.status === "Graded" ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-brand">
                    <CheckCircle2 size={13} /> {task.score}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                    <Clock size={13} /> {task.score}
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs">
                <p className="text-slate-600">{task.feedback}</p>
                <button
                  type="button"
                  className="btn btn-ghost py-1 text-xs"
                  onClick={() => toast(`Opening details for ${task.title}...`)}
                >
                  <FileText size={12} /> View Task
                </button>
              </div>
            </section>
          ))}
          {tasks.length === 0 && (
            <p className="card text-sm text-slate-500">No homework or projects are currently available.</p>
          )}
        </div>
      </div>
    </div>
  );
}
