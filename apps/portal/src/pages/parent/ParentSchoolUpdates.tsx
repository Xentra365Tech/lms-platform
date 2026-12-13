import { useState } from "react";
import { Bell, ChevronRight, Mail, Megaphone, Send } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import ChildSwitcher, { CHILDREN_LIST } from "../../components/ChildSwitcher.tsx";

type UpdateCategory = "Academic" | "Finance" | "Events";

interface SchoolUpdate {
  id: string;
  category: UpdateCategory;
  date: string;
  sender: string;
  subject: string;
  preview: string;
  details: string;
}

const SCHOOL_UPDATES: SchoolUpdate[] = [
  {
    id: "conference",
    category: "Academic",
    date: "11 Dec 2026",
    sender: "Form Tutor",
    subject: "End-of-term progress meeting",
    preview: "Book a short meeting to discuss your child's progress and next steps.",
    details: "The form tutor is available for a parent meeting this week. Please use the contact option below to request a suitable time.",
  },
  {
    id: "fees",
    category: "Finance",
    date: "10 Dec 2026",
    sender: "Bursary Office",
    subject: "Term fee statement available",
    preview: "Your latest fee statement is ready to review in the parent portal.",
    details: "Open Tuition, Bills & Payment to review the current invoice, payment status, and available payment methods.",
  },
  {
    id: "excursion",
    category: "Events",
    date: "08 Dec 2026",
    sender: "School Office",
    subject: "Upcoming school excursion",
    preview: "Review the school calendar for the excursion schedule and required arrangements.",
    details: "Please check the School Calendar for the latest schedule and contact the school office if you have questions about attendance or arrangements.",
  },
];

const CATEGORIES: Array<UpdateCategory | "All"> = ["All", "Academic", "Finance", "Events"];

export default function ParentSchoolUpdates() {
  const toast = useToast();
  const [childId, setChildId] = useState(CHILDREN_LIST[0].id);
  const [showChildren, setShowChildren] = useState(false);
  const [filter, setFilter] = useState<UpdateCategory | "All">("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const child = CHILDREN_LIST.find((candidate) => candidate.id === childId) ?? CHILDREN_LIST[0];
  const updates = SCHOOL_UPDATES.filter((update) => filter === "All" || update.category === filter);

  return (
    <div className="-m-4 sm:-m-6">
      <div className="border-b border-slate-100 bg-white px-6 py-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>School Communication &amp; Scheduling</span>
          <ChevronRight size={14} />
          <b className="text-ink">School Updates &amp; Messages</b>
        </div>
      </div>

      <div className="min-h-screen space-y-5 bg-indigo-50/50 p-6">
        <header>
          <h1 className="text-xl font-bold">School Updates &amp; Messages</h1>
          <p className="mt-1 text-sm text-slate-500">
            School notices and helpful contacts for {child.name}&apos;s family.
          </p>
        </header>

        <ChildSwitcher
          selectedId={child.id}
          onSelect={setChildId}
          showMultiOption={showChildren}
          onToggleMultiOption={() => setShowChildren((current) => !current)}
        />

        <div className="flex flex-wrap gap-2" aria-label="Filter school updates">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                filter === category
                  ? "bg-brand text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="card space-y-3">
            {updates.map((update) => {
              const isExpanded = expandedId === update.id;
              return (
                <article key={update.id} className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <div className="flex items-start gap-3">
                    <span className="grid size-9 flex-none place-items-center rounded-lg bg-indigo-100 text-brand">
                      {update.category === "Academic" ? <Bell size={16} /> : <Megaphone size={16} />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold uppercase text-brand">
                          {update.category}
                        </span>
                        <span className="text-[11px] text-slate-400">{update.date}</span>
                      </div>
                      <h2 className="mt-1.5 text-sm font-bold text-ink">{update.subject}</h2>
                      <p className="mt-1 text-xs text-slate-500">{update.sender} • {update.preview}</p>
                      {isExpanded && (
                        <p className="mt-3 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-600">
                          {update.details}
                        </p>
                      )}
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedId(isExpanded ? null : update.id)}
                        className="mt-3 text-xs font-semibold text-brand hover:underline"
                      >
                        {isExpanded ? "Show less" : "Read update"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
            {updates.length === 0 && (
              <p className="py-6 text-center text-sm text-slate-500">No updates in this category.</p>
            )}
          </section>

          <aside className="card">
            <span className="grid size-10 place-items-center rounded-xl bg-indigo-50 text-brand">
              <Mail size={18} />
            </span>
            <h2 className="mt-3 text-sm font-bold">Contact the Form Tutor</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              For questions about {child.name.split(" ")[0]}&apos;s learning or wellbeing, contact the form tutor.
            </p>
            <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs font-medium text-slate-700">
              {child.id === "samuel" ? "Mrs. Chioma Okafor" : "Mr. Tunde Bakare"}
            </p>
            <button
              type="button"
              className="btn btn-primary mt-3 w-full justify-center text-xs"
              onClick={() => toast("Message composer is not connected yet.")}
            >
              <Send size={13} /> Compose Message
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}
