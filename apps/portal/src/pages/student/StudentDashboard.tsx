import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Calendar,
  Plus,
  GraduationCap,
  MessageSquare,
  Megaphone,
  Archive,
} from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import StudentSummaryRow from "../../components/student/StudentSummaryRow.tsx";
import StudentThreadWorkspace, {
  type StudentFacultyThread,
  type FacultyDirectoryEntry,
} from "../../components/student/StudentThreadWorkspace.tsx";
import StudentGovernanceFooter from "../../components/student/StudentGovernanceFooter.tsx";

const INITIAL_THREADS: StudentFacultyThread[] = [
  {
    id: "t-okafor",
    initials: "CO",
    name: "Mrs. Chioma Okafor",
    badge: "Form Tutor",
    department: "SSS 2A Form Master",
    timeLabel: "10:50 AM",
    preview: "Good morning Samuel! Yes, Dr. Alabi extended the Physics lab deadline to Friday.",
    unread: true,
    messages: [
      {
        id: "m1",
        senderName: "Samuel Adebayo",
        senderRole: "Student • SSS 2A",
        timestamp: "10:42 AM",
        isStudent: true,
        body: "Good morning Mrs. Okafor, I wanted to confirm if our Physics Lab Report submission deadline was extended to Friday night?",
      },
      {
        id: "m2",
        senderName: "Mrs. Chioma Okafor",
        senderRole: "Form Tutor",
        timestamp: "10:50 AM",
        isStudent: false,
        body: "Good morning Samuel! Yes, Dr. Alabi extended the deadline to Friday at 11:59 PM to allow students adequate time to complete their error analysis and projectile velocity graphs in Science Lab 3.",
      },
      {
        id: "m3",
        senderName: "Mrs. Chioma Okafor",
        senderRole: "Form Tutor",
        timestamp: "10:51 AM",
        isStudent: false,
        body: "Here is the revised guideline document released this morning for your reference:",
        attachment: {
          filename: "Physics_Lab_Report_Guidelines_v2.pdf",
          meta: "1.2 MB • Official Department Circular",
        },
      },
    ],
  },
  {
    id: "t-alabi",
    initials: "FA",
    name: "Dr. Femi Alabi",
    badge: "Physics Teacher",
    department: "Dept. of Natural Sciences",
    timeLabel: "Yesterday",
    preview: "Please bring your graph sheets and vernier caliper notes to Lab 3 tomorrow.",
    messages: [
      {
        id: "a1",
        senderName: "Dr. Femi Alabi",
        senderRole: "Physics Teacher",
        timestamp: "Yesterday • 03:15 PM",
        isStudent: false,
        body: "Please bring your graph sheets and vernier caliper notes to Science Lab 3 for tomorrow's practical session.",
      },
    ],
  },
  {
    id: "t-lawal",
    initials: "TL",
    name: "Mr. T. Lawal",
    badge: "Chemistry Teacher",
    department: "SSS 2 Lab Head",
    timeLabel: "04 Oct",
    preview: "Titration apparatus checklist has been uploaded for next week's practical.",
    messages: [
      {
        id: "l1",
        senderName: "Mr. T. Lawal",
        senderRole: "Chemistry Teacher",
        timestamp: "04 Oct • 01:20 PM",
        isStudent: false,
        body: "Titration apparatus checklist has been uploaded for next week's practical assessment.",
      },
    ],
  },
  {
    id: "c-exam",
    initials: "EC",
    name: "Term 3 Mid-Term Examination Timetable & Study Guide",
    badge: "URGENT CIRCULAR",
    department: "Office of the Vice Principal (Academics)",
    timeLabel: "05 Oct 2026",
    preview: "Official mid-term test schedule and approved examination room allocations.",
    isUrgentCircular: true,
    messages: [
      {
        id: "c1",
        senderName: "Office of the Vice Principal",
        senderRole: "Academic Registry",
        timestamp: "05 Oct 2026",
        isStudent: false,
        body: "All SSS 2 students should review their subject room allocations and arrive 15 minutes before each Continuous Assessment paper.",
      },
    ],
  },
];

const FACULTY_DIRECTORY: FacultyDirectoryEntry[] = [
  { subject: "Further Mathematics", teacher: "Engr. B. Adeleke" },
  { subject: "Biology & Life Sc.", teacher: "Mrs. P. Danjuma" },
  { subject: "Technical Drawing", teacher: "Arch. K. Balogun" },
];

export default function StudentDashboard() {
  const toast = useToast();
  const [threads, setThreads] = useState<StudentFacultyThread[]>(INITIAL_THREADS);
  const [scopePill, setScopePill] = useState<"chats" | "broadcasts" | "timetable">("chats");

  const handleSendMessage = (threadId: string, text: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              preview: text,
              timeLabel: "Just now",
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  senderName: "Samuel Adebayo",
                  senderRole: "Student • SSS 2A",
                  timestamp: "Just now",
                  isStudent: true,
                  body: text,
                },
              ],
            }
          : t
      )
    );
    toast("Message sent to faculty channel");
  };

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
         trail={[
          { label: "Student Portal & Academics", to: "/student" },
          { label: "Student Dashboard & Faculty Updates" },
        ]}
      />

      {/* Page Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            Student Academic Hub &amp; Teacher Notices
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Communicate with form tutors and subject teachers, download class resources, and track
            official academic circulars under institutional safeguarding governance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => toast("NDPR & Student Safeguarding Policy verified")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3.5 py-2 text-xs font-medium text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <ShieldCheck className="h-4 w-4 text-[#615E83]" />
            Safeguarding Policy
          </button>
          <Link
            to="/student/timetable"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3.5 py-2 text-xs font-medium text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <Calendar className="h-4 w-4 text-[#615E83]" />
            Class Timetable
          </Link>
          <Link
            to="/student/subjects"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            <Plus className="h-4 w-4" />
            Subjects &amp; Self-Tests
          </Link>
        </div>
      </div>

      {/* Active Student Scope Strip & Mode Tabs */}
      <div className="space-y-3 rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.06)]">
        <div className="flex flex-wrap items-center gap-2.5">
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

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setScopePill("chats")}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              scopePill === "chats"
                ? "bg-[#F0E5FC] text-[#3F01AD]"
                : "bg-[#F8F9FC] text-[#615E83] hover:text-[#2D2D2D]"
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Direct Teacher Channels
            <span className="rounded bg-[#BD4FFC] px-1.5 py-0.5 text-[10px] text-white">
              3 Active
            </span>
          </button>

          <button
            type="button"
            onClick={() => setScopePill("broadcasts")}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              scopePill === "broadcasts"
                ? "bg-[#F0E5FC] text-[#3F01AD]"
                : "bg-[#F8F9FC] text-[#615E83] hover:text-[#2D2D2D]"
            }`}
          >
            <Megaphone className="h-3.5 w-3.5" />
            Official School Circulars
            <span className="rounded bg-[#FEE4E2] px-1.5 py-0.5 text-[10px] text-[#B42318]">
              1 New
            </span>
          </button>

          <Link
            to="/student/report-card"
            className="inline-flex items-center gap-2 rounded-lg bg-[#F8F9FC] px-3.5 py-2 text-xs font-semibold text-[#615E83] hover:text-[#2D2D2D]"
          >
            <Archive className="h-3.5 w-3.5" />
            Academic Term Records
          </Link>
        </div>
      </div>

      {/* 3-Column Summary Metric Row */}
      <StudentSummaryRow
        activeSubjectsCount={9}
        attendanceScore="95.4% Attendance"
        responseSla="< 30 Mins"
      />

      {/* 2-Column Split Workspace */}
      <StudentThreadWorkspace
        threads={threads}
        facultyDirectory={FACULTY_DIRECTORY}
        onDownloadAttachment={(filename) => toast(`Downloading ${filename}...`)}
        onSendMessage={handleSendMessage}
      />

      {/* Institutional Governance & Footer */}
      <StudentGovernanceFooter />
    </div>
  );
}