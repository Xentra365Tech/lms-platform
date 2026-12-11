import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Layers, MoreVertical, Plus, Search, Trash2, UserRound } from "lucide-react";
import Modal from "../../components/Modal.tsx";
import { useToast } from "../../context/AppContext.tsx";
import {
  useAllocation,
  type AllocationClass,
  type AllocationSubject,
} from "../../context/AllocationStore.tsx";

const CLASS_LEVELS = ["JSS 1", "JSS 2", "JSS 3", "SSS 1", "SSS 2", "SSS 3"];

export default function ClassAllocation() {
  const navigate = useNavigate();
  const toast = useToast();
  const {
    classes,
    subjects,
    teachers,
    addClass,
    deleteClass,
    addSubject,
    deleteSubject,
    assignTeacher,
    unassignTeacher,
  } = useAllocation();
  const [className, setClassName] = useState(CLASS_LEVELS[0]);
  const [arm, setArm] = useState("");
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [subjectName, setSubjectName] = useState("");
  const [openMenuSubjectId, setOpenMenuSubjectId] = useState<string | null>(null);
  const [classToDelete, setClassToDelete] = useState<AllocationClass | null>(null);
  const [subjectToDelete, setSubjectToDelete] = useState<AllocationSubject | null>(null);
  const [assigningSubjectId, setAssigningSubjectId] = useState<string | null>(null);
  const [teacherSearch, setTeacherSearch] = useState("");

  const selectedClass = classes.find((classItem) => classItem.id === selectedClassId) ?? classes[0] ?? null;
  const selectedSubjects = selectedClass
    ? subjects.filter((subject) => subject.classId === selectedClass.id)
    : [];
  const assigningSubject = subjects.find((subject) => subject.id === assigningSubjectId) ?? null;
  const filteredTeachers = useMemo(() => {
    const search = teacherSearch.trim().toLowerCase();
    return teachers.filter((teacher) => (
      teacher.fullName.toLowerCase().includes(search)
      || teacher.email.toLowerCase().includes(search)
    ));
  }, [teachers, teacherSearch]);

  const handleCreateClass = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = addClass(className, arm);
    if ("error" in result) {
      toast(result.error);
      return;
    }
    setSelectedClassId(result.id);
    setArm("");
    toast(`${result.name} ${result.arm} created.`);
  };

  const handleCreateSubject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedClass) return;
    const result = addSubject(selectedClass.id, subjectName);
    if ("error" in result) {
      toast(result.error);
      return;
    }
    setSubjectName("");
    toast(`${result.name} added to ${selectedClass.name} ${selectedClass.arm}.`);
  };

  const confirmDeleteClass = () => {
    if (!classToDelete) return;
    deleteClass(classToDelete.id);
    toast(`${classToDelete.name} ${classToDelete.arm} and its subjects were deleted.`);
    setClassToDelete(null);
  };

  const confirmDeleteSubject = () => {
    if (!subjectToDelete) return;
    deleteSubject(subjectToDelete.id);
    toast(`${subjectToDelete.name} was deleted.`);
    setSubjectToDelete(null);
  };

  const handleAssignTeacher = (teacherId: string) => {
    if (!assigningSubject) return;
    const result = assignTeacher(assigningSubject.id, teacherId);
    if ("error" in result) {
      toast(result.error);
      return;
    }
    const teacher = teachers.find((item) => item.id === teacherId);
    toast(`${teacher?.fullName ?? "Teacher"} assigned to ${assigningSubject.name}.`);
    setAssigningSubjectId(null);
    setTeacherSearch("");
  };

  const openAssignModal = (subjectId: string) => {
    setOpenMenuSubjectId(null);
    setTeacherSearch("");
    setAssigningSubjectId(subjectId);
  };

  return (
    <div className="space-y-6">
      <div className="-mx-4 -mt-4 border-b border-slate-100 bg-white px-6 py-3 sm:-mx-6">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Teacher &amp; Class Allocation</span>
          <ChevronRight size={14} />
          <b className="text-ink">Class &amp; Subject Allocation</b>
        </div>
      </div>

      <header>
        <h1 className="text-2xl font-bold">Class &amp; Subject Allocation</h1>
        <p className="mt-1 text-sm text-slate-500">Create classes, add subjects, and assign registered teachers.</p>
      </header>

      <section className="card">
        <h2 className="mb-4 font-semibold">Create class</h2>
        <form className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end" onSubmit={handleCreateClass}>
          <label className="grid gap-1.5 text-sm font-medium">
            Class
            <select className="input h-11" value={className} onChange={(event) => setClassName(event.target.value)}>
              {CLASS_LEVELS.map((level) => <option key={level}>{level}</option>)}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Arm
            <input className="input h-11" placeholder="e.g. Gold, A" value={arm} onChange={(event) => setArm(event.target.value)} />
          </label>
          <button className="btn btn-primary h-11" type="submit"><Plus size={16} /> Create class</button>
        </form>
      </section>

      <section>
        <div className="mb-3 flex items-center gap-2">
          <Layers size={18} className="text-brand" />
          <h2 className="font-semibold">Classes</h2>
          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-brand">{classes.length}</span>
        </div>
        {classes.length === 0 ? (
          <p className="card border border-dashed text-center text-sm text-slate-500">No classes yet. Create your first class above.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {classes.map((classItem) => {
              const isSelected = selectedClass?.id === classItem.id;
              const subjectCount = subjects.filter((subject) => subject.classId === classItem.id).length;
              return (
                <div key={classItem.id} className={`relative rounded-2xl border bg-white p-3 shadow-sm transition-colors ${isSelected ? "border-brand ring-1 ring-brand" : "border-slate-200 hover:border-indigo-300"}`}>
                  <button
                    type="button"
                    className="w-full pr-8 text-left"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedClassId(classItem.id)}
                  >
                    <span className="block font-semibold">{classItem.name} {classItem.arm}</span>
                    <span className="mt-1 block text-xs text-slate-500">{subjectCount} subject{subjectCount === 1 ? "" : "s"}</span>
                  </button>
                  <button
                    type="button"
                    className="icon-btn absolute right-2 top-2 text-slate-500 hover:text-red-600"
                    aria-label={`Delete ${classItem.name} ${classItem.arm}`}
                    onClick={() => setClassToDelete(classItem)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {selectedClass && (
        <section className="card">
          <div className="mb-4">
            <h2 className="font-semibold">Subjects for {selectedClass.name} {selectedClass.arm}</h2>
            <p className="mt-1 text-sm text-slate-500">Add subjects and assign a teacher to each one.</p>
          </div>
          <form className="mb-4 flex flex-col gap-2 sm:flex-row" onSubmit={handleCreateSubject}>
            <input
              className="input h-11 flex-1"
              placeholder="Subject name"
              aria-label="Subject name"
              value={subjectName}
              onChange={(event) => setSubjectName(event.target.value)}
            />
            <button type="submit" className="btn btn-primary h-11"><Plus size={16} /> Create subject</button>
          </form>

          {selectedSubjects.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center text-sm text-slate-500">
              No subjects in this class yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {selectedSubjects.map((subject) => {
                const teacher = teachers.find((item) => item.id === subject.teacherId);
                const menuOpen = openMenuSubjectId === subject.id;
                return (
                  <div key={subject.id} className="flex items-center gap-3 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{subject.name}</p>
                      <p className={`mt-0.5 text-sm ${teacher ? "text-slate-500" : "text-orange-600"}`}>
                        {teacher?.fullName ?? "No teacher assigned"}
                      </p>
                    </div>
                    {teacher && <span className="hidden rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700 sm:inline-flex">Assigned</span>}
                    {menuOpen && (
                      <button
                        type="button"
                        aria-label="Close subject actions"
                        className="fixed inset-0 z-20 cursor-default"
                        onClick={() => setOpenMenuSubjectId(null)}
                      />
                    )}
                    <div className={`relative ${menuOpen ? "z-30" : ""}`}>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Actions for ${subject.name}`}
                        aria-haspopup="menu"
                        aria-expanded={menuOpen}
                        onClick={() => setOpenMenuSubjectId(menuOpen ? null : subject.id)}
                      >
                        <MoreVertical size={18} />
                      </button>
                      {menuOpen && (
                        <div role="menu" className="pop absolute right-0 top-full z-40 min-w-48">
                          <button role="menuitem" className="pop-item" onClick={() => openAssignModal(subject.id)}>
                            {teacher ? "Reassign teacher" : "Assign teacher"}
                          </button>
                          {teacher && (
                            <button
                              role="menuitem"
                              className="pop-item"
                              onClick={() => {
                                unassignTeacher(subject.id);
                                setOpenMenuSubjectId(null);
                                toast(`Teacher unassigned from ${subject.name}.`);
                              }}
                            >
                              Unassign teacher
                            </button>
                          )}
                          <button
                            role="menuitem"
                            className="pop-item text-red-600 hover:bg-red-50"
                            onClick={() => {
                              setOpenMenuSubjectId(null);
                              setSubjectToDelete(subject);
                            }}
                          >
                            Delete subject
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {classToDelete && (
        <Modal title={`Delete ${classToDelete.name} ${classToDelete.arm}?`} onClose={() => setClassToDelete(null)}>
          <div className="space-y-4">
            <p className="text-sm text-slate-600">This also removes all subjects created for this class.</p>
            <div className="flex justify-end gap-2">
              <button className="btn btn-ghost" onClick={() => setClassToDelete(null)}>Cancel</button>
              <button className="btn bg-red-600 text-white hover:bg-red-700" onClick={confirmDeleteClass}>Delete class</button>
            </div>
          </div>
        </Modal>
      )}

      {subjectToDelete && (
        <Modal title={`Delete ${subjectToDelete.name}?`} onClose={() => setSubjectToDelete(null)}>
          <div className="space-y-4">
            <p className="text-sm text-slate-600">This subject and its teacher assignment will be removed.</p>
            <div className="flex justify-end gap-2">
              <button className="btn btn-ghost" onClick={() => setSubjectToDelete(null)}>Cancel</button>
              <button className="btn bg-red-600 text-white hover:bg-red-700" onClick={confirmDeleteSubject}>Delete subject</button>
            </div>
          </div>
        </Modal>
      )}

      {assigningSubject && (
        <Modal
          title={`Assign teacher to ${assigningSubject.name} - ${selectedClass?.name ?? ""} ${selectedClass?.arm ?? ""}`}
          onClose={() => {
            setAssigningSubjectId(null);
            setTeacherSearch("");
          }}
        >
          <div className="space-y-4">
            <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-500">
              <Search size={16} />
              <input
                autoFocus
                aria-label="Search teachers"
                className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none"
                placeholder="Search teachers by name or email"
                value={teacherSearch}
                onChange={(event) => setTeacherSearch(event.target.value)}
              />
            </label>
            {filteredTeachers.length > 0 ? (
              <div className="max-h-72 divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200">
                {filteredTeachers.map((teacher) => {
                  const teachingCount = subjects.filter((subject) => subject.teacherId === teacher.id).length;
                  const isAssigned = assigningSubject.teacherId === teacher.id;
                  return (
                    <button
                      type="button"
                      key={teacher.id}
                      className={`flex w-full items-center gap-3 px-3 py-3 text-left hover:bg-slate-50 ${isAssigned ? "bg-indigo-50" : ""}`}
                      onClick={() => handleAssignTeacher(teacher.id)}
                    >
                      <span className="grid size-9 flex-none place-items-center rounded-full bg-indigo-100 text-brand">
                        <UserRound size={17} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{teacher.fullName}</span>
                        <span className="block truncate text-xs text-slate-500">{teacher.email}</span>
                        <span className="block text-xs text-slate-400">Teaching {teachingCount} subject{teachingCount === 1 ? "" : "s"}</span>
                      </span>
                      {isAssigned && <span className="text-xs font-semibold text-brand">Currently assigned</span>}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 p-5 text-center text-sm text-slate-500">
                {teachers.length === 0 ? "No teachers are registered yet." : "No teachers match your search."}
              </p>
            )}
            <div className="border-t border-slate-100 pt-3">
              <button
                type="button"
                className="text-sm font-semibold text-brand hover:underline"
                onClick={() => navigate("/add-teacher?returnTo=%2Fclass-allocation")}
              >
                Teacher not listed? Register new teacher
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}