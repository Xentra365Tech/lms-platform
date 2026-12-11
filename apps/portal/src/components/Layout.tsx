import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar.tsx";
import Topbar from "./Topbar.tsx";

export default function Layout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    try {
      return typeof window === "undefined" ? true : window.localStorage.getItem("mightyed-sidebar-open") !== "false";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("mightyed-sidebar-open", String(sidebarOpen));
    } catch {
      // Storage may be unavailable in restricted browser contexts.
    }
  }, [sidebarOpen]);

  const isStudent = location.pathname === "/student" || location.pathname.startsWith("/student/");
  const isTeacher = location.pathname === "/teacher" || location.pathname.startsWith("/teacher/");
  const variant = isStudent
    ? "student"
    : isTeacher
      ? "teacher"
      : "admin";

  return (
    <div className="min-h-screen">
      <Sidebar key={variant} open={sidebarOpen} onClose={() => setSidebarOpen(false)} variant={variant} />
      <div className={`min-w-0 transition-[margin] duration-200 ${sidebarOpen ? "lg:ml-68" : ""}`}>
        <Topbar sidebarOpen={sidebarOpen} onOpen={() => setSidebarOpen(true)} />
        <main className={`${isTeacher ? "teacher-portal" : ""} min-w-0 overflow-x-hidden p-4 sm:p-6`}><Outlet /></main>
      </div>
    </div>
  );
}