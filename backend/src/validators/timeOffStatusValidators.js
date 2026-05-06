const { body } = require("express-validator");

exports.updateStatusValidator = [
  body("status")
    .exists().withMessage("status is required")
    .isIn(["approved", "denied"])
    .withMessage("status must be approved or denied"),
  body("managerNote")
    .optional()
    .isString().withMessage("managerNote must be a string")
    .isLength({ max: 300 }).withMessage("managerNote max length is 300"),
];