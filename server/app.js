const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const app = express();
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));
for (const [path, file] of [
  ["auth", "authRoutes"],
  ["users", "userRoutes"],
  ["jobs", "jobRoutes"],
  ["applications", "applicationRoutes"],
  ["companies", "companyRoutes"],
  ["admin", "adminRoutes"],
])
  app.use("/api/" + path, require("./routes/" + file));
app.get("/api/health", (req, res) =>
  res.json({ success: true, message: "Workora API is running" }),
);
app.use((req, res) =>
  res.status(404).json({ success: false, message: "Route not found" }),
);
app.use(require("./middleware/errorMiddleware"));
module.exports = app;
