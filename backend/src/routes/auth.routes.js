import { Router } from "express";
import { authn } from "../middlewares/authn.js";
import { authz } from "../middlewares/authz.js";
import {
  registerController,
  loginController,
} from "../controllers/auth.controllers.js";

const router = Router();
router.post("/register", authn,authz("admin"),registerController);
router.post("/login", loginController);

export default router;
