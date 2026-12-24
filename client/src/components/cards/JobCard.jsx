
import React from "react";
import { Link } from "react-router-dom";

const JobCard = ({ job }) => {
  if (!job) return null;

  return (
    <div className="group bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300">

      <div className="flex items-start justify-between gap-4">
        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-xl font-bold text-blue-600">
          {job.company?.name?.charAt(0) || job.companyName?.charAt(0) || "J"}
        </div>

        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-green-50 text-green-700">
          {job.jobType || job.type || "Full-time"}
        </span>
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
        {job.title}
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        {job.company?.name || job.companyName || "Company"}
      </p>

      <div className="flex flex-wrap gap-3 mt-5 text-xs text-slate-500">
        <span>📍 {job.location || "Location not specified"}</span>
        <span>💼 {job.experience || "Experience flexible"}</span>
      </div>

      <div className="flex items-center justify-between gap-3 mt-6 pt-5 border-t border-slate-100">
        <p className="font-semibold text-slate-800 text-sm">
          {job.salary || "Salary not disclosed"}
        </p>

        <Link
          to={`/jobs/${job._id || job.id}`}
          className="text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
