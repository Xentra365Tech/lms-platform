import { Outlet } from "react-router-dom";
import Topbar from "./Topbar.tsx";

export default function LayoutNoSidebar() {
  return (
    <div className="min-h-screen bg-transparent">
      <Topbar />
      <main className="min-w-0 overflow-x-hidden"><Outlet /></main>
    </div>
  );
}