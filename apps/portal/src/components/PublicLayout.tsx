import { Link, NavLink, Outlet } from "react-router-dom";
import { Building2, LogIn } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Academics", to: "/academics" },
  { label: "Admissions", to: "/admissions" },
  { label: "Gallery", to: "/gallery" },
  { label: "News", to: "/news" },
  { label: "Staff", to: "/staff" },
  { label: "Contact", to: "/contact" },
];

export default function PublicLayout() {
  const { content } = useSiteContent();
  const { schoolInfo } = content;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F7] text-slate-800">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-lg bg-[#881337] text-white">
              <Building2 size={18} />
            </span>
            <div>
              <p className="text-sm font-bold leading-tight text-slate-900">
                {schoolInfo.shortName}
              </p>
              <p className="text-[10px] text-slate-500">{schoolInfo.location}</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 text-xs font-semibold md:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  isActive
                    ? "text-[#881337]"
                    : "text-slate-600 transition-colors hover:text-[#881337]"
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/portals"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#881337] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#70102d]"
          >
            <LogIn size={13} /> Login
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-[#3B2A2C] text-slate-300">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-bold text-white">
              <Building2 size={16} /> {schoolInfo.name}
            </div>
            <p className="mt-2 leading-relaxed text-slate-400">
              {schoolInfo.tagline} Accredited British-Nigerian day &amp; boarding
              school in {schoolInfo.location}.
            </p>
          </div>

          <div>
            <p className="font-bold text-white">Quick Links</p>
            <ul className="mt-2 space-y-1.5 text-slate-400">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/academics" className="hover:text-white">Academics</Link></li>
              <li><Link to="/admissions" className="hover:text-white">Admissions</Link></li>
              <li><Link to="/gallery" className="hover:text-white">Gallery</Link></li>
              <li><Link to="/staff" className="hover:text-white">Staff Directory</Link></li>
              <li><Link to="/portals" className="hover:text-white">School Portals</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-bold text-white">Contact Details</p>
            <p className="mt-2 text-slate-400">{schoolInfo.address}</p>
            <p className="mt-1 text-slate-400">{schoolInfo.admissionsPhone}</p>
            <p className="mt-1 text-slate-400">{schoolInfo.admissionsEmail}</p>
          </div>

          <div>
            <p className="font-bold text-white">Connect With Us</p>
            <p className="mt-2 text-slate-400">
              © 2026 {schoolInfo.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}