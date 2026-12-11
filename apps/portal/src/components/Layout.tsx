import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar.tsx";
import Topbar from "./Topbar.tsx";

export default function Layout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(
    () => typeof window === "undefined" || window.innerWidth >= 1024
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const updateSidebar = (event: MediaQueryListEvent) => setSidebarOpen(event.matches);
    mediaQuery.addEventListener("change", updateSidebar);
    return () => mediaQuery.removeEventListener("change", updateSidebar);
  }, []);

  const variant = location.pathname.startsWith("/super-admin")
    ? "super-admin"
    : location.pathname.startsWith("/student")
      ? "student"
      : "admin";

  return (
    <div className="min-h-screen">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        variant={variant}
      />
      {sidebarOpen && (
        <button
          className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div
        className={`min-w-0 transition-[margin] duration-200 ${
          sidebarOpen ? "lg:ml-[272px]" : ""
        }`}
      >
        <Topbar
          sidebarOpen={sidebarOpen}
          onOpen={() => setSidebarOpen((open) => !open)}
        />
        <main className="min-w-0 overflow-x-hidden p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}