import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  CreditCard,
  FileText,
  MessagesSquare,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import ChildSwitcher, { CHILDREN_LIST } from "../../components/ChildSwitcher.tsx";

const QUICK_LINKS = [
  { label: "Tuition, Bills & Payment", description: "Review balances and payment options", to: "/parent/tuition-bills", icon: CreditCard },
  { label: "Terminal Report Cards", description: "View grades and term summaries", to: "/parent/report-cards", icon: FileText },
  { label: "Homework & Project Tracker", description: "Check deadlines and teacher feedback", to: "/parent/homework", icon: ClipboardCheck },
  { label: "Attendance & Absence", description: "Review attendance and notify the school", to: "/parent/attendance", icon: CheckCircle2 },
  { label: "School Calendar", description: "See school events and important dates", to: "/parent/calendar", icon: Calendar },
  { label: "School Updates & Messages", description: "Read school notices and contact the form tutor", to: "/parent/messages", icon: MessagesSquare },
];

export default function ParentDashboard() {
  const [childId, setChildId] = useState(CHILDREN_LIST[0].id);
  const [multiMode, setMultiMode] = useState(false);
  const child = CHILDREN_LIST.find((candidate) => candidate.id === childId) ?? CHILDREN_LIST[0];
  const attendance = child.id === "samuel" ? "98.2%" : "100%";
  const hasOutstandingFees = child.id === "samuel";

  return (
    <div className="-m-4 sm:-m-6">
      <div className="border-b border-slate-100 bg-white px-6 py-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Parent Portal</span>
          <ChevronRight size={14} />
          <b className="text-ink">Overview</b>
        </div>
      </div>

      <div className="min-h-screen space-y-5 bg-indigo-50/50 p-6">
        <header>
          <h1 className="text-xl font-bold">Family Overview</h1>
          <p className="mt-1 text-sm text-slate-500">
            A quick view of {child.name}&apos;s school progress, fees, and upcoming dates.
          </p>
        </header>

        <ChildSwitcher
          selectedId={child.id}
          onSelect={setChildId}
          showMultiOption={multiMode}
          onToggleMultiOption={() => setMultiMode((current) => !current)}
        />

        <section className="grid gap-4 sm:grid-cols-3">
          <Link to="/parent/tuition-bills" className="card group hover:border-brand">
            <div className="flex items-start justify-between">
              <p className="text-[10px] font-bold uppercase text-slate-400">FEE BALANCE</p>
              <Wallet size={17} className={hasOutstandingFees ? "text-amber-600" : "text-green-600"} />
            </div>
            <p className="mt-1 text-2xl font-extrabold text-ink">{child.balanceLabel}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand">
              Review fees <ArrowUpRight size={13} />
            </span>
          </Link>

          <Link to="/parent/report-cards" className="card group hover:border-brand">
            <div className="flex items-start justify-between">
              <p className="text-[10px] font-bold uppercase text-slate-400">TERM AVERAGE</p>
              <FileText size={17} className="text-brand" />
            </div>
            <p className="mt-1 text-2xl font-extrabold text-ink">{child.avgLabel}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand">
              View report card <ArrowUpRight size={13} />
            </span>
          </Link>

          <Link to="/parent/attendance" className="card group hover:border-brand">
            <div className="flex items-start justify-between">
              <p className="text-[10px] font-bold uppercase text-slate-400">ATTENDANCE</p>
              <CheckCircle2 size={17} className="text-green-600" />
            </div>
            <p className="mt-1 text-2xl font-extrabold text-ink">{attendance}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand">
              View attendance history <ArrowUpRight size={13} />
            </span>
          </Link>
        </section>

        <div className="grid gap-5 lg:grid-cols-2">
          <section className="card">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold">Coming up</h2>
                <p className="mt-1 text-xs text-slate-500">An important date on the school calendar</p>
              </div>
              <Calendar size={18} className="text-brand" />
            </div>
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
              <span className="rounded-lg bg-indigo-100 px-2.5 py-2 text-center text-[10px] font-bold text-brand">
                09 OCT
              </span>
              <div>
                <p className="text-sm font-semibold">Mid-Term CA Submission Cutoff</p>
                <p className="mt-1 text-xs text-slate-500">Academic deadline • Term 1</p>
              </div>
            </div>
            <Link to="/parent/calendar" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline">
              Open school calendar <ChevronRight size={14} />
            </Link>
          </section>

          <section className="card">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold">Family reminders</h2>
                <p className="mt-1 text-xs text-slate-500">Items to keep an eye on for {child.name}</p>
              </div>
              <ClipboardCheck size={18} className="text-brand" />
            </div>
            <div className="mt-4 space-y-3">
              {hasOutstandingFees && (
                <div className="flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
                  <Wallet size={15} className="mt-0.5 flex-none" />
                  <p>Outstanding tuition balance: {child.balanceLabel}. See the fee page for invoice details.</p>
                </div>
              )}
              <div className="flex items-start gap-2 rounded-lg bg-indigo-50 p-3 text-xs text-indigo-800">
                <ClipboardCheck size={15} className="mt-0.5 flex-none" />
                <p>Check homework deadlines and read the latest teacher feedback.</p>
              </div>
            </div>
            <Link to="/parent/homework" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline">
              Open homework tracker <ChevronRight size={14} />
            </Link>
          </section>
        </div>

        <section>
          <h2 className="mb-3 font-bold">Quick links</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {QUICK_LINKS.map(({ label, description, to, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand hover:shadow-sm"
              >
                <span className="grid size-10 flex-none place-items-center rounded-xl bg-indigo-50 text-brand">
                  <Icon size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <b className="block text-sm">{label}</b>
                  <span className="mt-0.5 block text-xs text-slate-500">{description}</span>
                </span>
                <ChevronRight size={16} className="flex-none text-slate-400" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
