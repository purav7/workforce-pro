const { body } = require("express-validator");

exports.createTimeOffValidator = [
  body("startDate")
    .exists().withMessage("startDate is required")
    .isISO8601().withMessage("startDate must be a valid date (YYYY-MM-DD)"),
  body("endDate")
    .exists().withMessage("endDate is required")
    .isISO8601().withMessage("endDate must be a valid date (YYYY-MM-DD)")
    .custom((endDate, { req }) => {
      const startDate = req.body.startDate;
      if (startDate && endDate < startDate) {
        throw new Error("endDate must be the same or after startDate");
      }
      return true;
    }),
  body("reason")
    .optional()
    .isString().withMessage("reason must be a string")
    .isLength({ max: 200 }).withMessage("reason max length is 200"),
];