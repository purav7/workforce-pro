const express = require("express");
const cors = require("cors");

const sequelize = require("./config/database");

const authRoutes = require("./routes/authRoutes");
const meRoutes = require("./routes/meRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const timeOffRoutes = require("./routes/timeOffRoutes");
const errorHandler = require("./middleware/errorHandler");
// Load models once (so Sequelize knows about them before sync)
require("./models/User");
require("./models/Employee");
require("./models/TimeOffRequest");

const app = express();

// Middleware first
app.use(cors());
app.use(express.json());

// Health first (simple + always available)
app.get("/health", (req, res) => {
  res.json({ ok: true, message: "Backend is running" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api", meRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/timeoff", timeOffRoutes);
app.use(errorHandler);
// DB connect + sync
sequelize
  .authenticate()
  .then(() => console.log("✅ Database connected"))
  .catch((err) => console.error("❌ Database connection error:", err.message));

sequelize
  .sync({ alter: true })
  .then(() => console.log("🗄️ Database synced"))
  .catch((err) => console.error("❌ Sync error:", err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});