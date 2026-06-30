import { body, param } from "express-validator";

// Create payment validation
export const createPaymentValidator = [
  body("resident_id")
    .notEmpty()
    .withMessage("Resident ID is required.")
    .isInt({ min: 1 })
    .withMessage("Resident ID must be a positive integer."),

  body("months")
    .notEmpty()
    .withMessage("Number of months is required.")
    .isInt({ min: 1, max: 12 })
    .withMessage("Months must be between 1 and 12."),

  body("payment_method")
    .notEmpty()
    .withMessage("Payment method is required.")
    .isIn(["cash", "telebirr", "bank", "card"])
    .withMessage("Payment method must be cash, telebirr, bank, or card."),
];

// Payment ID validation
export const paymentIdValidator = [
  param("payment_id")
    .isInt({ min: 1 })
    .withMessage("Payment ID must be a positive integer."),
];

// Update payment validation
export const updatePaymentValidator = [
  body("status")
    .optional()
    .isIn(["paid", "pending", "overdue"])
    .withMessage("Status must be paid, pending, or overdue."),

  body("payment_method")
    .optional()
    .isIn(["cash", "telebirr", "bank", "card"])
    .withMessage("Payment method must be cash, telebirr, bank, or card."),
];
