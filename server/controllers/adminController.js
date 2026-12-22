const User = require("../models/User"),
  Job = require("../models/Job"),
  Application = require("../models/Application");
exports.dashboard = async (req, res, next) => {
  try {
    const [users, jobs, applications] = await Promise.all([
      User.countDocuments(),
      Job.countDocuments(),
      Application.countDocuments(),
    ]);
    res.json({ success: true, stats: { users, jobs, applications } });
  } catch (e) {
    next(e);
  }
};
exports.users = require("./userController").list;
exports.updateUserStatus = require("./userController").updateStatus;
exports.jobs = async (req, res, next) => {
  try {
    const page = Math.max(1, +req.query.page || 1),
      limit = Math.min(100, +req.query.limit || 20);
    const [data, total] = await Promise.all([
      Job.find()
        .populate("company recruiter")
        .skip((page - 1) * limit)
        .limit(limit),
      Job.countDocuments(),
    ]);
    res.json({ success: true, data, pagination: { page, limit, total } });
  } catch (e) {
    next(e);
  }
};
exports.removeJob = async (req, res, next) => {
  try {
    const j = await Job.findByIdAndDelete(req.params.id);
    if (!j)
      return res.status(404).json({ success: false, message: "Job not found" });
    res.json({ success: true });
  } catch (e) {
    next(e);
  }
};
exports.reports = async (req, res, next) => {
  try {
    const [data, total] = await Promise.all([
      Application.find()
        .populate("candidate job")
        .sort({ createdAt: -1 })
        .limit(Math.min(100, +req.query.limit || 50)),
      Application.countDocuments(),
    ]);
    res.json({ success: true, data, pagination: { total } });
  } catch (e) {
    next(e);
  }
};
