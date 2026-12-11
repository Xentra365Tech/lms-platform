import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar.tsx";
import Topbar from "./Topbar.tsx";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { pathname } = useLocation();

  const variant = pathname.startsWith("/super-admin")
    ? "super-admin"
    : pathname.startsWith("/student")
      ? "student"
      : "admin";

  return (
    <div className="min-h-screen bg-[#f5f7f9] text-[#2d2d2d]">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        variant={variant}
      />
      <div className={`transition-[padding] duration-200 ${sidebarOpen ? "lg:pl-[280px]" : ""}`}>
        <Topbar onMenuClick={() => setSidebarOpen((v) => !v)} />
        <main className="mx-auto max-w-[1440px] p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}