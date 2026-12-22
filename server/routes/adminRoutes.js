const r = require("express").Router(),
  c = require("../controllers/adminController"),
  auth = require("../middleware/authMiddleware"),
  role = require("../middleware/roleMiddleware");
r.use(auth, role("admin"));
r.get("/dashboard", c.dashboard);
r.get("/users", c.users);
r.patch("/users/:id/status", c.updateUserStatus);
r.get("/jobs", c.jobs);
r.delete("/jobs/:id", c.removeJob);
r.get("/reports", c.reports);
module.exports = r;
