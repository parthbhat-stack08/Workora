import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../../components/common/Loader";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const ApplicantDetails = () => {
  const { id } = useParams();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/applications/${id}`);

        if (!response.ok) {
          throw new Error("Unable to load application details.");
        }

        const data = await response.json();
        setApplication(data.application || data.data || data);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, [id]);

  if (loading) return <Loader text="Loading application..." />;

  if (error || !application) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Application Not Found
        </h2>
        <p className="mt-3 text-slate-500">{error}</p>
        <Link
          to="/recruiter/applicants"
          className="mt-6 text-blue-600 font-semibold"
        >
          Back to Applicants
        </Link>
      </div>
    );
  }

  const applicant = application.user || application.candidate || {};
  const job = application.job || {};

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/recruiter/applicants"
          className="text-blue-600 font-semibold text-sm"
        >
          ← Back to Applicants
        </Link>

        <div className="mt-7 bg-white rounded-2xl border border-slate-200 p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-700">
              {(applicant.name || "A").charAt(0).toUpperCase()}
            </div>

            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">
                {applicant.name || "Candidate"}
              </h1>
              <p className="mt-1 text-slate-500">
                {applicant.email || "Email not available"}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mt-10 border-t border-slate-100 pt-8">
            <div>
              <p className="text-sm text-slate-400">Applied For</p>
              <p className="mt-2 font-semibold text-slate-800">
                {job.title || "Job position"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">Application Status</p>
              <p className="mt-2 font-semibold text-blue-600">
                {application.status || "Pending"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">Phone</p>
              <p className="mt-2 font-semibold text-slate-800">
                {applicant.phone || "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">Location</p>
              <p className="mt-2 font-semibold text-slate-800">
                {applicant.location || "Not provided"}
              </p>
            </div>
          </div>

          {application.coverLetter && (
            <div className="mt-10 border-t border-slate-100 pt-8">
              <h2 className="text-xl font-bold text-slate-900">
                Cover Letter
              </h2>
              <p className="mt-4 text-slate-600 leading-8 whitespace-pre-line">
                {application.coverLetter}
              </p>
            </div>
          )}

          {applicant.resume && (
            <div className="mt-8">
              <a
                href={applicant.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl"
              >
                View Resume ↗
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicantDetails;