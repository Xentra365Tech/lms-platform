import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import {
  Download, Wallet, GraduationCap, ListChecks, UserPlus, FileText,
  Megaphone, TrendingUp, AlertTriangle, Zap, MessageSquare, Radio, CalendarDays,
} from "lucide-react";
import StatCard from "../../components/StatCard.tsx";
import Badge from "../../components/Badge.tsx";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { TermFeeIcon, StaffRosterIcon } from "../../components/icons.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { downloadCSV } from "../../utils.ts";
import { lmsApi } from "../../lib/lms.ts";

const toRows = (a) => a.map(([name, outstanding, exempt, collected]) => ({ name, outstanding, exempt, collected }));
const sets = [
  toRows([["Pri 1-3", 38, 24, 38], ["Pri 4-6", 28, 24, 48], ["JSS 1", 30, 26, 44], ["JSS 2", 36, 18, 46], ["JSS 3", 28, 20, 52], ["SS 1-2", 38, 16, 30], ["SS 3", 40, 22, 36]]),
  toRows([["Term 1", 15, 10, 75], ["Term 2", 22, 12, 66], ["Term 3", 30, 14, 56]]),
  toRows([["Sep", 60, 10, 30], ["Oct", 45, 12, 43], ["Nov", 35, 12, 53], ["Dec", 28, 14, 58], ["Jan", 22, 14, 64]]),
];
const tabNames = ["By Class Level", "By Term Trend", "Monthly Recovery"];

const quickOps = [
  { label: "New Student", sub: "Admit & Assign Arm", icon: UserPlus, to: "/students" },
  { label: "Issue Invoice", sub: "Tuition & Levies", icon: FileText, to: "/invoices" },
  { label: "Broadcast SMS", sub: "Parent Notification", icon: Megaphone, to: "/broadcast" },
  { label: "Class Transfer", sub: "Promotion Matrix", icon: TrendingUp, to: "/enrollment" },
];

const formatNaira = (amount: number) =>
  `₦${Number(amount || 0).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;

function FeeChart({ collectedTotal, outstandingTotal }: { collectedTotal: number; outstandingTotal: number }) {
  const [tab, setTab] = useState(0);
  return (
    <section className="card">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[17px] font-semibold">Fee Collection & Revenue Analytics</h2>
          <p className="mt-2 text-slate-500">Recovery progress across academic sections and grade tiers</p>
        </div>
        <div className="flex rounded-xl bg-indigo-50 p-1">
          {tabNames.map((n, i) => (
            <button key={n} onClick={() => setTab(i)} className={`rounded-lg px-2.5 py-2 text-xs ${tab === i ? "bg-white font-semibold text-brand" : "text-slate-600"}`}>{n}</button>
          ))}
        </div>
        <Link to="/invoices" className="link">View Defaulters →</Link>
      </div>
      <div className="mb-2 mt-5 h-64 rounded-2xl p-2 pt-4 ring-1 ring-slate-200">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={sets[tab]} barSize={42} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="4 4" />
            <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={12} />
            <YAxis hide />
            <Tooltip cursor={{ fill: "#f6ecfe" }} formatter={(v, n) => [`${v}%`, n]} />
            <Bar dataKey="collected" name="Collected" stackId="a" fill="#b44cf5" />
            <Bar dataKey="exempt" name="Exemptions" stackId="a" fill="#f1e0fb" />
            <Bar dataKey="outstanding" name="Outstanding" stackId="a" fill="#4200b0" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex flex-wrap gap-4 text-xs">
        {[
          ["#b44cf5", `Collected (${formatNaira(collectedTotal)})`],
          ["#4200b0", `Outstanding / Due (${formatNaira(outstandingTotal)})`],
        ].map(([c, l]) => (
          <span key={l} className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm" style={{ background: c }} />{l}</span>
        ))}
      </div>
      <p className="mt-2 text-xs">Synced live from <b>/api/invoices</b></p>
      <div className="mt-3.5 flex gap-2 rounded-md bg-slate-100 px-3 py-2.5 text-xs text-brand">
        <Zap size={14} className="mt-0.5 flex-none" /> Real-time invoice totals reflect current Supabase records for the active tenant.
      </div>
    </section>
  );
}

function Attendance({ totalStudents }: { totalStudents: number }) {
  const toast = useToast();
  return (
    <section className="card min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-[17px] font-semibold">Attendance & Student Demographics</h2>
          <p className="mt-2 text-slate-500">Live roster snapshot and absentee triage</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs text-indigo-700"><Radio size={12} /> API Connected</span>
      </div>
      <div className="mt-5 grid min-w-0 gap-5 xl:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col items-center gap-3.5 rounded-xl bg-indigo-50/70 p-4 sm:p-5">
          <div className="relative size-[170px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={[{ v: 100 }, { v: 0 }]} dataKey="v" innerRadius={52} outerRadius={70} startAngle={90} endAngle={-270} stroke="none">
                  <Cell fill="#565e78" /><Cell fill="#e3e5ec" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <b className="text-xl">{totalStudents}</b>
              <small className="text-xs text-slate-500">Total Enrolled</small>
            </div>
          </div>
          <div className="grid w-full grid-cols-2 gap-x-4 gap-y-2 text-xs">
            <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-blue-600" />Enrolled: {totalStudents}</span>
            <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-gray-500" />Source: Live DB</span>
          </div>
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold">Attendance Quick Action</h3>
            <button className="btn btn-primary btn-sm" onClick={() => toast("Navigate to Attendance Tracker to record today's roll call.")}>
              <MessageSquare size={14} /> Open Attendance
            </button>
          </div>
          <p className="mt-3 rounded-lg bg-indigo-50/70 px-3 py-4 text-sm text-slate-600">
            Historical absentee watchlists will populate here once a <code>GET /api/attendance</code> endpoint is added.
          </p>
          <Link to="/students" className="link mt-3 inline-block text-xs">View Full Student Directory →</Link>
        </div>
      </div>
    </section>
  );
}

function RightColumn({ announcements }: { announcements: Array<Record<string, unknown>> }) {
  const toast = useToast();
  const [done, setDone] = useState<{ fees?: boolean; cards?: boolean }>({});
  const review = (k: "fees" | "cards", msg: string) => { setDone({ ...done, [k]: true }); toast(msg); };
  const left = 2 - Object.keys(done).length;

  return (
    <aside className="flex min-w-0 flex-col gap-5">
      <section className="card">
        <h2 className="text-[17px] font-semibold">Quick Operations Hub</h2>
        <div className="mt-3.5 grid grid-cols-2 gap-3">
          {quickOps.map(({ label, sub, icon: Icon, to }) => (
            <Link key={label} to={to} className="flex min-h-24 flex-col gap-1 rounded-xl bg-slate-100 p-3.5 hover:bg-indigo-100">
              <Icon size={18} className="mb-2 text-brand" /><strong>{label}</strong><small className="text-xs text-slate-500">{sub}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-1.5 text-[17px] font-semibold"><AlertTriangle size={16} /> Pending Approvals</h2>
          <Badge tone={left ? "purple" : "green"}>{left ? `${left} Action Required` : "All reviewed"}</Badge>
        </div>
        <div className="mt-3 rounded-lg bg-slate-100 p-3">
          <div className="flex justify-between"><strong>Fee Adjustments</strong><small className="text-xs text-slate-500">Bursary</small></div>
          <p className="my-1.5 mb-2.5 text-[13px] text-slate-500">Sibling discount and scholarship fee revisions awaiting sign-off.</p>
          <button className="btn btn-ghost btn-sm" disabled={done.fees} onClick={() => review("fees", "Fee adjustments marked reviewed")}>{done.fees ? "Reviewed ✓" : "Review Requests"}</button>
        </div>
        <div className="mt-3 rounded-lg bg-slate-100 p-3">
          <div className="flex justify-between"><strong>Term Report Cards</strong><small className="text-xs text-brand">Academics</small></div>
          <p className="my-1.5 mb-2.5 text-[13px] text-slate-500">Review submitted master grades for publication.</p>
          <button className="btn btn-primary btn-sm" disabled={done.cards} onClick={() => review("cards", "Report cards marked signed")}>{done.cards ? "Signed ✓" : "Review & Sign"}</button>
        </div>
      </section>

      <section className="card">
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-semibold">Live Announcements</h2>
          <Link className="link" to="/broadcast">View All ({announcements.length}) →</Link>
        </div>
        <ul className="relative mt-5 flex flex-col gap-5 before:absolute before:bottom-2 before:left-[4px] before:top-2 before:w-0.5 before:bg-purple-200">
          {announcements.length === 0 && (
            <li className="pl-6 text-sm text-slate-500">No announcements posted yet.</li>
          )}
          {announcements.slice(0, 5).map((a, i) => (
            <li key={String(a.id ?? i)} className="relative pl-6">
              <span className="absolute left-0 top-1.5 size-2.5 rounded-full bg-brand ring-2 ring-white" />
              <p className="text-[15px] font-semibold leading-snug">{String(a.title ?? a.subject ?? "Announcement")}</p>
              <small className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                <span>{String(a.audience ?? a.target_role ?? "All")}</span>
                <span>•</span>
                <span className="font-medium text-brand">Live</span>
              </small>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <div className="flex items-center justify-between">
          <h4 className="text-[11px] font-semibold tracking-wide text-slate-600">SYSTEM STATUS</h4>
          <CalendarDays size={14} className="text-brand" />
        </div>
        <div className="mt-2.5 flex justify-between rounded-md bg-indigo-50/70 px-3 py-2.5 text-[11px]">
          <span><i className="mr-1 inline-block size-1.5 rounded-full bg-brand" />Supabase Fastify API</span>
          <b className="text-brand">Connected</b>
        </div>
      </section>
    </aside>
  );
}

export default function Dashboard() {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [students, setStudents] = useState<Array<Record<string, unknown>>>([]);
  const [invoices, setInvoices] = useState<Array<Record<string, unknown>>>([]);
  const [classes, setClasses] = useState<Array<Record<string, unknown>>>([]);
  const [sessions, setSessions] = useState<Array<Record<string, unknown>>>([]);
  const [announcements, setAnnouncements] = useState<Array<Record<string, unknown>>>([]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [sRes, iRes, cRes, sesRes, aRes] = await Promise.all([
        lmsApi.getStudents(),
        lmsApi.getInvoices(),
        lmsApi.getClasses(),
        lmsApi.getSessions(),
        lmsApi.getAnnouncements(),
      ]);
      setStudents(sRes.students ?? []);
      setInvoices(iRes.invoices ?? []);
      setClasses(cRes.classes ?? []);
      setSessions(sesRes.sessions ?? []);
      setAnnouncements(aRes.announcements ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const { collectedTotal, outstandingTotal } = useMemo(() => {
    let collected = 0;
    let outstanding = 0;
    for (const inv of invoices) {
      const amt = Number(inv.amount ?? inv.total_amount ?? 0);
      const status = String(inv.status ?? "").toLowerCase();
      if (status === "paid") collected += amt;
      else outstanding += amt;
    }
    return { collectedTotal: collected, outstandingTotal: outstanding };
  }, [invoices]);

  const currentSession = useMemo(
    () => sessions.find((s) => s.is_current) ?? sessions[0] ?? null,
    [sessions]
  );

  const ledger = () => {
    downloadCSV("daily-ledger.csv", [
      { Item: "Collected", Amount: formatNaira(collectedTotal) },
      { Item: "Outstanding", Amount: formatNaira(outstandingTotal) },
      { Item: "Total Invoices", Amount: String(invoices.length) },
      { Item: "Total Students", Amount: String(students.length) },
    ]);
    toast("Daily ledger downloaded");
  };

  return (
    <>
      <div className="mb-5"><Breadcrumb trail={[{ label: "Dashboard & Analytics" }, { label: "Overview" }]} /></div>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="mb-2 text-[17px] font-semibold">Dashboard Overview</h1>
          <Badge tone="purple">
            ● {currentSession ? `${String(currentSession.name ?? "Active Session")} • ${String(currentSession.active_term ?? "Active Term")}` : "Live API"}
          </Badge>
        </div>
        <div className="flex flex-wrap gap-2.5 print:hidden">
          <button className="btn btn-ghost" onClick={() => window.print()}><Download size={14} /> Export Report (PDF)</button>
          <button className="btn btn-primary" onClick={ledger}><Wallet size={14} /> Generate Daily Ledger</button>
        </div>
      </div>

      {error && (
        <div className="mb-4 flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <span>Dashboard load error: {error}</span>
          <button className="btn btn-ghost btn-sm" onClick={() => void load()}>Retry</button>
        </div>
      )}

      <div className="mb-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Enrollment" value={loading ? "…" : String(students.length)} icon={GraduationCap} />
        <StatCard label="Term Fee Collection" value={loading ? "…" : formatNaira(collectedTotal)} icon={TermFeeIcon} />
        <StatCard label="Active Classes" value={loading ? "…" : String(classes.length)} icon={ListChecks} />
        <StatCard label="Live Invoices" value={loading ? "…" : String(invoices.length)} icon={StaffRosterIcon} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-5">
          <FeeChart collectedTotal={collectedTotal} outstandingTotal={outstandingTotal} />
          <Attendance totalStudents={students.length} />
        </div>
        <RightColumn announcements={announcements} />
      </div>
    </>
  );
}