import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar.tsx";
import Topbar from "./Topbar.tsx";

const SIDEBAR_STORAGE_KEY = "mightyed-sidebar-open";

export default function Layout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    if (typeof window === "undefined") return true;
    if (window.innerWidth < 1024) return false;
    const saved = window.localStorage.getItem(SIDEBAR_STORAGE_KEY);
    return saved === null ? true : saved === "true";
  });
  const [isMobile, setIsMobile] = useState(() => (
    typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches
  ));

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(sidebarOpen));
    }
  }, [sidebarOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const updateIsMobile = () => setIsMobile(mediaQuery.matches);
    updateIsMobile();
    mediaQuery.addEventListener("change", updateIsMobile);
    return () => mediaQuery.removeEventListener("change", updateIsMobile);
  }, []);

  const variant = location.pathname.startsWith("/super-admin")
    ? "super-admin"
    : location.pathname.startsWith("/parent")
      ? "parent"
      : location.pathname.startsWith("/student")
        ? "student"
        : location.pathname.startsWith("/teacher")
          ? "teacher"
          : "admin";
  const sidebarCollapsed = !sidebarOpen && !isMobile;

  return (
    <div className="min-h-screen bg-[#F8F9FC]">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onExpand={() => setSidebarOpen(true)}
        collapsed={sidebarCollapsed}
        isMobile={isMobile}
        variant={variant}
      />

      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div
        className={`min-w-0 transition-[margin] duration-300 ease-in-out motion-reduce:transition-none ${
          sidebarOpen ? "lg:ml-68" : sidebarCollapsed ? "lg:ml-15" : "lg:ml-0"
        }`}
      >
        <Topbar
          sidebarOpen={sidebarOpen}
          onOpen={() => setSidebarOpen((prev) => !prev)}
        />
        <main className="min-w-0 overflow-x-hidden p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}