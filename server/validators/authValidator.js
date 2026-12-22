const ApiError = require("../utils/ApiError");
exports.register = (req, res, next) => {
  const { name, email, password, role } = req.body || {};
  if (
    !name?.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "") ||
    (password || "").length < 8 ||
    (role && role !== "candidate")
  )
    return next(
      new ApiError(400, "Valid name, email and password (8+ chars) required"),
    );
  next();
};
exports.login = (req, res, next) => {
  if (!req.body?.email || !req.body?.password)
    return next(new ApiError(400, "Email and password required"));
  next();
};
exports.email = (req, res, next) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(req.body?.email || "")
    ? next()
    : next(new ApiError(400, "Valid email required"));
