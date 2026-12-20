
import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

const DashboardLayout = () => {
  const location = useLocation();

  const links = [
    { name: "Dashboard", path: "/recruiter/dashboard", icon: "▦" },
    { name: "Post a Job", path: "/recruiter/post-job", icon: "+" },
    { name: "Manage Jobs", path: "/recruiter/jobs", icon: "▤" },
    { name: "Applicants", path: "/recruiter/applicants", icon: "♙" },
    { name: "Company Profile", path: "/recruiter/company", icon: "⌂" },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-64 bg-slate-950 text-white hidden md:flex flex-col">
        <Link to="/" className="text-2xl font-extrabold px-7 py-7">
          Hire<span className="text-blue-500">Hub.</span>
        </Link>

        <p className="px-7 text-xs uppercase tracking-widest text-slate-500 mb-5">
          Recruiter Workspace
        </p>

        <nav className="flex-1 px-4 space-y-2">
          {links.map((link) => {
            const active = location.pathname === link.path;

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <span>{link.icon}</span>
                {link.name}
              </Link>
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
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 md:px-10">
          <h1 className="font-semibold text-slate-800">
            Recruiter Dashboard
          </h1>

          <Link
            to="/"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Visit Website →
          </Link>
        </header>

        <main className="p-5 md:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
