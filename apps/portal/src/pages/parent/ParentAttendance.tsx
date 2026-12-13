import { useState } from "react";
import { CalendarDays, CheckCircle2, ChevronRight, Clock3, FileWarning, Send, XCircle } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import ChildSwitcher, { CHILDREN_LIST } from "../../components/ChildSwitcher.tsx";

type AttendanceStatus = "Present" | "Late" | "Absent" | "Excused";

interface AttendanceRecord {
  date: string;
  status: AttendanceStatus;
  note: string;
}

interface ChildAttendance {
  rate: string;
  present: string;
  late: string;
  absent: string;
  records: AttendanceRecord[];
}

const ATTENDANCE_BY_CHILD: Record<string, ChildAttendance> = {
  samuel: {
    rate: "98.2%",
    present: "54 days",
    late: "1 day",
    absent: "0 days",
    records: [
      { date: "Fri, 11 Dec 2026", status: "Present", note: "Checked in at 7:48 AM" },
      { date: "Thu, 10 Dec 2026", status: "Present", note: "Checked in at 7:51 AM" },
      { date: "Wed, 09 Dec 2026", status: "Late", note: "Checked in at 8:14 AM" },
      { date: "Tue, 08 Dec 2026", status: "Present", note: "Checked in at 7:46 AM" },
      { date: "Mon, 07 Dec 2026", status: "Present", note: "Checked in at 7:49 AM" },
    ],
  },
  grace: {
    rate: "100%",
    present: "52 days",
    late: "0 days",
    absent: "0 days",
    records: [
      { date: "Fri, 11 Dec 2026", status: "Present", note: "Checked in at 7:42 AM" },
      { date: "Thu, 10 Dec 2026", status: "Present", note: "Checked in at 7:45 AM" },
      { date: "Wed, 09 Dec 2026", status: "Present", note: "Checked in at 7:43 AM" },
      { date: "Tue, 08 Dec 2026", status: "Present", note: "Checked in at 7:47 AM" },
      { date: "Mon, 07 Dec 2026", status: "Present", note: "Checked in at 7:44 AM" },
    ],
  },
};

const STATUS_STYLES: Record<AttendanceStatus, string> = {
  Present: "bg-green-50 text-green-700",
  Late: "bg-amber-50 text-amber-700",
  Absent: "bg-red-50 text-red-700",
  Excused: "bg-indigo-50 text-indigo-700",
};

export default function ParentAttendance() {
  const toast = useToast();
  const [childId, setChildId] = useState(CHILDREN_LIST[0].id);
  const [showChildren, setShowChildren] = useState(false);
  const [absenceDate, setAbsenceDate] = useState("");
  const [absenceReason, setAbsenceReason] = useState("");
  const child = CHILDREN_LIST.find((candidate) => candidate.id === childId) ?? CHILDREN_LIST[0];
  const attendance = ATTENDANCE_BY_CHILD[child.id];

  const submitAbsenceNotice = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!absenceDate || !absenceReason.trim()) {
      toast("Choose an absence date and enter a reason.");
      return;
    }
    toast(`Absence notice prepared for ${child.name}.`);
    setAbsenceDate("");
    setAbsenceReason("");
  };

  return (
    <div className="-m-4 sm:-m-6">
      <div className="border-b border-slate-100 bg-white px-6 py-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Academic Performance Tracking</span>
          <ChevronRight size={14} />
          <b className="text-ink">Attendance &amp; Absence</b>
        </div>
      </div>

      <div className="min-h-screen space-y-5 bg-indigo-50/50 p-6">
        <header>
          <h1 className="text-xl font-bold">Attendance &amp; Absence</h1>
          <p className="mt-1 text-sm text-slate-500">
            Review recent attendance and prepare an absence notice for {child.name}.
          </p>
        </header>

        <ChildSwitcher
          selectedId={child.id}
          onSelect={setChildId}
          showMultiOption={showChildren}
          onToggleMultiOption={() => setShowChildren((current) => !current)}
        />

        <section className="grid gap-4 sm:grid-cols-4">
          <div className="card">
            <p className="text-[10px] font-bold uppercase text-slate-400">ATTENDANCE RATE</p>
            <p className="mt-1 text-2xl font-extrabold text-brand">{attendance.rate}</p>
            <p className="text-xs text-slate-500">This term</p>
          </div>
          <div className="card">
            <p className="text-[10px] font-bold uppercase text-slate-400">PRESENT</p>
            <p className="mt-1 text-2xl font-extrabold text-green-700">{attendance.present}</p>
            <p className="text-xs text-slate-500">Recorded school days</p>
          </div>
          <div className="card">
            <p className="text-[10px] font-bold uppercase text-slate-400">LATE</p>
            <p className="mt-1 text-2xl font-extrabold text-amber-700">{attendance.late}</p>
            <p className="text-xs text-slate-500">Late arrivals</p>
          </div>
          <div className="card">
            <p className="text-[10px] font-bold uppercase text-slate-400">ABSENT</p>
            <p className="mt-1 text-2xl font-extrabold text-ink">{attendance.absent}</p>
            <p className="text-xs text-slate-500">Unexcused absences</p>
          </div>
        </section>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="text-sm font-bold">Recent Attendance</h2>
                <p className="mt-1 text-xs text-slate-500">{child.name} • {child.classLabel}</p>
              </div>
              <CalendarDays size={18} className="text-brand" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold uppercase text-slate-500">
                    <th className="py-3 pl-5 text-left">DATE</th>
                    <th className="py-3 text-left">STATUS</th>
                    <th className="py-3 pr-5 text-left">DETAIL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {attendance.records.map((record) => (
                    <tr key={record.date}>
                      <td className="py-3.5 pl-5 font-medium text-ink">{record.date}</td>
                      <td className="py-3.5">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold ${STATUS_STYLES[record.status]}`}>
                          {record.status === "Present" ? <CheckCircle2 size={12} /> : null}
                          {record.status === "Late" ? <Clock3 size={12} /> : null}
                          {record.status === "Absent" ? <XCircle size={12} /> : null}
                          {record.status === "Excused" ? <FileWarning size={12} /> : null}
                          {record.status}
                        </span>
                      </td>
                      <td className="py-3.5 pr-5 text-slate-500">{record.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <form onSubmit={submitAbsenceNotice} className="card space-y-4">
            <div>
              <h2 className="text-sm font-bold">Notify the School</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Let the school know if {child.name.split(" ")[0]} will be away. This demo prepares a notice locally.
              </p>
            </div>
            <label className="block space-y-1.5 text-xs font-medium text-slate-600">
              Absence date
              <input
                type="date"
                required
                value={absenceDate}
                onChange={(event) => setAbsenceDate(event.target.value)}
                className="input w-full"
              />
            </label>
            <label className="block space-y-1.5 text-xs font-medium text-slate-600">
              Reason
              <textarea
                required
                rows={4}
                value={absenceReason}
                onChange={(event) => setAbsenceReason(event.target.value)}
                placeholder="Briefly explain the reason for the absence..."
                className="input w-full resize-y"
              />
            </label>
            <button type="submit" className="btn btn-primary w-full justify-center text-xs">
              <Send size={13} /> Prepare Absence Notice
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
