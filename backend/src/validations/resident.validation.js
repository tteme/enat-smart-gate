import { body, param } from "express-validator";

export const createResidentValidator = [
  body("full_name")
    .trim()
    .notEmpty()
    .withMessage("Full name is required.")
    .isLength({ min: 3, max: 100 })
    .withMessage("Full name must be between 3 and 100 characters."),

  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required.")
    .isLength({ min: 10, max: 20 })
    .withMessage("Phone number must be between 10 and 20 characters."),

  body("email").optional().isEmail().withMessage("Invalid email address."),

  body("house_number")
    .trim()
    .notEmpty()
    .withMessage("House number is required.")
    .isLength({ max: 20 })
    .withMessage("House number cannot exceed 20 characters."),

  body("status")
    .optional()
    .isIn(["active", "inactive", "blocked"])
    .withMessage("Status must be active, inactive, or blocked."),
];

export const updateResidentValidator = [
  body("full_name")
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage("Full name must be between 3 and 100 characters."),

  body("phone")
    .optional()
    .trim()
    .isLength({ min: 10, max: 20 })
    .withMessage("Phone number must be between 10 and 20 characters."),

  body("email").optional().isEmail().withMessage("Invalid email address."),

  body("house_number")
    .optional()
    .trim()
    .isLength({ max: 20 })
    .withMessage("House number cannot exceed 20 characters."),

  body("status")
    .optional()
    .isIn(["active", "inactive", "blocked"])
    .withMessage("Status must be active, inactive, or blocked."),
];

export const residentIdValidator = [
  param("resident_id")
    .isInt({ min: 1 })
    .withMessage("Resident ID must be a positive integer."),
];