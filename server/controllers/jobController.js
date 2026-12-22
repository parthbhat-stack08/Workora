const Job = require("../models/Job"),
  Company = require("../models/Company"),
  ApiError = require("../utils/ApiError");
exports.list = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, location, type } = req.query,
      filter = { status: "open" };
    if (search) filter.$text = { $search: search };
    if (location) filter.location = new RegExp(location, "i");
    if (type) filter.employmentType = type;
    const p = Math.max(1, +page),
      l = Math.min(100, +limit);
    const [items, total] = await Promise.all([
      Job.find(filter)
        .populate("company")
        .sort({ createdAt: -1 })
        .skip((p - 1) * l)
        .limit(l),
      Job.countDocuments(filter),
    ]);
    res.json({
      success: true,
      data: items,
      pagination: { page: p, limit: l, total },
    });
  } catch (e) {
    next(e);
  }
};
exports.featured = async (req, res, next) => {
  try {
    const data = await Job.find({ status: "open" })
      .populate("company")
      .sort({ createdAt: -1 })
      .limit(6);
    res.json({ success: true, data });
  } catch (e) {
    next(e);
  }
};
exports.get = async (req, res, next) => {
  try {
    const j = await Job.findById(req.params.id).populate("company");
    if (!j) throw new ApiError(404, "Job not found");
    res.json({ success: true, job: j });
  } catch (e) {
    next(e);
  }
};
exports.create = async (req, res, next) => {
  try {
    const c = await Company.findById(req.body.company);
    if (!c) throw new ApiError(404, "Company not found");
    if (String(c.owner) !== String(req.user.id) && req.user.role !== "admin")
      throw new ApiError(403, "Company access denied");
    res
      .status(201)
      .json({
        success: true,
        job: await Job.create({ ...req.body, recruiter: req.user.id }),
      });
  } catch (e) {
    next(e);
  }
};
exports.update = async (req, res, next) => {
  try {
    const j = await Job.findById(req.params.id);
    if (!j) throw new ApiError(404, "Job not found");
    if (
      String(j.recruiter) !== String(req.user.id) &&
      req.user.role !== "admin"
    )
      throw new ApiError(403, "Job access denied");
    Object.assign(j, req.body);
    await j.save();
    res.json({ success: true, job: j });
  } catch (e) {
    next(e);
  }
};
exports.remove = async (req, res, next) => {
  try {
    const j = await Job.findById(req.params.id);
    if (!j) throw new ApiError(404, "Job not found");
    if (
      String(j.recruiter) !== String(req.user.id) &&
      req.user.role !== "admin"
    )
      throw new ApiError(403, "Job access denied");
    await j.deleteOne();
    res.json({ success: true });
  } catch (e) {
    next(e);
  }
};
