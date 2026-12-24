
import React from "react";

const CandidateCard = ({ candidate, onViewProfile }) => {
  if (!candidate) return null;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all">

      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden">
          {candidate.avatar || candidate.profilePicture ? (
            <img
              src={candidate.avatar || candidate.profilePicture}
              alt={candidate.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-xl font-bold text-blue-600">
              {candidate.name?.charAt(0) || "U"}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="font-bold text-slate-900 truncate">
            {candidate.name || "Candidate"}
          </h3>
          <p className="text-sm text-slate-500">
            {candidate.headline || candidate.title || "Job Seeker"}
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm text-slate-500 line-clamp-2">
        {candidate.skills?.join(", ") || "Skills not added yet"}
      </p>

      <div className="flex items-center justify-between mt-6 pt-5 border-t border-slate-100">
        <span className="text-xs text-slate-500">
          {candidate.experience || "Experience not specified"}
        </span>

        <button
          type="button"
          onClick={() => onViewProfile?.(candidate)}
          className="text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          View Profile →
        </button>
      </div>
    </div>
  );
};

export default CandidateCard;
