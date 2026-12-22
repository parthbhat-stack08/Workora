const r = require("express").Router(),
  c = require("../controllers/userController"),
  auth = require("../middleware/authMiddleware"),
  role = require("../middleware/roleMiddleware");
r.get("/me", auth, c.profile);
r.patch("/me", auth, c.update);
r.get("/", auth, role("admin"), c.list);
r.patch("/:id/status", auth, role("admin"), c.updateStatus);
module.exports = r;
