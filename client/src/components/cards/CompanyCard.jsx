
import React from "react";
import { Link } from "react-router-dom";

const CompanyCard = ({ company }) => {
  if (!company) return null;

  return (
    <div className="group bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:shadow-blue-100/50 hover:border-blue-300 transition-all duration-300">

      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center overflow-hidden">
          {company.logo ? (
            <img
              src={company.logo}
              alt={company.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-2xl font-bold text-blue-600">
              {company.name?.charAt(0) || "C"}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
            {company.name}
          </h3>
          <p className="text-sm text-slate-500">
            {company.industry || "Business"}
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm text-slate-500 line-clamp-2">
        {company.description || "Discover career opportunities at this company."}
      </p>

      <div className="flex items-center justify-between mt-6 pt-5 border-t border-slate-100">
        <span className="text-xs text-slate-500">
          📍 {company.location || "Location not specified"}
        </span>

        <Link
          to={`/companies/${company._id || company.id}`}
          className="text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          Explore →
        </Link>
      </div>
    </div>
  );
};

export default CompanyCard;
