import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Copy, Eye, EyeOff, Plus, Search, Trash2, Users } from "lucide-react";
import Modal from "../../components/Modal.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { useAllocation, type AllocationTeacher } from "../../context/AllocationStore.tsx";

function initials(fullName: string): string {
  return fullName.trim().split(/\s+/).slice(0, 2).map((part) => part[0] ?? "").join("").toUpperCase();
}

export default function TeacherManagement() {
  const navigate = useNavigate();
  const toast = useToast();
  const { teachers, deleteTeacher, getAssignmentsForTeacher } = useAllocation();
  const [query, setQuery] = useState("");
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
  const [teacherToDelete, setTeacherToDelete] = useState<AllocationTeacher | null>(null);

  const filteredTeachers = useMemo(() => {
    const search = query.trim().toLowerCase();
    return teachers.filter((teacher) => (
      teacher.fullName.toLowerCase().includes(search)
      || teacher.email.toLowerCase().includes(search)
    ));
  }, [teachers, query]);
  const assignmentsToDelete = teacherToDelete
    ? getAssignmentsForTeacher(teacherToDelete.id)
    : [];

  const copyLogin = async (teacher: AllocationTeacher) => {
    try {
      await navigator.clipboard.writeText(`Username: ${teacher.username}\nTemporary password: ${teacher.password}`);
      toast("Login details copied.");
    } catch {
      toast("Could not copy login details. Check clipboard permissions and try again.");
    }
  };

  const confirmDelete = () => {
    if (!teacherToDelete) return;
    deleteTeacher(teacherToDelete.id);
    toast(`${teacherToDelete.fullName} was deleted.`);
    setTeacherToDelete(null);
  };

  return (
    <div className="space-y-6">
      <div className="-mx-4 -mt-4 border-b border-slate-100 bg-white px-6 py-3 sm:-mx-6">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Teacher &amp; Class Allocation</span>
          <ChevronRight size={14} />
          <b className="text-ink">Teacher Management</b>
        </div>
      </div>

      <section className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Teacher Management</h1>
          <p className="mt-1 text-sm text-slate-500">Register teachers, manage their generated logins, and review subject assignments.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate("/add-teacher")}>
          <Plus size={16} /> Register Teacher
        </button>
      </section>

      <section className="card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-brand" />
            <h2 className="font-semibold">Registered teachers</h2>
            <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-brand">{teachers.length}</span>
          </div>
          <label className="flex min-w-56 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500">
            <Search size={16} />
            <input
              aria-label="Search teachers by name or email"
              className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none"
              placeholder="Search name or email"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>

        {teachers.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
            No teachers registered yet. Click Register Teacher to add one.
          </p>
        ) : filteredTeachers.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
            No teachers match “{query}”.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  <th className="px-3 py-3 font-semibold">Teacher</th>
                  <th className="px-3 py-3 font-semibold">Contact</th>
                  <th className="px-3 py-3 font-semibold">Login</th>
                  <th className="px-3 py-3 font-semibold">Assigned subjects</th>
                  <th className="px-3 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTeachers.map((teacher) => {
                  const assignments = getAssignmentsForTeacher(teacher.id);
                  const isPasswordVisible = Boolean(visiblePasswords[teacher.id]);
                  return (
                    <tr key={teacher.id} className="align-top">
                      <td className="px-3 py-4">
                        <div className="flex items-center gap-3">
                          <span className="grid size-10 flex-none place-items-center rounded-full bg-indigo-100 text-xs font-bold text-brand">
                            {initials(teacher.fullName)}
                          </span>
                          <span className="font-semibold">{teacher.fullName}</span>
                        </div>
                      </td>
                      <td className="px-3 py-4">
                        <p>{teacher.email}</p>
                        <p className="mt-1 text-xs text-slate-500">{teacher.phone || "No phone number"}</p>
                      </td>
                      <td className="px-3 py-4">
                        <p className="font-medium">{teacher.username}</p>
                        <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                          <span className="font-mono">{isPasswordVisible ? teacher.password : "••••••"}</span>
                          <button
                            type="button"
                            className="icon-btn size-7"
                            aria-label={isPasswordVisible ? "Hide temporary password" : "Show temporary password"}
                            onClick={() => setVisiblePasswords((current) => ({ ...current, [teacher.id]: !current[teacher.id] }))}
                          >
                            {isPasswordVisible ? <EyeOff size={14} /> : <Eye size={14} />}
                          </button>
                          <button type="button" className="icon-btn size-7" aria-label="Copy login details" onClick={() => void copyLogin(teacher)}>
                            <Copy size={14} />
                          </button>
                        </div>
                      </td>
                      <td className="px-3 py-4">
                        {assignments.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {assignments.map((assignment, index) => (
                              <span key={`${assignment.className}-${assignment.classArm}-${assignment.subjectName}-${index}`} className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-brand">
                                {assignment.subjectName} · {assignment.className} {assignment.classArm}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-slate-400">Not assigned yet</span>
                        )}
                      </td>
                      <td className="px-3 py-4">
                        <button className="btn btn-ghost text-red-600 hover:bg-red-50" onClick={() => setTeacherToDelete(teacher)}>
                          <Trash2 size={15} /> Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {teacherToDelete && (
        <Modal title={`Delete ${teacherToDelete.fullName}?`} onClose={() => setTeacherToDelete(null)}>
          <div className="space-y-4">
            <p className="text-sm text-slate-600">This teacher account and its temporary login will be removed.</p>
            {assignmentsToDelete.length > 0 && (
              <p className="rounded-xl border border-orange-200 bg-orange-50 p-3 text-sm text-orange-800">
                They are assigned to {assignmentsToDelete.length} subject{assignmentsToDelete.length === 1 ? "" : "s"}. Those subjects will become unassigned.
              </p>
            )}
            <div className="flex justify-end gap-2">
              <button className="btn btn-ghost" onClick={() => setTeacherToDelete(null)}>Cancel</button>
              <button className="btn bg-red-600 text-white hover:bg-red-700" onClick={confirmDelete}>Delete teacher</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}