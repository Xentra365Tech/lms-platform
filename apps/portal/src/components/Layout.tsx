import { useCallback, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar.tsx";
import Topbar from "./Topbar.tsx";

const SIDEBAR_STORAGE_KEY = "mightyed-sidebar-open";

export default function Layout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    try {
      const saved = window.localStorage.getItem(SIDEBAR_STORAGE_KEY);
      if (saved === "true") return true;
      if (saved === "false") return false;
    } catch {
      // ignore storage errors
    }
    return window.innerWidth >= 1024;
  });
  const [isMobile, setIsMobile] = useState(() => (
    typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches
  ));

  useEffect(() => {
    try {
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(sidebarOpen));
    } catch {
      // ignore storage errors
    }
  }, [sidebarOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const updateIsMobile = () => setIsMobile(mediaQuery.matches);
    updateIsMobile();
    mediaQuery.addEventListener("change", updateIsMobile);
    return () => mediaQuery.removeEventListener("change", updateIsMobile);
  }, []);

  const handleToggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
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
        variant={variant}
      />

      <div
        className={`min-w-0 transition-[margin] duration-200 ease-in-out ${
          sidebarOpen ? "lg:ml-[272px]" : "lg:ml-0"
        }`}
      >
        <Topbar
          sidebarOpen={sidebarOpen}
          onOpen={handleToggleSidebar}
        />
        <main className="min-w-0 overflow-x-hidden p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}