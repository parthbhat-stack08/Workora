
import React from "react";

const AnimatedBackground = ({ children, className = "" }) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse pointer-events-none" />

      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse pointer-events-none" />

      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl animate-pulse pointer-events-none" />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default AnimatedBackground;
