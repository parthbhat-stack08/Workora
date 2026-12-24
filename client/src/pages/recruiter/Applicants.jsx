import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../../components/common/Loader";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const Applicants = () => {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/applications`);

        if (!response.ok) {
          throw new Error("Unable to load applicants.");
        }

        const data = await response.json();

        setApplicants(
          Array.isArray(data)
            ? data
            : data.applications || data.applicants || data.data || []
        );
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <div>
          <p className="text-blue-600 font-semibold uppercase text-sm tracking-wider">
            Recruiter Workspace
          </p>
          <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900">
            Applicants
          </h1>
          <p className="mt-3 text-slate-500">
            Review candidates who applied for your jobs.
          </p>
        </div>

        {loading ? (
          <div className="mt-12">
            <Loader text="Loading applicants..." />
          </div>
        ) : error ? (
          <p className="mt-10 text-red-500">{error}</p>
        ) : applicants.length > 0 ? (
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {applicants.map((application) => {
              const applicant = application.user || application.candidate || {};
              const job = application.job || {};

              return (
                <div
                  key={application._id || application.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
                      {(applicant.name || "A").charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <h2 className="font-bold text-slate-900 truncate">
                        {applicant.name || "Candidate"}
                      </h2>
                      <p className="text-sm text-slate-500 truncate">
                        {applicant.email || "Email not available"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="text-xs text-slate-400 uppercase tracking-wider">
                      Applied For
                    </p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {job.title || "Job position"}
                    </p>

                    <p className="mt-4 text-sm text-slate-500">
                      Status:{" "}
                      <span className="font-semibold text-blue-600">
                        {application.status || "Pending"}
                      </span>
                    </p>
                  </div>

                  <Link
                    to={`/recruiter/applicants/${application._id || application.id}`}
                    className="block mt-6 text-center bg-slate-950 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl"
                  >
                    View Application
                  </Link>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-12 text-center">
            <div className="text-5xl">👥</div>
            <h2 className="mt-5 text-xl font-bold text-slate-900">
              No Applicants Yet
            </h2>
            <p className="mt-2 text-slate-500">
              Applications will appear here when candidates apply.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Applicants;