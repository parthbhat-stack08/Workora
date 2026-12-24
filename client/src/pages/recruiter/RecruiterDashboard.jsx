import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../../components/common/Loader";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const RecruiterDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch(`${API_URL}/api/jobs`);

        if (!response.ok) {
          throw new Error("Unable to load dashboard data.");
        }

        const data = await response.json();
        setJobs(Array.isArray(data) ? data : data.jobs || data.data || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const activeJobs = jobs.filter((job) => job.status === "active").length;
  const totalApplicants = jobs.reduce(
    (total, job) => total + (job.applicants?.length || 0),
    0
  );

  const stats = [
    { label: "Total Jobs", value: jobs.length, icon: "💼" },
    { label: "Active Jobs", value: activeJobs, icon: "🟢" },
    { label: "Total Applicants", value: totalApplicants, icon: "👥" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-5">
          <div>
            <p className="text-blue-600 font-semibold uppercase text-sm tracking-wider">
              Recruiter Workspace
            </p>
            <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900">
              Dashboard Overview
            </h1>
            <p className="mt-3 text-slate-500">
              Manage your hiring activity from one place.
            </p>
          </div>

          <Link
            to="/recruiter/post-job"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl"
          >
            + Post a Job
          </Link>
        </div>

        {loading ? (
          <div className="mt-12">
            <Loader text="Loading dashboard..." />
          </div>
        ) : error ? (
          <p className="mt-10 text-red-500">{error}</p>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white p-7 rounded-2xl border border-slate-200"
                >
                  <div className="text-3xl">{stat.icon}</div>
                  <p className="mt-5 text-slate-500">{stat.label}</p>
                  <h2 className="mt-2 text-4xl font-extrabold text-slate-900">
                    {stat.value}
                  </h2>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-white rounded-2xl border border-slate-200 p-7">
              <div className="flex justify-between items-center gap-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Recent Job Listings
                </h2>
                <Link
                  to="/recruiter/jobs"
                  className="text-blue-600 font-semibold text-sm"
                >
                  Manage All →
                </Link>
              </div>

              {jobs.length > 0 ? (
                <div className="mt-6 divide-y divide-slate-100">
                  {jobs.slice(0, 5).map((job) => (
                    <div
                      key={job._id || job.id}
                      className="py-5 flex flex-wrap justify-between gap-3"
                    >
                      <div>
                        <h3 className="font-semibold text-slate-800">
                          {job.title}
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">
                          {job.location || "Location not specified"}
                        </p>
                      </div>
                      <span className="text-sm text-blue-600 font-medium">
                        {job.status || "Listed"}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-6 text-slate-500">
                  No jobs posted yet. Create your first job listing.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default RecruiterDashboard;