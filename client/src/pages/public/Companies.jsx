import React, { useEffect, useState } from "react";
import CompanyCard from "../../components/cards/CompanyCard";
import Loader from "../../components/common/Loader";
import SectionHeading from "../../components/ui/SectionHeading";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/companies`);

        if (!response.ok) {
          throw new Error("Unable to load companies.");
        }

        const data = await response.json();
        setCompanies(
          Array.isArray(data) ? data : data.companies || data.data || []
        );
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  const filteredCompanies = companies.filter((company) =>
    `${company.name || ""} ${company.industry || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-slate-950 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-blue-400 font-semibold uppercase tracking-widest text-sm">
            Discover Employers
          </p>

          <h1 className="mt-5 text-4xl md:text-6xl font-extrabold text-white">
            Explore <span className="text-blue-400">Companies.</span>
          </h1>

          <p className="mt-5 text-slate-400 max-w-xl">
            Discover organizations, explore their work and find your next
            career opportunity.
          </p>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search companies or industries..."
            className="mt-9 w-full max-w-xl px-5 py-4 rounded-xl outline-none"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <SectionHeading
          eyebrow="Our Network"
          title="Companies to Explore"
          description="Find organizations that match your career goals."
          align="left"
        />

        <p className="text-sm text-slate-500 mb-8">
          {filteredCompanies.length} companies found
        </p>

        {loading ? (
          <Loader text="Loading companies..." />
        ) : error ? (
          <div className="text-center py-16 bg-white rounded-2xl">
            <p className="text-red-500">{error}</p>
          </div>
        ) : filteredCompanies.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompanies.map((company) => (
              <CompanyCard
                key={company._id || company.id}
                company={company}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <div className="text-5xl mb-5">🏢</div>
            <h3 className="text-xl font-bold text-slate-800">
              No Companies Found
            </h3>
            <p className="mt-2 text-slate-500">
              Try searching with another company name.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Companies;