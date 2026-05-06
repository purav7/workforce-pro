const express = require("express");
const auth = require("../middleware/authMiddleware");
const User = require("../models/User");

const router = express.Router();

router.get("/me", auth, async (req, res) => {
  const user = await User.findByPk(req.user.id, {
    attributes: ["id", "name", "email", "role", "createdAt"],
  });

  return res.json({ ok: true, user });
});

module.exports = router;