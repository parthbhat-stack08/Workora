const Application = require("../models/Application"),
  Job = require("../models/Job"),
  SavedJob = require("../models/SavedJob"),
  ApiError = require("../utils/ApiError");
exports.apply = async (req, res, next) => {
  try {
    const j = await Job.findById(req.params.jobId);
    if (!j || j.status !== "open")
      throw new ApiError(404, "Open job not found");
    const { coverLetter, resume } = req.body || {};
    const a = await Application.create({
      job: j.id,
      candidate: req.user.id,
      ...(coverLetter !== undefined ? { coverLetter } : {}),
      ...(resume !== undefined ? { resume } : {}),
    });
    res.status(201).json({ success: true, application: a });
  } catch (e) {
    next(e);
  }
};
exports.mine = async (req, res, next) => {
  try {
    const page = Math.max(1, +req.query.page || 1),
      limit = Math.min(100, +req.query.limit || 20);
    const [data, total] = await Promise.all([
      Application.find({ candidate: req.user.id })
        .populate({ path: "job", populate: { path: "company" } })
        .skip((page - 1) * limit)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Application.countDocuments({ candidate: req.user.id }),
    ]);
    res.json({ success: true, data, pagination: { page, limit, total } });
  } catch (e) {
    next(e);
  }
};
exports.get = async (req, res, next) => {
  try {
    const a = await Application.findById(req.params.id).populate(
      "job candidate",
    );
    if (!a) throw new ApiError(404, "Application not found");
    if (!a.candidate || !a.job)
      throw new ApiError(404, "Application related user or job not found");
    if (
      String(a.candidate.id) !== String(req.user.id) &&
      String(a.job.recruiter) !== String(req.user.id) &&
      req.user.role !== "admin"
    )
      throw new ApiError(403, "Application access denied");
    res.json({ success: true, application: a });
  } catch (e) {
    next(e);
  }
};
exports.withdraw = async (req, res, next) => {
  try {
    const a = await Application.findOne({
      _id: req.params.id,
      candidate: req.user.id,
    });
    if (!a) throw new ApiError(404, "Application not found");
    a.status = "withdrawn";
    await a.save();
    res.json({ success: true, application: a });
  } catch (e) {
    next(e);
  }
};
exports.status = async (req, res, next) => {
  try {
    const a = await Application.findById(req.params.id).populate("job");
    if (!a) throw new ApiError(404, "Application not found");
    if (!a.job) throw new ApiError(404, "Application job not found");
    if (
      String(a.job.recruiter) !== String(req.user.id) &&
      req.user.role !== "admin"
    )
      throw new ApiError(403, "Application access denied");
    if (!["reviewing", "accepted", "rejected"].includes(req.body.status))
      throw new ApiError(400, "Invalid status");
    a.status = req.body.status;
    await a.save();
    res.json({ success: true, application: a });
  } catch (e) {
    next(e);
  }
};
exports.saveJob = async (req, res, next) => {
  try {
    res
      .status(201)
      .json({
        success: true,
        saved: await SavedJob.create({
          candidate: req.user.id,
          job: req.params.jobId,
        }),
      });
  } catch (e) {
    next(e);
  }
};
exports.unsave = async (req, res, next) => {
  try {
    await SavedJob.deleteOne({ candidate: req.user.id, job: req.params.jobId });
    res.json({ success: true });
  } catch (e) {
    next(e);
  }
};
exports.saved = async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: await SavedJob.find({ candidate: req.user.id }).populate("job"),
    });
  } catch (e) {
    next(e);
  }
};
