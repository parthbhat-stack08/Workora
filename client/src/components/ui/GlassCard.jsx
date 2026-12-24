
import React from "react";

const GlassCard = ({ children, className = "" }) => {
  return (
    <div
      className={`bg-white/70 backdrop-blur-xl border border-white/60 rounded-2xl shadow-xl shadow-slate-900/5 ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;
