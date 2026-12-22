import { useCallback, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar.tsx";
import Topbar from "./Topbar.tsx";
import { useAuth } from "../context/AuthContext.tsx";

const SIDEBAR_STORAGE_KEY = "mightyed-sidebar-open";

export default function Layout() {
  const location = useLocation();
  const { branding, error } = useAuth();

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

  useEffect(() => {
    try {
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(sidebarOpen));
    } catch {
      // ignore storage errors
    }
  }, [sidebarOpen]);

  // Apply tenant branding CSS variables when available
  useEffect(() => {
    if (!branding) return;
    const root = document.documentElement;
    if (branding.primaryColor) root.style.setProperty("--brand-primary", branding.primaryColor);
    if (branding.secondaryColor) root.style.setProperty("--brand-secondary", branding.secondaryColor);
  }, [branding]);

  const handleToggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  const handleCloseSidebar = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  const variant = location.pathname.startsWith("/super-admin")
    ? "super-admin"
    : location.pathname.startsWith("/student")
      ? "student"
      : location.pathname.startsWith("/teacher")
        ? "teacher"
        : location.pathname === "/parent" ||
          location.pathname.startsWith("/parent/")
        ? "parent"
        : "admin";

  return (
    <div className="min-h-screen bg-[#F4F6FB] bg-[radial-gradient(ellipse_at_top_left,rgba(99,102,241,0.12),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(56,189,248,0.10),transparent_50%)]">
      <Sidebar
        open={sidebarOpen}
        onToggle={handleToggleSidebar}
        onClose={handleCloseSidebar}
        variant={variant}
      />

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={handleCloseSidebar}
          className="fixed inset-0 z-30 bg-slate-950/30 backdrop-blur-[1px] transition-opacity"
        />
      )}

      {/* Main wrapper stays anchored to the w-20 icon rail; expanded drawer slides over it */}
      <div className="min-w-0 pl-20">
        <Topbar
          sidebarOpen={sidebarOpen}
          onOpen={handleToggleSidebar}
        />
        {error && (
          <div className="mx-4 mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 sm:mx-6">
            Auth/API error: {error}
          </div>
        )}
        <main className="min-w-0 overflow-x-hidden p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}