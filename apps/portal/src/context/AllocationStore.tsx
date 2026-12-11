import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

const STORAGE_KEY = "mightyed-allocation";

export interface AllocationTeacher {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  createdAt: string;
}

export interface AllocationClass {
  id: string;
  name: string;
  arm: string;
}

export interface AllocationSubject {
  id: string;
  classId: string;
  name: string;
  teacherId: string | null;
}

interface AllocationState {
  teachers: AllocationTeacher[];
  classes: AllocationClass[];
  subjects: AllocationSubject[];
}

interface TeacherInput {
  fullName: string;
  email: string;
  phone: string;
}

interface TeacherAssignment {
  subjectName: string;
  className: string;
  classArm: string;
}

type AddTeacherResult = { teacher: AllocationTeacher } | { error: string };
type EntityResult<T> = T | { error: string };
type ActionResult = { success: true } | { error: string };

interface AllocationContextValue extends AllocationState {
  addTeacher: (input: TeacherInput) => AddTeacherResult;
  deleteTeacher: (id: string) => void;
  addClass: (name: string, arm: string) => EntityResult<AllocationClass>;
  deleteClass: (id: string) => void;
  addSubject: (classId: string, name: string) => EntityResult<AllocationSubject>;
  deleteSubject: (id: string) => void;
  assignTeacher: (subjectId: string, teacherId: string) => ActionResult;
  unassignTeacher: (subjectId: string) => void;
  getAssignmentsForTeacher: (teacherId: string) => TeacherAssignment[];
}

const AllocationContext = createContext<AllocationContextValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTeacher(value: unknown): value is AllocationTeacher {
  return isRecord(value)
    && typeof value.id === "string"
    && typeof value.fullName === "string"
    && typeof value.email === "string"
    && typeof value.phone === "string"
    && typeof value.username === "string"
    && typeof value.password === "string"
    && typeof value.createdAt === "string";
}

function isClass(value: unknown): value is AllocationClass {
  return isRecord(value)
    && typeof value.id === "string"
    && typeof value.name === "string"
    && typeof value.arm === "string";
}

function isSubject(value: unknown): value is AllocationSubject {
  return isRecord(value)
    && typeof value.id === "string"
    && typeof value.classId === "string"
    && typeof value.name === "string"
    && (typeof value.teacherId === "string" || value.teacherId === null);
}

function isAllocationState(value: unknown): value is AllocationState {
  return isRecord(value)
    && Array.isArray(value.teachers)
    && value.teachers.every(isTeacher)
    && Array.isArray(value.classes)
    && value.classes.every(isClass)
    && Array.isArray(value.subjects)
    && value.subjects.every(isSubject);
}

function emptyState(): AllocationState {
  return { teachers: [], classes: [], subjects: [] };
}

function loadState(): AllocationState {
  try {
    if (typeof localStorage === "undefined") return emptyState();
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return emptyState();

    const parsed: unknown = JSON.parse(stored);
    if (isAllocationState(parsed)) return parsed;
    console.error(`Ignoring invalid ${STORAGE_KEY} data in localStorage.`);
  } catch (error) {
    console.error(`Failed to load ${STORAGE_KEY} data from localStorage.`, error);
  }
  return emptyState();
}

function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function createTemporaryPassword(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const randomValues = new Uint32Array(6);

  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(randomValues);
  } else {
    for (let index = 0; index < randomValues.length; index += 1) {
      randomValues[index] = Math.floor(Math.random() * alphabet.length);
    }
  }

  return Array.from(randomValues, (value) => alphabet[value % alphabet.length]).join("");
}

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

export function AllocationStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AllocationState>(loadState);
  const stateRef = useRef(state);

  const updateState = useCallback((update: (current: AllocationState) => AllocationState) => {
    const next = update(stateRef.current);
    stateRef.current = next;
    setState(next);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error(`Failed to save ${STORAGE_KEY} data to localStorage.`, error);
    }
  }, [state]);

  const addTeacher = useCallback((input: TeacherInput): AddTeacherResult => {
    const fullName = input.fullName.trim();
    const email = input.email.trim();
    const normalizedEmail = normalize(email);

    if (!fullName || !normalizedEmail) return { error: "Full name and email are required." };
    if (stateRef.current.teachers.some((teacher) => normalize(teacher.email) === normalizedEmail)) {
      return { error: "A teacher with this email is already registered." };
    }

    const teacher: AllocationTeacher = {
      id: createId(),
      fullName,
      email,
      phone: input.phone.trim(),
      username: normalizedEmail,
      password: createTemporaryPassword(),
      createdAt: new Date().toISOString(),
    };

    updateState((current) => ({ ...current, teachers: [...current.teachers, teacher] }));
    return { teacher };
  }, [updateState]);

  const deleteTeacher = useCallback((id: string) => {
    updateState((current) => ({
      ...current,
      teachers: current.teachers.filter((teacher) => teacher.id !== id),
      subjects: current.subjects.map((subject) => (
        subject.teacherId === id ? { ...subject, teacherId: null } : subject
      )),
    }));
  }, [updateState]);

  const addClass = useCallback((name: string, arm: string): EntityResult<AllocationClass> => {
    const cleanName = name.trim();
    const cleanArm = arm.trim();
    if (!cleanName || !cleanArm) return { error: "Choose a class and enter an arm." };

    if (stateRef.current.classes.some((classItem) => (
      normalize(classItem.name) === normalize(cleanName)
      && normalize(classItem.arm) === normalize(cleanArm)
    ))) {
      return { error: "That class and arm already exist." };
    }

    const classItem = { id: createId(), name: cleanName, arm: cleanArm };
    updateState((current) => ({ ...current, classes: [...current.classes, classItem] }));
    return classItem;
  }, [updateState]);

  const deleteClass = useCallback((id: string) => {
    updateState((current) => ({
      ...current,
      classes: current.classes.filter((classItem) => classItem.id !== id),
      subjects: current.subjects.filter((subject) => subject.classId !== id),
    }));
  }, [updateState]);

  const addSubject = useCallback((classId: string, name: string): EntityResult<AllocationSubject> => {
    const cleanName = name.trim();
    if (!cleanName) return { error: "Enter a subject name." };
    if (!stateRef.current.classes.some((classItem) => classItem.id === classId)) {
      return { error: "Select a valid class before adding a subject." };
    }
    if (stateRef.current.subjects.some((subject) => (
      subject.classId === classId && normalize(subject.name) === normalize(cleanName)
    ))) {
      return { error: "That subject already exists in this class." };
    }

    const subject: AllocationSubject = {
      id: createId(),
      classId,
      name: cleanName,
      teacherId: null,
    };
    updateState((current) => ({ ...current, subjects: [...current.subjects, subject] }));
    return subject;
  }, [updateState]);

  const deleteSubject = useCallback((id: string) => {
    updateState((current) => ({
      ...current,
      subjects: current.subjects.filter((subject) => subject.id !== id),
    }));
  }, [updateState]);

  const assignTeacher = useCallback((subjectId: string, teacherId: string): ActionResult => {
    const current = stateRef.current;
    if (!current.subjects.some((subject) => subject.id === subjectId)) {
      return { error: "Subject not found." };
    }
    if (!current.teachers.some((teacher) => teacher.id === teacherId)) {
      return { error: "Teacher not found." };
    }
    updateState((previous) => ({
      ...previous,
      subjects: previous.subjects.map((subject) => (
        subject.id === subjectId ? { ...subject, teacherId } : subject
      )),
    }));
    return { success: true };
  }, [updateState]);

  const unassignTeacher = useCallback((subjectId: string) => {
    updateState((current) => ({
      ...current,
      subjects: current.subjects.map((subject) => (
        subject.id === subjectId ? { ...subject, teacherId: null } : subject
      )),
    }));
  }, [updateState]);

  const getAssignmentsForTeacher = useCallback((teacherId: string): TeacherAssignment[] => {
    const current = stateRef.current;
    return current.subjects.flatMap((subject) => {
      if (subject.teacherId !== teacherId) return [];
      const classItem = current.classes.find((item) => item.id === subject.classId);
      return classItem
        ? [{ subjectName: subject.name, className: classItem.name, classArm: classItem.arm }]
        : [];
    });
  }, []);

  const value = useMemo<AllocationContextValue>(() => ({
    ...state,
    addTeacher,
    deleteTeacher,
    addClass,
    deleteClass,
    addSubject,
    deleteSubject,
    assignTeacher,
    unassignTeacher,
    getAssignmentsForTeacher,
  }), [
    state,
    addTeacher,
    deleteTeacher,
    addClass,
    deleteClass,
    addSubject,
    deleteSubject,
    assignTeacher,
    unassignTeacher,
    getAssignmentsForTeacher,
  ]);

  return <AllocationContext.Provider value={value}>{children}</AllocationContext.Provider>;
}

export function useAllocation(): AllocationContextValue {
  const context = useContext(AllocationContext);
  if (!context) throw new Error("useAllocation must be used within AllocationStoreProvider");
  return context;
}