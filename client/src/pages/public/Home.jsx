
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AnimatedBackground from "../../components/ui/AnimatedBackground";
import SectionHeading from "../../components/ui/SectionHeading";

const Home = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs?search=${encodeURIComponent(search)}`);
  };

  const features = [
    {
      icon: "🎯",
      title: "Find Your Perfect Job",
      description: "Discover opportunities that match your skills and career goals.",
    },
    {
      icon: "🏢",
      title: "Explore Companies",
      description: "Learn about companies and find the right workplace for you.",
    },
    {
      icon: "🚀",
      title: "Grow Your Career",
      description: "Take the next step towards building your dream career.",
    },
  ];

  return (
    <div className="bg-white">

      {/* Hero Section */}
      <AnimatedBackground className="bg-slate-950">
        <section className="min-h-[650px] flex items-center">
          <div className="max-w-7xl mx-auto px-6 py-24 w-full">

            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold tracking-wider uppercase">
                ✦ Your Career Starts Here
              </span>

              <h1 className="mt-8 text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight">
                Discover Work.
                <br />
                <span className="text-blue-400">
                  Discover Yourself.
                </span>
              </h1>

              <p className="mt-7 text-lg text-slate-400 leading-8 max-w-2xl">
                Find opportunities, connect with leading companies and
                build a career that moves you forward.
              </p>

              <form
                onSubmit={handleSearch}
                className="mt-10 flex flex-col sm:flex-row gap-3 max-w-2xl"
              >
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Job title, skills or keywords..."
                  className="flex-1 px-5 py-4 rounded-xl bg-white text-slate-900 outline-none focus:ring-4 focus:ring-blue-500/20"
                />

                <button
                  type="submit"
                  className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
                >
                  Search Jobs →
                </button>
              </form>

              <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-400">
                <Link to="/jobs" className="hover:text-blue-400">
                  Explore Jobs →
                </Link>
                <Link to="/companies" className="hover:text-blue-400">
                  Discover Companies →
                </Link>
              </div>
            </div>

          </div>
        </section>
      </AnimatedBackground>

      {/* Stats Section */}
      <section className="py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          {[
            ["01", "Find Opportunities"],
            ["02", "Explore Companies"],
            ["03", "Apply with Ease"],
            ["04", "Grow Your Career"],
          ].map(([number, label]) => (
            <div key={number}>
              <h3 className="text-3xl font-extrabold text-blue-600">
                {number}
              </h3>
              <p className="mt-2 text-sm text-slate-500">{label}</p>
            </div>
          ))}

        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          <SectionHeading
            eyebrow="Why HireHub"
            title="Everything You Need to Move Forward"
            description="A smarter way to discover opportunities and connect with the right people."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-8 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-2xl">
                  {feature.icon}
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Recruiter CTA */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-blue-600 rounded-3xl p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Looking for Great Talent?
            </h2>

            <p className="mt-4 text-blue-100 max-w-xl mx-auto">
              Connect with talented candidates and find the right people
              for your organization.
            </p>

            <Link
              to="/register"
              className="inline-block mt-8 px-8 py-4 bg-white text-blue-700 rounded-xl font-bold hover:bg-blue-50 transition"
            >
              Start Hiring →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
