
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import JobCard from "../../components/cards/JobCard";
import Loader from "../../components/common/Loader";
import SectionHeading from "../../components/ui/SectionHeading";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const Jobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [jobType, setJobType] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();
        if (search) params.set("search", search);
        if (jobType) params.set("jobType", jobType);

        const response = await fetch(
          `${API_URL}/api/jobs?${params.toString()}`
        );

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

    fetchJobs();
  }, [searchParams, jobType]);

  const handleSearch = (event) => {
    event.preventDefault();
    setSearchParams(search ? { search } : {});
  };

  return (
    <div className="min-h-screen bg-slate-50">

      <section className="bg-slate-950 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-blue-400 font-semibold uppercase tracking-widest text-sm">
            Career Opportunities
          </p>

          <h1 className="mt-5 text-4xl md:text-6xl font-extrabold text-white">
            Find Your Next <span className="text-blue-400">Opportunity.</span>
          </h1>

          <p className="mt-5 text-slate-400 max-w-xl">
            Explore jobs that match your skills, interests and ambitions.
          </p>

          <form onSubmit={handleSearch} className="mt-9 flex flex-col sm:flex-row gap-3 max-w-3xl">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search job title or keyword..."
              className="flex-1 px-5 py-4 rounded-xl outline-none"
            />

            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl">
              Search Jobs
            </button>
          </form>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">

          <SectionHeading
            eyebrow="Explore Careers"
            title="Discover Available Jobs"
            description="Find the right opportunity for your next career move."
            align="left"
          />

          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <p className="text-sm text-slate-500">
              {jobs.length} jobs found
            </p>

            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              className="px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none text-sm"
            >
              <option value="">All Job Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Remote">Remote</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          {loading ? (
            <Loader text="Finding opportunities..." />
          ) : error ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
              <p className="text-red-500">{error}</p>
              <button
                onClick={() => setSearchParams({ refresh: Date.now().toString() })}
                className="mt-4 text-blue-600 font-semibold"
              >
                Try Again
              </button>
            </div>
          ) : jobs.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <JobCard key={job._id || job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
              <div className="text-5xl mb-5">🔎</div>
              <h3 className="text-xl font-bold text-slate-800">
                No Jobs Found
              </h3>
              <p className="mt-2 text-slate-500">
                Try changing your search or filters.
              </p>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};

export default Jobs;
