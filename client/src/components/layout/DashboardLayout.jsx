
import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";

const DashboardLayout = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const mobileNavButtonRef = useRef(null);

  useEffect(() => {
    if (!mobileNavOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileNavOpen(false);
        mobileNavButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileNavOpen]);

  const links = [
    { name: "Dashboard", path: "/recruiter/dashboard", icon: "▦" },
    { name: "Post a Job", path: "/recruiter/post-job", icon: "+" },
    { name: "Manage Jobs", path: "/recruiter/jobs", icon: "▤" },
    { name: "Applicants", path: "/recruiter/applicants", icon: "♙" },
    { name: "Company Profile", path: "/recruiter/company", icon: "⌂" },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="hidden w-64 shrink-0 flex-col bg-slate-950 text-white md:flex">
        <Link to="/" className="text-2xl font-extrabold px-7 py-7">
          Work<span className="text-blue-500">ora.</span>
        </Link>

        <p className="px-7 text-xs uppercase tracking-widest text-slate-500 mb-5">
          Recruiter Workspace
        </p>

        <nav aria-label="Recruiter navigation" className="flex-1 px-4 space-y-2">
          {links.map((link) => {
            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/recruiter/dashboard"}
                className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}
              >
                <span aria-hidden="true">{link.icon}</span>
                {link.name}
              </NavLink>
            );
          })}
        </nav>

        <Link
          to="/"
          className="px-7 py-5 text-sm text-slate-400 hover:text-white border-t border-slate-800"
        >
          ← Back to Website
        </Link>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="flex min-h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 md:px-10">
          <h1 className="font-semibold text-slate-800">
            Recruiter Dashboard
          </h1>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden text-sm font-medium text-blue-600 hover:text-blue-700 sm:inline"
            >
              Visit Website →
            </Link>
            <button
              ref={mobileNavButtonRef}
              type="button"
              onClick={() => setMobileNavOpen((open) => !open)}
              aria-expanded={mobileNavOpen}
              aria-controls="recruiter-mobile-navigation"
              aria-label={mobileNavOpen ? "Close recruiter navigation" : "Open recruiter navigation"}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 md:hidden"
            >
              {mobileNavOpen ? "Close menu" : "Menu"}
            </button>
          </div>
        </header>

        <nav
          id="recruiter-mobile-navigation"
          aria-label="Recruiter navigation"
          className={`${mobileNavOpen ? "block" : "hidden"} border-b border-slate-200 bg-slate-950 px-4 py-3 md:hidden`}
        >
          <div className="space-y-1">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/recruiter/dashboard"}
                onClick={() => setMobileNavOpen(false)}
                className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${isActive ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"}`}
              >
                <span aria-hidden="true">{link.icon}</span>
                {link.name}
              </NavLink>
            ))}
            <Link
              to="/"
              onClick={() => setMobileNavOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              Back to Website
            </Link>
          </div>
        </nav>

        <main className="p-5 md:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
