const mongoose = require("mongoose");
const schema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    recruiter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    location: { type: String, default: "Remote" },
    employmentType: {
      type: String,
      enum: ["Full-time", "Part-time", "Contract", "Internship"],
      default: "Full-time",
    },
    salary: {
      min: Number,
      max: Number,
      currency: { type: String, default: "USD" },
    },
    skills: [String],
    status: { type: String, enum: ["open", "closed"], default: "open" },
    expiresAt: Date,
  },
  { timestamps: true },
);
schema.index({ title: "text", description: "text", location: "text" });
module.exports = mongoose.models.Job || mongoose.model("Job", schema);
