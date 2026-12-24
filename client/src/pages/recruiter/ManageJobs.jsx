import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/jobs`);

      if (!response.ok) {
        throw new Error("Unable to load jobs.");
      }

      const data = await response.json();
      setJobs(Array.isArray(data) ? data : data.jobs || data.data || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/api/jobs/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Unable to delete job.");
      }

      setJobs((previousJobs) =>
        previousJobs.filter((job) => (job._id || job.id) !== id)
      );
    } catch (err) {
      setError(err.message || "Something went wrong.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-5">
          <div>
            <p className="text-blue-600 font-semibold uppercase text-sm tracking-wider">
              Recruiter Workspace
            </p>
            <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900">
              Manage Jobs
            </h1>
            <p className="mt-3 text-slate-500">
              View and manage your job listings.
            </p>
          </div>

          <Link
            to="/recruiter/post-job"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl"
          >
            + Post New Job
          </Link>
        </div>

        {loading ? (
          <div className="mt-12">
            <Loader text="Loading your jobs..." />
          </div>
        ) : error ? (
          <div className="mt-10">
            <p className="text-red-500">{error}</p>
            <button
              onClick={fetchJobs}
              className="mt-4 text-blue-600 font-semibold"
            >
              Try Again
            </button>
          </div>
        ) : jobs.length > 0 ? (
          <div className="mt-10 bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-100 text-slate-600 text-sm">
                  <tr>
                    <th className="p-5">Job Title</th>
                    <th className="p-5">Location</th>
                    <th className="p-5">Type</th>
                    <th className="p-5">Status</th>
                    <th className="p-5">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {jobs.map((job) => {
                    const jobId = job._id || job.id;

                    return (
                      <tr key={jobId}>
                        <td className="p-5 font-semibold text-slate-800">
                          {job.title}
                        </td>
                        <td className="p-5 text-slate-500">
                          {job.location || "Not specified"}
                        </td>
                        <td className="p-5 text-slate-500">
                          {job.jobType || job.type || "Not specified"}
                        </td>
                        <td className="p-5">
                          <span className="px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
                            {job.status || "Listed"}
                          </span>
                        </td>
                        <td className="p-5">
                          <Button
                            variant="danger"
                            onClick={() => handleDelete(jobId)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-12 text-center">
            <div className="text-5xl">💼</div>
            <h2 className="mt-5 text-xl font-bold text-slate-900">
              No Jobs Posted Yet
            </h2>
            <p className="mt-2 text-slate-500">
              Your job listings will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageJobs;