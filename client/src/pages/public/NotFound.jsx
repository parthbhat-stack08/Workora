import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <div className="text-center max-w-xl">
        <p className="text-blue-400 font-bold tracking-widest uppercase">
          Page Not Found
        </p>

        <h1 className="mt-5 text-8xl md:text-9xl font-extrabold text-white">
          404
        </h1>

        <h2 className="mt-5 text-2xl md:text-3xl font-bold text-white">
          Looks like you're lost.
        </h2>

        <p className="mt-4 text-slate-400 leading-7">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl"
          >
            Back to Home
          </Link>

          <Link
            to="/jobs"
            className="px-7 py-3 border border-slate-600 hover:bg-white/10 text-white font-semibold rounded-xl"
          >
            Explore Jobs
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;