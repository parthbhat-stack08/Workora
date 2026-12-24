import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../../components/common/Loader";
import JobCard from "../../components/cards/JobCard";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const CompanyDetails = () => {
  const { id } = useParams();

  const [company, setCompany] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/companies/${id}`);

        if (!response.ok) {
          throw new Error("Unable to load company details.");
        }

        const data = await response.json();
        const companyData = data.company || data.data || data;

        setCompany(companyData);
        setJobs(companyData.jobs || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
  }, [id]);

  if (loading) return <Loader text="Loading company details..." />;

  if (error || !company) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-2xl font-bold">Company Not Found</h2>
        <p className="mt-3 text-slate-500">{error}</p>
        <Link to="/companies" className="mt-5 text-blue-600">
          Back to Companies
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-slate-950 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <Link to="/companies" className="text-blue-400 text-sm">
            ← Back to Companies
          </Link>

          <div className="mt-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="w-28 h-28 rounded-2xl bg-white flex items-center justify-center overflow-hidden">
              {company.logo ? (
                <img
                  src={company.logo}
                  alt={company.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-4xl">🏢</span>
              )}
            </div>

            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white">
                {company.name}
              </h1>
              <p className="mt-3 text-slate-400 text-lg">
                {company.industry || "Industry not specified"}
              </p>
              <p className="mt-2 text-slate-400">
                {company.location || "Location not specified"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14">
        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-slate-900">
            About Company
          </h2>
          <p className="mt-5 text-slate-600 leading-8 whitespace-pre-line">
            {company.description || "No company description available."}
          </p>

          {company.website && (
            <a
              href={company.website}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-6 text-blue-600 font-semibold"
            >
              Visit Website ↗
            </a>
          )}
        </div>

        <div className="mt-14">
          <h2 className="text-3xl font-bold text-slate-900">
            Jobs at {company.name}
          </h2>
          <p className="mt-3 text-slate-500">
            Explore opportunities available at this company.
          </p>

          <div className="mt-8">
            {jobs.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {jobs.map((job) => (
                  <JobCard key={job._id || job.id} job={job} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
                <p className="text-slate-500">
                  No job listings available for this company right now.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompanyDetails;