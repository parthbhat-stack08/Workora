import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const PostJob = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    requirements: "",
    location: "",
    jobType: "Full-time",
    experience: "",
    salary: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/jobs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Unable to post job. Please try again.");
      }

      navigate("/recruiter/jobs");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <p className="text-blue-600 font-semibold uppercase text-sm tracking-wider">
            Recruiter Workspace
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
            Post a New Job
          </h1>
          <p className="mt-3 text-slate-500">
            Share an opportunity and find the right talent.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-2xl p-6 md:p-9 space-y-6"
        >
          <Input
            label="Job Title"
            name="title"
            placeholder="e.g. Frontend Developer"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Job Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              required
              placeholder="Describe the job role..."
              className="w-full border border-slate-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Requirements
            </label>
            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              rows="4"
              placeholder="Skills and qualifications required..."
              className="w-full border border-slate-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <Input
              label="Location"
              name="location"
              placeholder="e.g. Delhi / Remote"
              value={formData.location}
              onChange={handleChange}
              required
            />

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Job Type
              </label>
              <select
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Internship</option>
                <option>Contract</option>
                <option>Remote</option>
              </select>
            </div>

            <Input
              label="Experience"
              name="experience"
              placeholder="e.g. 0-2 years"
              value={formData.experience}
              onChange={handleChange}
            />

            <Input
              label="Salary"
              name="salary"
              placeholder="e.g. ₹4-6 LPA"
              value={formData.salary}
              onChange={handleChange}
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="flex flex-wrap gap-4 pt-3">
            <Button type="submit" disabled={loading}>
              {loading ? "Publishing..." : "Publish Job"}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/recruiter/dashboard")}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob;