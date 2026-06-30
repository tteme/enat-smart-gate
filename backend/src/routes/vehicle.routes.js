import { Router } from "express";

import { authn } from "../middlewares/authn.js";
import { authz } from "../middlewares/authz.js";
import { validator } from "../middlewares/validator.middleware.js";

import {
  createVehicleValidator,
  updateVehicleValidator,
  vehicleIdValidator,
} from "../validations/vehicle.validations.js";

import {
  getAllVehiclesController,
  getVehicleByIdController,
  createVehicleController,
  updateVehicleByIdController,
  deleteVehicleByIdController,
} from "../controllers/vehicle.controllers.js";

const router = Router();

// Get all vehicles
router.get(
  "/vehicles",
  authn,
  authz("admin", "manager", "security", "cashier"),
  getAllVehiclesController,
);

// Get vehicle by ID
router.get(
  "/vehicles/:vehicle_id",
  authn,
  authz("admin", "manager", "security", "cashier"),
  vehicleIdValidator,
  validator,
  getVehicleByIdController,
);

// Create vehicle
router.post(
  "/vehicles",
  authn,
  authz("admin", "manager"),
  createVehicleValidator,
  validator,
  createVehicleController,
);

// Update vehicle
router.patch(
  "/vehicles/:vehicle_id",
  authn,
  authz("admin", "manager"),
  vehicleIdValidator,
  updateVehicleValidator,
  validator,
  updateVehicleByIdController,
);

// Delete vehicle
router.delete(
  "/vehicles/:vehicle_id",
  authn,
  authz("admin"),
  vehicleIdValidator,
  validator,
  deleteVehicleByIdController,
);

export default router;
