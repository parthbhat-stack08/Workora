const r = require("express").Router(),
  c = require("../controllers/jobController"),
  auth = require("../middleware/authMiddleware"),
  role = require("../middleware/roleMiddleware"),
  validate = require("../validators/jobValidator");
r.get("/", c.list);
r.get("/featured", c.featured);
r.get("/:id", c.get);
r.post("/", auth, role("recruiter", "admin"), validate, c.create);
r.put("/:id", auth, role("recruiter", "admin"), c.update);
r.delete("/:id", auth, role("recruiter", "admin"), c.remove);
module.exports = r;
