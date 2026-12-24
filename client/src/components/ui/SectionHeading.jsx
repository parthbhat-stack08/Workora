
import React from "react";

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "center",
}) => {
  return (
    <div
      className={`max-w-3xl mb-12 ${
        align === "left" ? "text-left" : "text-center mx-auto"
      }`}
    >
      {eyebrow && (
        <span className="inline-block mb-4 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-widest">
          {eyebrow}
        </span>
      )}

      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-base md:text-lg leading-8 text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
