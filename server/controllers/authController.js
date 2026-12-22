const crypto = require("crypto"),
  User = require("../models/User"),
  token = require("../utils/generateToken"),
  ApiError = require("../utils/ApiError"),
  email = require("../services/emailService");
const cookie = (res, t) =>
  res.cookie(process.env.COOKIE_NAME || "workora_token", t, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 864e5,
  });
exports.register = async (req, res, next) => {
  try {
    const { name, email: mail, password } = req.body;
    const user = await User.create({ name, email: mail, password });
    cookie(res, token(user.id));
    res
      .status(201)
      .json({
        success: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
  } catch (e) {
    next(e);
  }
};
exports.login = async (req, res, next) => {
  try {
    const user = await User.findOne({
      email: req.body.email.toLowerCase(),
    }).select("+password");
    if (
      !user ||
      !(await user.comparePassword(req.body.password)) ||
      !user.isActive
    )
      throw new ApiError(401, "Invalid email or password");
    cookie(res, token(user.id));
    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (e) {
    next(e);
  }
};
exports.logout = (req, res) =>
  res
    .clearCookie(process.env.COOKIE_NAME || "workora_token")
    .json({ success: true });
exports.me = (req, res) => res.json({ success: true, user: req.user });
exports.forgot = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (user) {
      const raw = crypto.randomBytes(32).toString("hex");
      user.resetPasswordToken = crypto
        .createHash("sha256")
        .update(raw)
        .digest("hex");
      user.resetPasswordExpires = Date.now() + 3600000;
      await user.save();
      try {
        await email.sendPasswordReset(
          user.email,
          `${process.env.CLIENT_URL}/reset-password/${raw}`,
        );
      } catch {}
    }
    res.json({
      success: true,
      message: "If the account exists, reset instructions were sent",
    });
  } catch (e) {
    next(e);
  }
};
exports.reset = async (req, res, next) => {
  try {
    const hashed = crypto
      .createHash("sha256")
      .update(req.params.token)
      .digest("hex");
    const user = await User.findOne({
      resetPasswordToken: hashed,
      resetPasswordExpires: { $gt: Date.now() },
    });
    if (!user) throw new ApiError(400, "Reset token is invalid or expired");
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();
    res.json({ success: true, message: "Password updated" });
  } catch (e) {
    next(e);
  }
};
