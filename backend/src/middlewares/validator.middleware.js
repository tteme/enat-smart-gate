import { validationResult } from "express-validator";

export const validator = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: "Bad Request",
      message: "Validation failed.",
      errors: errors.array(),
    });
  }

  next();
};
