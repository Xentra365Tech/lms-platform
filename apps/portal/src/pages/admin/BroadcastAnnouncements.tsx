import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import {
  Download, Search, ChevronDown, RefreshCw, BellRing, Mail, MessageSquare,
  Send,
} from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

interface BroadcastRow {
  id: string;
  subject: string;
  ref: string;
  audience: string;
  recipients: number;
  date: string;
  time: string;
  readPct: number;
  channels: Array<"portal" | "email" | "sms">;
  body: string;
}

function normalizeAnnouncements(rows: Array<Record<string, unknown>>): BroadcastRow[] {
  return rows.map((r, idx) => {
    const created = r.created_at ? new Date(String(r.created_at)) : null;
    const rawChannels = Array.isArray(r.channels) ? r.channels : ["portal", "email"];
    const channels = rawChannels.filter(
      (c): c is "portal" | "email" | "sms" => c === "portal" || c === "email" || c === "sms"
    );

    return {
      id: String(r.id ?? `ann-${idx + 1}`),
      subject: String(r.title ?? r.subject ?? "Announcement"),
      ref: String(r.reference ?? r.id ?? `#BRD-${1000 + idx}`).slice(0, 12),
      audience: String(r.audience ?? r.target_role ?? "All Parents & Staff"),
      recipients: Number(r.recipients_count ?? r.recipients ?? 0) || 0,
      date: created && !Number.isNaN(created.getTime()) ? created.toLocaleDateString("en-GB") : "—",
      time: created && !Number.isNaN(created.getTime()) ? created.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—",
      readPct: Number(r.read_pct ?? 0) || 0,
      channels: channels.length ? channels : ["portal"],
      body: String(r.body ?? r.message ?? ""),
    };
  });
}

export default function BroadcastAnnouncements() {
  const toast = useToast();
  const [broadcasts, setBroadcasts] = useState<BroadcastRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [q, setQ] = useState("");
  const [recip, setRecip] = useState({ parents: true, teachers: false, students: false, defaulters: true });
  const [channels, setChannels] = useState({ portal: true, email: true, sms: true });
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [timing, setTiming] = useState("now");
  const [audience, setAudience] = useState("All Audiences");
  const [channelFilter, setChannelFilter] = useState("All Channels");
  const [expandedRef, setExpandedRef] = useState<string | null>(null);
  const [draftSaved, setDraftSaved] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await lmsApi.getAnnouncements();
      setBroadcasts(normalizeAnnouncements(res.announcements ?? []));
    } catch (err) {
      setBroadcasts([]);
      setError(err instanceof Error ? err.message : "Failed to load announcements");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const visibleBroadcasts = useMemo(
    () =>
      broadcasts.filter((broadcast) => {
        const matchesSearch = !q || `${broadcast.subject} ${broadcast.ref} ${broadcast.audience}`.toLowerCase().includes(q.toLowerCase());
        const matchesAudience =
          audience === "All Audiences" ||
          (audience === "Parents Only" && broadcast.audience.toLowerCase().includes("parent")) ||
          (audience === "Staff Only" && broadcast.audience.toLowerCase().includes("staff"));
        const matchesChannel =
          channelFilter === "All Channels" ||
          broadcast.channels.includes(channelFilter === "SMS" ? "sms" : channelFilter === "Email" ? "email" : "portal");
        return matchesSearch && matchesAudience && matchesChannel;
      }),
    [broadcasts, q, audience, channelFilter]
  );

  const sendBroadcast = () => {
    if (!subject.trim() || !body.trim()) return toast("Add a subject and message before sending");
    if (!Object.values(recip).some(Boolean) || !Object.values(channels).some(Boolean)) {
      return toast("Select recipients and a delivery channel");
    }
    setDraftSaved(false);
    toast("Composer ready — connect POST /api/announcements to persist broadcasts.");
  };

  return (
    <div className="-m-4 sm:-m-6">
      <div className="bg-white px-6 py-4">
        <Breadcrumb trail={[{ label: "Communication & Administration" }, { label: "Broadcast & Announcements" }]} />
      </div>

      <div className="min-h-screen bg-indigo-50/70 p-6">
        <div className="mb-5">
          <h1 className="text-xl font-bold">Broadcast & Announcements</h1>
          <p className="mt-1 text-sm text-slate-500">View live announcements and compose targeted notices.</p>
        </div>

        {error && (
          <div className="mb-4 flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <span>Announcements API error: {error}</span>
            <button className="btn btn-ghost btn-sm" onClick={() => void load()}>Retry</button>
          </div>
        )}

        <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
          <div className="flex flex-col gap-5">
            <section className="card overflow-hidden p-0">
              <div className="flex flex-wrap items-center gap-3 p-4">
                <h2 className="font-semibold">Recent Broadcast History & Audit Log</h2>
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-brand">{broadcasts.length} Live</span>
                <div className="ml-auto flex gap-2">
                  <button className="icon-btn" onClick={() => toast("Downloading history...")}><Download size={15} /></button>
                  <button className="icon-btn" onClick={() => void load()} aria-label="Refresh broadcast history"><RefreshCw size={15} /></button>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 px-4 pb-3">
                <label className="flex flex-1 min-w-48 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-500">
                  <Search size={15} />
                  <input className="flex-1 bg-transparent text-sm text-ink outline-none" placeholder="Search broadcasts by subject or tag…" value={q} onChange={(e) => setQ(e.target.value)} />
                </label>
                <select value={audience} onChange={(e) => setAudience(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none">
                  <option>All Audiences</option><option>Parents Only</option><option>Staff Only</option>
                </select>
                <select value={channelFilter} onChange={(e) => setChannelFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none">
                  <option>All Channels</option><option>SMS</option><option>Email</option><option>Portal</option>
                </select>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-y border-slate-200">
                      {["BROADCAST SUBJECT", "TARGET AUDIENCE", "CHANNELS", "DISPATCHED", "DELIVERY / READ", "ACTIONS"].map((h) => (
                        <th key={h} className="py-3 pl-3 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {loading && (
                      <tr><td colSpan={6} className="py-8 text-center text-slate-500">Loading announcements from API…</td></tr>
                    )}
                    {!loading && visibleBroadcasts.length === 0 && (
                      <tr><td colSpan={6} className="py-8 text-center text-slate-500">No announcements found for this tenant.</td></tr>
                    )}
                    {!loading && visibleBroadcasts.map((b) => (
                      <Fragment key={b.id}>
                        <tr className="border-t border-slate-100 hover:bg-slate-50">
                          <td className="py-3 pl-3"><p className="font-semibold">{b.subject}</p><p className="text-xs text-slate-400">• Ref: {b.ref}</p></td>
                          <td className="py-3 pl-3"><p>{b.audience}</p><p className="text-xs text-slate-500">{b.recipients.toLocaleString()} Recipients</p></td>
                          <td className="py-3 pl-3">
                            <div className="flex gap-1">
                              {b.channels.includes("portal") && <span className="grid size-6 place-items-center rounded bg-indigo-100 text-indigo-700"><BellRing size={12} /></span>}
                              {b.channels.includes("email") && <span className="grid size-6 place-items-center rounded bg-blue-100 text-blue-700"><Mail size={12} /></span>}
                              {b.channels.includes("sms") && <span className="grid size-6 place-items-center rounded bg-green-100 text-green-700"><MessageSquare size={12} /></span>}
                            </div>
                          </td>
                          <td className="py-3 pl-3"><p className="text-sm">{b.date}</p><p className="text-xs text-slate-500">{b.time}</p></td>
                          <td className="py-3 pl-3">
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200">
                                <div className="h-full rounded-full bg-green-500" style={{ width: `${Math.min(100, b.readPct)}%` }} />
                              </div>
                              <span className="text-xs font-semibold text-green-600">{b.readPct}% Read</span>
                            </div>
                          </td>
                          <td className="py-3 pl-3">
                            <button className="icon-btn" aria-label={`Expand ${b.ref}`} onClick={() => setExpandedRef((current) => (current === b.id ? null : b.id))}>
                              <ChevronDown size={13} />
                            </button>
                          </td>
                        </tr>
                        {expandedRef === b.id && (
                          <tr className="bg-indigo-50/50">
                            <td colSpan={6} className="px-3 py-3 text-xs text-slate-600">{b.body || "No additional announcement body."}</td>
                          </tr>
                        )}
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <aside className="card flex flex-col gap-4 h-fit">
            <h2 className="font-bold">Compose Announcement</h2>
            <div className="flex flex-wrap gap-2 text-xs">
              {(["parents", "teachers", "students", "defaulters"] as const).map((k) => (
                <label key={k} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 cursor-pointer capitalize">
                  <input type="checkbox" checked={recip[k]} onChange={() => setRecip({ ...recip, [k]: !recip[k] })} />
                  {k}
                </label>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              {(["portal", "email", "sms"] as const).map((k) => (
                <label key={k} className="flex items-center gap-1.5 rounded-lg bg-indigo-50 px-2.5 py-1.5 cursor-pointer capitalize">
                  <input type="checkbox" checked={channels[k]} onChange={() => setChannels({ ...channels, [k]: !channels[k] })} />
                  {k}
                </label>
              ))}
            </div>
            <input className="input w-full text-sm" placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
            <textarea rows={5} className="input w-full text-sm" placeholder="Write announcement message…" value={body} onChange={(e) => setBody(e.target.value)} />
            <select className="input w-full text-sm" value={timing} onChange={(e) => setTiming(e.target.value)}>
              <option value="now">Send immediately</option>
              <option value="scheduled">Schedule for later</option>
            </select>
            <div className="flex gap-2">
              <button className="btn btn-ghost flex-1 justify-center" onClick={() => { setDraftSaved(true); toast("Draft saved locally"); }}>
                {draftSaved ? "Draft Saved ✓" : "Save Draft"}
              </button>
              <button className="btn btn-primary flex-1 justify-center" onClick={sendBroadcast}>
                <Send size={14} /> Dispatch
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}