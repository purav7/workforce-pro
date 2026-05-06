const TimeOffRequest = require("../models/TimeOffRequest");

// Employee creates request (status defaults to pending)
exports.createRequest = async (req, res) => {
  try {
    const { startDate, endDate, reason } = req.body;

    // ✅ Validation is now handled by express-validator in the route:
    // - startDate required + valid date
    // - endDate required + valid date
    // - endDate >= startDate
    // So we do NOT manually check those here anymore.

    const request = await TimeOffRequest.create({
      userId: req.user.id,
      startDate,
      endDate,
      reason: reason || null,
    });

    return res.status(201).json({ ok: true, request });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

// Employee: list own requests
exports.listMyRequests = async (req, res) => {
  try {
    const requests = await TimeOffRequest.findAll({
      where: { userId: req.user.id },
      order: [["createdAt", "DESC"]],
    });

    return res.json({ ok: true, requests });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

// Admin/Manager: list all requests
exports.listAllRequests = async (req, res) => {
  try {
    const requests = await TimeOffRequest.findAll({
      order: [["createdAt", "DESC"]],
    });

    return res.json({ ok: true, requests });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

// Admin/Manager: approve/deny
exports.updateStatus = async (req, res) => {
  try {
    const { status, managerNote } = req.body;

    if (!["approved", "denied"].includes(status)) {
      return res.status(400).json({
        ok: false,
        message: "status must be approved or denied",
      });
    }

    const request = await TimeOffRequest.findByPk(req.params.id);
    if (!request) {
      return res.status(404).json({ ok: false, message: "Request not found" });
    }

    if (request.status !== "pending") {
      return res
        .status(409)
        .json({ ok: false, message: "Request already processed" });
    }

    request.status = status;
    request.managerNote = managerNote || null;
    await request.save();

    return res.json({ ok: true, request });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};