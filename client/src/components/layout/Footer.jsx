
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">

          <div className="md:col-span-2">
            <Link to="/" className="text-3xl font-extrabold text-white">
              Hire<span className="text-blue-500">Hub.</span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              Connecting talented people with meaningful opportunities.
              Discover jobs, explore companies and build your future with HireHub.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-5">Explore</h3>
            <div className="flex flex-col gap-3 text-sm">
              <Link to="/jobs" className="hover:text-blue-400">Find Jobs</Link>
              <Link to="/companies" className="hover:text-blue-400">Companies</Link>
              <Link to="/about" className="hover:text-blue-400">About Us</Link>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-5">For Recruiters</h3>
            <div className="flex flex-col gap-3 text-sm">
              <Link to="/recruiter/dashboard" className="hover:text-blue-400">
                Recruiter Dashboard
              </Link>
              <Link to="/recruiter/post-job" className="hover:text-blue-400">
                Post a Job
              </Link>
              <Link to="/register" className="hover:text-blue-400">
                Create Account
              </Link>
            </div>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} HireHub. All rights reserved.</p>
          <p>Built to connect talent with opportunity.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
