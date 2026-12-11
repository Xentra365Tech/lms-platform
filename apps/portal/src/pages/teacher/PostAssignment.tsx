import { useRef, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, ChevronDown, Clock3, Info, Link2, Upload } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";

type AssignmentMethod = "online" | "inclass";
type AssignmentForm = {
  session: string;
  term: string;
  subject: string;
  class: string;
  arm: string;
  title: string;
  instructions: string;
  dueDate: string;
  dueTime: string;
  maxMarks: string;
  method: AssignmentMethod | null;
};

const METHODS: { value: AssignmentMethod; label: string; description: string }[] = [
  { value: "online", label: "Online upload", description: "Students upload their work in the portal." },
  { value: "inclass", label: "In class", description: "Students hand in their work to you in class." },
];

export default function PostAssignment() {
  const toast = useToast();
  const nav = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<AssignmentForm>({ session:"", term:"", subject:"", class:"", arm:"", title:"", instructions:"", dueDate:"", dueTime:"", maxMarks:"", method:null });
  const [files, setFiles] = useState<File[]>([]);
  const [notify, setNotify] = useState(true);

  const set = (key: Exclude<keyof AssignmentForm, "method">) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm(current => ({ ...current, [key]: event.target.value }));
  const hasRecipients = Boolean(form.class && form.arm);
  const hasRequiredFields = Boolean(hasRecipients && form.subject && form.session && form.term && form.title && form.instructions && form.dueDate && form.dueTime && form.method);

  const handlePost = () => {
    if (!hasRequiredFields) { toast("Complete all required fields before posting"); return; }
    toast("Assignment posted! Students have been notified.");
    nav("/teacher");
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <TeacherBreadcrumb items={[
        { label: "Dashboard & Classroom Daily", to: "/teacher" },
        { label: "Assignments", to: "/teacher/assignments" },
        { label: "Post new assignment" },
      ]} />

      <div>
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Post New Assignment</h1>
            <p className="mt-1 text-sm text-slate-500">Create an assignment, choose who receives it, and post when you're ready.</p>
          </div>
          <div className="flex items-center gap-1.5 text-sm">
            <span className="size-2 rounded-full bg-orange-500"/>
            <span className="font-semibold text-orange-600">Draft · Not posted</span>
            <span className="ml-3 text-xs text-slate-400">New draft · Not saved yet</span>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-5">
            {/* class & subject */}
            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="font-semibold mb-0.5">Class & subject</h2>
              <p className="text-xs text-slate-500 mb-4">Choose the academic context and the students who will receive this assignment.</p>
              <div className="grid gap-4 sm:grid-cols-3 mb-4">
                <label className="grid gap-1.5 text-sm font-medium">
                  Academic session <span className="text-brand">*</span>
                  <div className="relative"><select className="input h-11 w-full appearance-none pr-8" value={form.session} onChange={set("session")}><option value="">Select session</option><option>2026/2027</option></select><ChevronDown size={13} className="pointer-events-none absolute right-3 top-3.5 text-slate-400"/></div>
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Term <span className="text-brand">*</span>
                  <div className="relative"><select className="input h-11 w-full appearance-none pr-8" value={form.term} onChange={set("term")}><option value="">Select term</option><option>Term 1</option><option>Term 2</option><option>Term 3</option></select><ChevronDown size={13} className="pointer-events-none absolute right-3 top-3.5 text-slate-400"/></div>
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Subject <span className="text-brand">*</span>
                  <div className="relative"><select className="input h-11 w-full appearance-none pr-8" value={form.subject} onChange={set("subject")}><option value="">Select subject</option><option>Mathematics</option><option>Physics</option><option>English Language</option><option>Chemistry</option></select><ChevronDown size={13} className="pointer-events-none absolute right-3 top-3.5 text-slate-400"/></div>
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="grid gap-1.5 text-sm font-medium">
                  Class <span className="text-brand">*</span>
                  <div className="relative"><select className="input h-11 w-full appearance-none pr-8" value={form.class} onChange={set("class")}><option value="">Select class</option><option>SSS 2</option><option>JSS 3</option></select><ChevronDown size={13} className="pointer-events-none absolute right-3 top-3.5 text-slate-400"/></div>
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Arm <span className="text-brand">*</span>
                  <div className="relative"><select className="input h-11 w-full appearance-none pr-8" value={form.arm} onChange={set("arm")}><option value="">Select arm</option><option>A (Gold)</option><option>B (Diamond)</option></select><ChevronDown size={13} className="pointer-events-none absolute right-3 top-3.5 text-slate-400"/></div>
                </label>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex flex-col justify-center">
                  {hasRecipients ? <p className="text-sm font-semibold text-green-700">✓ Recipients selected</p> : <p className="text-sm font-semibold text-slate-500">No recipients selected</p>}
                  <p className="text-xs text-slate-400">Students in the selected class and arm will receive the assignment.</p>
                </div>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                <Info size={14} aria-hidden="true" /> The portal session above is example context only. Assignment recipients and term are not yet selected.
              </p>
            </section>

            {/* assignment details */}
            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="font-semibold mb-0.5">Assignment details</h2>
              <p className="text-xs text-slate-500 mb-4">These instructions and resources will be visible to students when you post.</p>
              <label className="grid gap-1.5 text-sm font-medium mb-4">
                Assignment title <span className="text-brand">*</span>
                <input className="input h-11" placeholder="Enter a clear, descriptive title" value={form.title} onChange={set("title")}/>
              </label>
              <div className="grid gap-1.5 mb-4">
                <span className="text-sm font-medium">Instructions <span className="text-brand">*</span></span>
                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  <div className="flex items-center gap-1 border-b border-slate-200 bg-slate-50 px-2 py-1.5">
                    <select className="bg-transparent text-xs outline-none text-slate-600 pr-1"><option>Normal text</option></select>
                    {["B","I","U","☰","≡"].map(f=><button key={f} type="button" className="rounded px-1.5 py-0.5 text-xs hover:bg-slate-200">{f}</button>)}
                    <button type="button" aria-label="Insert link" className="rounded px-1.5 py-0.5 text-xs hover:bg-slate-200"><Link2 size={14} /></button>
                  </div>
                  <textarea rows={6} className="w-full resize-none p-3 text-sm outline-none"
                    placeholder="Describe what students should do…&#10;Include the task, expected work, and any resources they should use."
                    value={form.instructions} onChange={set("instructions")}/>
                  <div className="flex items-center justify-between border-t border-slate-100 px-3 py-1.5">
                    <span className="text-xs text-slate-400">Student-facing instructions</span>
                    <span className="text-xs text-slate-400">{form.instructions.length} words</span>
                  </div>
                </div>
              </div>
              <p className="mb-3 text-xs text-slate-400">Set how and when students submit in Submission settings below, not just in the instructions.</p>
              <div>
                <p className="text-sm font-medium mb-2">Attachments <span className="text-xs font-normal text-slate-400">(optional)</span></p>
                <input ref={fileRef} type="file" multiple hidden onChange={e=>setFiles(current=>[...current,...Array.from(e.target.files ?? [])])}/>
                <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-lg bg-brand-light text-brand"><Upload size={18} /></span>
                    <div>
                      <button className="text-sm font-semibold text-brand hover:underline" onClick={()=>fileRef.current?.click()}>Click to upload</button>
                      <span className="text-sm text-slate-500"> or drag and drop resources</span>
                      <p className="text-xs text-slate-400">Add worksheets, reading materials, or reference files.</p>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400">{files.length>0?`${files.length} file(s) attached`:"No files attached"}</span>
                </div>
              </div>
            </section>

            {/* submission settings */}
            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="font-semibold mb-0.5">Submission settings</h2>
              <p className="text-xs text-slate-500 mb-4">Choose the deadline and how students will hand in their work.</p>
              <div className="grid gap-4 sm:grid-cols-3 mb-4">
                <label className="grid gap-1.5 text-sm font-medium">
                  Due date <span className="text-brand">*</span>
                  <div className="relative"><input type="date" className="input h-11 w-full pl-9" value={form.dueDate} onChange={set("dueDate")}/><CalendarDays className="pointer-events-none absolute left-3 top-3 text-slate-400" size={16} aria-hidden="true" /></div>
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Due time <span className="text-brand">*</span>
                  <div className="relative"><input type="time" className="input h-11 w-full pl-9" value={form.dueTime} onChange={set("dueTime")}/><Clock3 className="pointer-events-none absolute left-3 top-3 text-slate-400" size={16} aria-hidden="true" /></div>
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Maximum marks (optional)
                  <input className="input h-11" placeholder="Enter marks" type="number" value={form.maxMarks} onChange={set("maxMarks")}/>
                </label>
              </div>
              <div className="mb-3">
                <p className="text-sm font-medium mb-2">Submission method <span className="text-brand">*</span></p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {METHODS.map(({ value, label, description })=>(
                    <label key={value} className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 ${form.method===value?"border-brand bg-brand-light":"border-slate-200 hover:bg-slate-50"}`}>
                      <input type="radio" name="method" value={value} checked={form.method===value} onChange={()=>setForm(current=>({...current,method:value}))} className="mt-0.5 accent-brand"/>
                      <div><p className="font-medium text-sm">{label}</p><p className="text-xs text-slate-500">{description}</p></div>
                    </label>
                  ))}
                </div>
                {!form.method && <p className="mt-2 text-xs text-slate-400">No method selected. Choose one before posting.</p>}
              </div>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/80 px-4 py-3">
                <p className="flex items-center gap-1.5 text-xs text-indigo-700">
                  <Info size={14} aria-hidden="true" />
                  <span>These settings tell students when and where to submit. <span className="text-brand">Leave maximum marks blank if you're not assigning a score.</span></span>
                </p>
              </div>
            </section>
          </div>

          {/* posting summary */}
          <aside className="card flex flex-col gap-4">
            <h2 className="font-bold">Posting summary</h2>
            <div className="rounded-xl bg-orange-50 border border-orange-200 p-3">
              <p className="text-sm font-bold text-orange-700">● Draft · Not posted</p>
              <p className="text-xs text-orange-600 mt-0.5">Not saved yet. Students cannot see this assignment until you post it.</p>
            </div>
            <div className="text-sm space-y-3">
              {[
                ["Recipients", hasRecipients ? `${form.class} ${form.arm}` : "No class or arm selected"],
                ["Subject", form.subject || "Not selected"],
                ["Academic session & term", (form.session && form.term) ? `${form.session} · ${form.term}` : "Not selected"],
                ["Deadline", (form.dueDate && form.dueTime) ? `${form.dueDate} ${form.dueTime}` : "Date and time not set"],
                ["Submission method", form.method ? (form.method==="online"?"Online upload":"In class") : "Not selected"],
                ["Maximum marks", form.maxMarks ? form.maxMarks : "Not set · Optional"],
              ].map(([l,v])=>(
                <div key={l} className="border-t border-slate-100 pt-3">
                  <p className="text-xs font-semibold text-slate-700">{l}</p>
                  <p className={`text-xs mt-0.5 ${v.includes("Not")||v.includes("not")?"text-slate-400":"text-slate-700"}`}>{v}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-100 pt-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Notify students when posting</span>
                <div className={`relative h-6 w-11 cursor-pointer rounded-full transition-colors ${notify?"bg-brand":"bg-slate-300"}`} onClick={()=>setNotify(!notify)}>
                  <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform ${notify?"translate-x-5":"translate-x-0.5"}`}/>
                </div>
              </div>
              <p className="mt-1 text-xs text-slate-400">On · Send a notification to the selected recipients.</p>
            </div>
            <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-3">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-indigo-700"><Info size={15} aria-hidden="true" /> Ready when you are</p>
              <p className="text-xs text-slate-500 mt-0.5">Complete the required fields before posting. You can save an unfinished assignment as a draft.</p>
            </div>
          </aside>
        </div>
      </div>

      {/* sticky footer */}
      <div className="sticky bottom-0 flex items-center justify-between border-t border-slate-200 bg-white px-6 py-4 shadow-lg">
        <div>
          <p className="text-xs font-semibold text-slate-700">* Required before posting</p>
          <p className="text-xs text-slate-400">Save your progress at any time. Drafts are not visible to students and do not send notifications.</p>
        </div>
        <div className="flex gap-2.5">
          <button className="btn btn-ghost text-sm" onClick={()=>toast("Draft saved!")}>Save draft</button>
          <button className={`btn text-sm ${hasRequiredFields?"btn-primary":"bg-slate-300 text-slate-500"}`}
            onClick={handlePost} disabled={!hasRequiredFields}>
            Post assignment
          </button>
        </div>
      </div>
      {!hasRequiredFields && <p className="bg-white pb-3 text-right pr-6 text-xs text-slate-400">Complete all required fields to post this assignment.</p>}
    </div>
  );
}