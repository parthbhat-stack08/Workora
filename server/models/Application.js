const mongoose = require("mongoose");
const schema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    coverLetter: { type: String, default: "" },
    resume: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "reviewing", "accepted", "rejected", "withdrawn"],
      default: "pending",
    },
  },
  { timestamps: true },
);
schema.index({ job: 1, candidate: 1 }, { unique: true });
module.exports =
  mongoose.models.Application || mongoose.model("Application", schema);
