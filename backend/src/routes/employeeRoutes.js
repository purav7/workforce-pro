const express = require("express");
const auth = require("../middleware/authMiddleware");
const requireRole = require("../middleware/requireRole");
const {
  createEmployee,
  listEmployees,
  getEmployee,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");

const router = express.Router();

// anyone logged in can view
router.get("/", auth, listEmployees);
router.get("/:id", auth, getEmployee);

// only admin/manager can modify
router.post("/", auth, requireRole("admin", "manager"), createEmployee);
router.put("/:id", auth, requireRole("admin", "manager"), updateEmployee);
router.delete("/:id", auth, requireRole("admin", "manager"), deleteEmployee);

module.exports = router;