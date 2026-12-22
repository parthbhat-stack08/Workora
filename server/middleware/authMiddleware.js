const jwt = require("jsonwebtoken");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");
module.exports = async (req, res, next) => {
  try {
    const token =
      req.cookies?.[process.env.COOKIE_NAME || "workora_token"] ||
      (/^Bearer /i.test(req.headers.authorization || "")
        ? req.headers.authorization.slice(7)
        : null);
    if (!token) throw new ApiError(401, "Authentication required");
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(payload.id);
    if (!req.user || !req.user.isActive)
      throw new ApiError(401, "Invalid account");
    next();
  } catch (e) {
    next(
      e instanceof ApiError ? e : new ApiError(401, "Invalid or expired token"),
    );
  }
};
