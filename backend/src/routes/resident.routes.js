import { Router } from "express";

import { authn } from "../middlewares/authn.js";
import { authz } from "../middlewares/authz.js";
import { validator } from "../middlewares/validator.middleware.js";

import {
  createResidentValidator,
  updateResidentValidator,
  residentIdValidator,
} from "../validations/resident.validation.js";

import {
  getAllResidentsController,
  getResidentByIdController,
  createResidentController,
  updateResidentByIdController,
  deleteResidentByIdController,
} from "../controllers/resident.controllers.js";

const router = Router();

router.get(
  "/residents",
  authn,
  authz("admin", "manager", "security", "cashier"),
  getAllResidentsController,
);

router.get(
  "/residents/:resident_id",
  authn,
  authz("admin", "manager", "security", "cashier"),
  residentIdValidator,
  validator,
  getResidentByIdController,
);

router.post(
  "/residents",
  authn,
  authz("admin", "manager"),
  createResidentValidator,
  validator,
  createResidentController,
);

router.patch(
  "/residents/:resident_id",
  authn,
  authz("admin", "manager"),
  residentIdValidator,
  updateResidentValidator,
  validator,
  updateResidentByIdController,
);

router.delete(
  "/residents/:resident_id",
  authn,
  authz("admin"),
  residentIdValidator,
  validator,
  deleteResidentByIdController,
);

export default router;
