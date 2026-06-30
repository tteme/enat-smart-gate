import { Router } from "express";

import { authn } from "../middlewares/authn.js";
import { authz } from "../middlewares/authz.js";
import { validator } from "../middlewares/validator.middleware.js";

import {
  createPaymentValidator,
  updatePaymentValidator,
  paymentIdValidator,
} from "../validations/payment.validations.js";

import {
  getAllPaymentsController,
  getPaymentByIdController,
  createPaymentController,
  updatePaymentByIdController,
  deletePaymentByIdController,
} from "../controllers/payment.controllers.js";

const router = Router();

// Get all payments
router.get(
  "/payments",
  authn,
  authz("admin", "manager", "cashier"),
  getAllPaymentsController,
);

// Get payment by ID
router.get(
  "/payments/:payment_id",
  authn,
  authz("admin", "manager", "cashier"),
  paymentIdValidator,
  validator,
  getPaymentByIdController,
);

// Create payment(s)
router.post(
  "/payments",
  authn,
  authz("admin", "manager", "cashier"),
  createPaymentValidator,
  validator,
  createPaymentController,
);

// Update payment
router.patch(
  "/payments/:payment_id",
  authn,
  authz("admin", "manager", "cashier"),
  paymentIdValidator,
  updatePaymentValidator,
  validator,
  updatePaymentByIdController,
);

// Delete payment
router.delete(
  "/payments/:payment_id",
  authn,
  authz("admin"),
  paymentIdValidator,
  validator,
  deletePaymentByIdController,
);

export default router;
