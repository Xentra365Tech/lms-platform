import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { initial, type Student } from "../data/students.ts";

type Toast = { id: number; msg: string };
type AppContextValue = {
  students: Student[];
  toast: (msg: string) => void;
  addStudents: (list: Student[]) => void;
  updateStudent: (id: string, patch: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
};

const Ctx = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const context = useContext(Ctx);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}

export const useToast = () => useApp().toast;

export function AppProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState(initial);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toast = useCallback((msg) => {
    const id = Math.random();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  }, []);
  const value = {
    students, toast,
    addStudents: (list: Student[]) => setStudents((s) => [...list, ...s]),
    updateStudent: (id, patch) => setStudents((s) => s.map((x) => (x.id === id ? { ...x, ...patch } : x))),
    deleteStudent: (id) => setStudents((s) => s.filter((x) => x.id !== id)),
  };
  return (
    <Ctx.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-[60] grid gap-2 print:hidden" role="status">{toasts.map((t) => <div key={t.id} className="rounded-lg bg-slate-900 px-4 py-3 text-sm text-white shadow-lg">{t.msg}</div>)}</div>
    </Ctx.Provider>
  );
}
