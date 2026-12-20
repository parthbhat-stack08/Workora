
import React from "react";

const Loader = ({ size = "medium", text = "Loading..." }) => {
  const sizes = {
    small: "w-5 h-5 border-2",
    medium: "w-9 h-9 border-4",
    large: "w-14 h-14 border-4",
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      <div
        className={`${sizes[size] || sizes.medium} rounded-full border-blue-100 border-t-blue-600 animate-spin`}
      />

      {text && (
        <p className="text-sm font-medium text-slate-500">
          {text}
        </p>
      )}
    </div>
  );
};

export default Loader;
