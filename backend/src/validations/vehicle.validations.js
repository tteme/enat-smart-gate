import { body, param } from "express-validator";

// Create Vehicle Validation
export const createVehicleValidator = [
  body("resident_id")
    .notEmpty()
    .withMessage("Resident ID is required.")
    .isInt({ min: 1 })
    .withMessage("Resident ID must be a positive integer."),

  body("plate_number")
    .trim()
    .notEmpty()
    .withMessage("Plate number is required."),

  body("vehicle_model")
    .trim()
    .notEmpty()
    .withMessage("Vehicle model is required."),

  body("vehicle_color").optional().trim(),

  body("vehicle_type")
    .optional()
    .isIn(["car", "motorcycle", "truck", "other"])
    .withMessage("Vehicle type must be car, motorcycle, truck, or other."),

  body("rfid_tag").trim().notEmpty().withMessage("RFID tag is required."),
];

// Update Vehicle Validation
export const updateVehicleValidator = [
  body("resident_id")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Resident ID must be a positive integer."),

  body("plate_number").optional().trim(),

  body("vehicle_model").optional().trim(),

  body("vehicle_color").optional().trim(),

  body("vehicle_type")
    .optional()
    .isIn(["car", "motorcycle", "truck", "other"])
    .withMessage("Vehicle type must be car, motorcycle, truck, or other."),

  body("rfid_tag").optional().trim(),
];

// Vehicle ID Validation
export const vehicleIdValidator = [
  param("vehicle_id")
    .isInt({ min: 1 })
    .withMessage("Vehicle ID must be a positive integer."),
];
