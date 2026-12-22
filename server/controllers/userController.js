const User = require("../models/User"),
  ApiError = require("../utils/ApiError");
exports.profile = (req, res) => res.json({ success: true, user: req.user });
exports.update = async (req, res, next) => {
  try {
    const allowed = ["name", "avatar", "resume"];
    for (const k of allowed)
      if (req.body[k] !== undefined) req.user[k] = req.body[k];
    await req.user.save();
    res.json({ success: true, user: req.user });
  } catch (e) {
    next(e);
  }
};
exports.list = async (req, res, next) => {
  try {
    const page = Math.max(1, +req.query.page || 1),
      limit = Math.min(100, +req.query.limit || 20);
    const filter = req.query.search
      ? {
          name: new RegExp(
            req.query.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
            "i",
          ),
        }
      : {};
    const [users, total] = await Promise.all([
      User.find(filter)
        .select("-password")
        .skip((page - 1) * limit)
        .limit(limit),
      User.countDocuments(filter),
    ]);
    res.json({
      success: true,
      data: users,
      pagination: { page, limit, total },
    });
  } catch (e) {
    next(e);
  }
};
exports.updateStatus = async (req, res, next) => {
  try {
    const u = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: !!req.body.isActive },
      { new: true },
    ).select("-password");
    if (!u) throw new ApiError(404, "User not found");
    res.json({ success: true, user: u });
  } catch (e) {
    next(e);
  }
};
