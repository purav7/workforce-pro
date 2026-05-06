const { validationResult } = require("express-validator");

module.exports = function validate(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const firstErrorByField = {};
  for (const err of result.array()) {
    if (!firstErrorByField[err.path]) {
      firstErrorByField[err.path] = err.msg;
    }
  }

  return res.status(400).json({
    ok: false,
    message: "Validation failed",
    errors: Object.entries(firstErrorByField).map(([field, msg]) => ({ field, msg })),
  });
};