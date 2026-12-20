
import React from "react";
import { Link } from "react-router-dom";
import SectionHeading from "../../components/ui/SectionHeading";

const About = () => {
  return (
    <div className="bg-white">

      <section className="bg-slate-950 py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-blue-400 text-sm font-bold uppercase tracking-widest">
            About HireHub
          </span>

          <h1 className="mt-6 text-4xl md:text-6xl font-extrabold text-white">
            Connecting Talent.
            <br />
            <span className="text-blue-400">Creating Opportunities.</span>
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-slate-400 text-lg leading-8">
            We believe everyone deserves an opportunity to build a career
            they are proud of.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

          <div>
            <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">
              Our Mission
            </span>

            <h2 className="mt-5 text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
              Making Job Discovery Simple and Meaningful.
            </h2>

            <p className="mt-6 text-slate-500 leading-8">
              HireHub is designed to bring job seekers and recruiters
              together through a simple and accessible platform.
              We want to make discovering opportunities easier and
              hiring more efficient.
            </p>

            <p className="mt-4 text-slate-500 leading-8">
              Whether you are starting your career or searching for
              exceptional talent, HireHub helps you take the next step.
            </p>

            <Link
              to="/jobs"
              className="inline-block mt-8 px-7 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Explore Opportunities →
            </Link>
          </div>

          <div className="bg-blue-50 rounded-3xl p-10 md:p-14">
            <div className="grid grid-cols-2 gap-8">
              {[
                ["01", "Discover"],
                ["02", "Connect"],
                ["03", "Apply"],
                ["04", "Grow"],
              ].map(([number, label]) => (
                <div key={number} className="bg-white p-6 rounded-2xl shadow-sm">
                  <span className="text-3xl font-extrabold text-blue-600">
                    {number}
                  </span>
                  <h3 className="mt-3 font-bold text-slate-800">
                    {label}
                  </h3>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Our Values"
            title="What Drives Us"
            description="The principles behind building a better career discovery experience."
          />

          <div className="grid md:grid-cols-3 gap-7">
            {[
              ["Trust", "We value transparency and meaningful connections."],
              ["Innovation", "We continuously improve how people discover opportunities."],
              ["Opportunity", "We believe talent deserves a chance to grow."],
            ].map(([title, description]) => (
              <div key={title} className="bg-white p-8 rounded-2xl border border-slate-200">
                <h3 className="text-xl font-bold text-slate-900">{title}</h3>
                <p className="mt-4 text-slate-500 leading-7">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
