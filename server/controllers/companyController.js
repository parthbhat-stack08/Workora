const Company = require("../models/Company"),
  ApiError = require("../utils/ApiError");
exports.list = async (req, res, next) => {
  try {
    const page = Math.max(1, +req.query.page || 1),
      limit = Math.min(100, +req.query.limit || 20),
      filter = req.query.search
        ? { name: new RegExp(req.query.search, "i") }
        : {};
    const [data, total] = await Promise.all([
      Company.find(filter)
        .skip((page - 1) * limit)
        .limit(limit),
      Company.countDocuments(filter),
    ]);
    res.json({ success: true, data, pagination: { page, limit, total } });
  } catch (e) {
    next(e);
  }
};
exports.get = async (req, res, next) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) throw new ApiError(404, "Company not found");
    res.json({ success: true, company });
  } catch (e) {
    next(e);
  }
};
exports.create = async (req, res, next) => {
  try {
    res
      .status(201)
      .json({
        success: true,
        company: await Company.create({ ...req.body, owner: req.user.id }),
      });
  } catch (e) {
    next(e);
  }
};
exports.update = async (req, res, next) => {
  try {
    const c = await Company.findById(req.params.id);
    if (!c) throw new ApiError(404, "Company not found");
    if (String(c.owner) !== String(req.user.id) && req.user.role !== "admin")
      throw new ApiError(403, "Company access denied");
    for (const k of ["name", "description", "website", "logo", "location"])
      if (req.body[k] !== undefined) c[k] = req.body[k];
    await c.save();
    res.json({ success: true, company: c });
  } catch (e) {
    next(e);
  }
};
exports.remove = async (req, res, next) => {
  try {
    const c = await Company.findById(req.params.id);
    if (!c) throw new ApiError(404, "Company not found");
    if (String(c.owner) !== String(req.user.id) && req.user.role !== "admin")
      throw new ApiError(403, "Company access denied");
    await c.deleteOne();
    res.json({ success: true });
  } catch (e) {
    next(e);
  }
};
