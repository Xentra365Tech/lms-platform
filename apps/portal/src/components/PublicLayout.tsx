import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Building2, LogIn, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Academics", to: "/academics" },
  { label: "Admissions", to: "/admissions" },
  { label: "Staff", to: "/staff" },
  { label: "Gallery", to: "/gallery" },
  { label: "News", to: "/news" },
  { label: "Contact", to: "/contact" },
];

export default function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F7] font-sans text-slate-800">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-lg bg-[#881337] text-white">
              <Building2 size={18} />
            </span>
            <div>
              <p className="text-sm font-bold leading-tight text-slate-900">
                Meadowbrook Hall
              </p>
              <p className="text-[10px] text-slate-500">Ikeja GRA, Lagos</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 text-xs font-semibold lg:flex">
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

          <div className="flex items-center gap-2">
            <Link
              to="/portals"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#881337] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#70102d] sm:px-3.5"
            >
              <LogIn size={13} /> Login
            </Link>
            <button
              type="button"
              className="grid size-9 place-items-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          {menuOpen && (
            <nav className="absolute inset-x-0 top-full z-50 border-t border-slate-200 bg-white px-4 py-3 shadow-lg lg:hidden">
              <div className="mx-auto flex max-w-6xl flex-col">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-2.5 text-sm font-semibold ${
                        isActive
                          ? "bg-rose-50 text-[#881337]"
                          : "text-slate-600 hover:bg-slate-50 hover:text-[#881337]"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-[#3B2A2C] text-slate-300">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-bold text-white">
              <Building2 size={16} /> Meadowbrook Hall School
            </div>
            <p className="mt-2 leading-relaxed text-slate-400">
              Rooted in Truth, Built for Tomorrow. Accredited British-Nigerian
              day & boarding school in Ikeja GRA, Lagos.
            </p>
          </div>

          <div>
            <p className="font-bold text-white">Quick Links</p>
            <ul className="mt-2 space-y-1.5 text-slate-400">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/academics" className="hover:text-white">Academics</Link></li>
              <li><Link to="/admissions" className="hover:text-white">Admissions</Link></li>
              <li><Link to="/staff" className="hover:text-white">Staff Directory</Link></li>
              <li><Link to="/gallery" className="hover:text-white">Gallery</Link></li>
              <li><Link to="/portals" className="hover:text-white">School Portals</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-bold text-white">Contact Details</p>
            <p className="mt-2 text-slate-400">
              14 Oduduwa Crescent, Ikeja GRA, Lagos
            </p>
            <p className="mt-1 text-slate-400">+234 803 456 8920</p>
            <p className="mt-1 text-slate-400">admissions@meadowbrookhall.edu.ng</p>
          </div>

          <div>
            <p className="font-bold text-white">Connect With Us</p>
            <p className="mt-2 text-slate-400">
              © 2026 Meadowbrook Hall School. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
