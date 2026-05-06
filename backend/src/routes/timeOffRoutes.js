const express = require("express");
const auth = require("../middleware/authMiddleware");
const requireRole = require("../middleware/requireRole");

const validate = require("../middleware/validate");
const { createTimeOffValidator } = require("../validators/timeOffValidators");
const { updateStatusValidator } = require("../validators/timeOffStatusValidators");

const {
  createRequest,
  listMyRequests,
  listAllRequests,
  updateStatus,
} = require("../controllers/timeOffController");

const router = express.Router();

// employee actions
router.post("/", auth, createTimeOffValidator, validate, createRequest);
router.get("/mine", auth, listMyRequests);

// manager/admin actions
router.get("/", auth, requireRole("admin", "manager"), listAllRequests);

router.put(
  "/:id/status",
  auth,
  requireRole("admin", "manager"),
  updateStatusValidator,
  validate,
  updateStatus
);

module.exports = router;