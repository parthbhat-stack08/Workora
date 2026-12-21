import React from "react";

const Loader = ({ size = "medium", text = "Loading...", className = "" }) => {
  const sizes = {
    small: "h-5 w-5 border-2",
    medium: "h-9 w-9 border-4",
    large: "h-14 w-14 border-4",
  };

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 py-8 ${className}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span
        aria-hidden="true"
        className={`${sizes[size] || sizes.medium} animate-spin rounded-full border-blue-100 border-t-blue-600 motion-reduce:animate-none`}
      />
      <span className={text ? "text-sm font-medium text-slate-600" : "sr-only"}>
        {text || "Loading"}
      </span>
    </div>
  );
};

export default Loader;
