const r = require("express").Router(),
  c = require("../controllers/companyController"),
  auth = require("../middleware/authMiddleware"),
  role = require("../middleware/roleMiddleware");
r.get("/", c.list);
r.get("/:id", c.get);
r.post("/", auth, role("recruiter", "admin"), c.create);
r.patch("/:id", auth, role("recruiter", "admin"), c.update);
r.delete("/:id", auth, role("recruiter", "admin"), c.remove);
module.exports = r;
