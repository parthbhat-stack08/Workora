import React, { useEffect, useState } from "react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const CompanyProfile = () => {
  const [formData, setFormData] = useState({
    name: "",
    industry: "",
    website: "",
    location: "",
    description: "",
    logo: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const response = await fetch(`${API_URL}/api/companies/my`);

        if (!response.ok) {
          throw new Error("Unable to load company profile.");
        }

        const data = await response.json();
        const company = data.company || data.data || data;

        setFormData((previous) => ({
          ...previous,
          ...company,
        }));
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const response = await fetch(`${API_URL}/api/companies/my`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Unable to update company profile.");
      }

      setSuccess("Company profile updated successfully!");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader text="Loading company profile..." />;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <p className="text-blue-600 font-semibold uppercase text-sm tracking-wider">
            Recruiter Workspace
          </p>
          <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900">
            Company Profile
          </h1>
          <p className="mt-3 text-slate-500">
            Keep your company information updated.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-2xl p-6 md:p-9 space-y-6"
        >
          <Input
            label="Company Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your company name"
            required
          />

          <Input
            label="Industry"
            name="industry"
            value={formData.industry}
            onChange={handleChange}
            placeholder="e.g. Information Technology"
          />

          <Input
            label="Website"
            name="website"
            value={formData.website}
            onChange={handleChange}
            placeholder="https://example.com"
          />

          <Input
            label="Location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Delhi, India"
          />

          <Input
            label="Company Logo URL"
            name="logo"
            value={formData.logo}
            onChange={handleChange}
            placeholder="https://example.com/logo.png"
          />

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Company Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="6"
              placeholder="Tell candidates about your company..."
              className="w-full border border-slate-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}
          {success && <p className="text-green-600 text-sm">{success}</p>}

          <Button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Company Profile"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default CompanyProfile;