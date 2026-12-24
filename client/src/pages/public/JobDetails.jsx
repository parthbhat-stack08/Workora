import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../../components/common/Loader";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const JobDetails = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/jobs/${id}`);

        if (!response.ok) {
          throw new Error("Unable to load job details.");
        }

        const data = await response.json();
        setJob(data.job || data.data || data);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  if (loading) {
    return <Loader text="Loading job details..." />;
  }

  if (error || !job) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Job Not Found
        </h2>
        <p className="mt-3 text-slate-500">
          {error || "This job may have been removed."}
        </p>
        <Link to="/jobs" className="mt-6 text-blue-600 font-semibold">
          Back to Jobs
        </Link>
      </div>
    );
  }

  const company = job.company?.name || job.companyName || "Company";
  const jobType = job.jobType || job.type || "Not specified";

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-slate-950 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <Link to="/jobs" className="text-blue-400 text-sm">
            ← Back to Jobs
          </Link>

          <h1 className="mt-8 text-3xl md:text-5xl font-bold text-white">
            {job.title}
          </h1>

          <p className="mt-4 text-slate-300 text-lg">{company}</p>

          <div className="flex flex-wrap gap-3 mt-6">
            {[job.location, jobType, job.experience, job.salary]
              .filter(Boolean)
              .map((item, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-full bg-white/10 text-slate-200 text-sm"
                >
                  {item}
                </span>
              ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900">
            Job Description
          </h2>

          <p className="mt-5 text-slate-600 leading-8 whitespace-pre-line">
            {job.description || "No description provided."}
          </p>

          {job.requirements && (
            <>
              <h2 className="text-xl font-bold text-slate-900 mt-10">
                Requirements
              </h2>
              <p className="mt-4 text-slate-600 leading-8 whitespace-pre-line">
                {Array.isArray(job.requirements)
                  ? job.requirements.join("\n")
                  : job.requirements}
              </p>
            </>
          )}

          {job.responsibilities && (
            <>
              <h2 className="text-xl font-bold text-slate-900 mt-10">
                Responsibilities
              </h2>
              <p className="mt-4 text-slate-600 leading-8 whitespace-pre-line">
                {Array.isArray(job.responsibilities)
                  ? job.responsibilities.join("\n")
                  : job.responsibilities}
              </p>
            </>
          )}
        </div>

        <aside className="bg-white rounded-2xl p-8 border border-slate-200 h-fit">
          <h3 className="text-xl font-bold text-slate-900">
            Interested in this role?
          </h3>

          <p className="mt-3 text-slate-500 text-sm leading-6">
            Take the next step in your career by applying for this position.
          </p>

          <Link
            to={`/jobs/${id}/apply`}
            className="block text-center mt-7 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl"
          >
            Apply Now
          </Link>

          <div className="border-t border-slate-100 mt-7 pt-6 space-y-4 text-sm">
            <p>
              <span className="text-slate-400">Company</span>
              <br />
              <strong>{company}</strong>
            </p>
            <p>
              <span className="text-slate-400">Job Type</span>
              <br />
              <strong>{jobType}</strong>
            </p>
            <p>
              <span className="text-slate-400">Location</span>
              <br />
              <strong>{job.location || "Not specified"}</strong>
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default JobDetails;