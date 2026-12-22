const r = require("express").Router(),
  c = require("../controllers/authController"),
  v = require("../validators/authValidator"),
  auth = require("../middleware/authMiddleware");
r.post("/register", v.register, c.register);
r.post("/login", v.login, c.login);
r.post("/logout", c.logout);
r.get("/me", auth, c.me);
r.post("/forgot-password", v.email, c.forgot);
r.post(
  "/reset-password/:token",
  (req, res, next) =>
    req.body?.password?.length >= 8
      ? next()
      : next(
          Object.assign(new Error("Password must be at least 8 characters"), {
            statusCode: 400,
          }),
        ),
  c.reset,
);
module.exports = r;
