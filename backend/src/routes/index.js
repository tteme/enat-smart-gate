// Import the express module
import { Router } from "express";
// Import the install router
import installRouter from "./install.route.js";
import authRoutes from "./auth.routes.js";
import residentRoutes from "./resident.routes.js";

// Import the router module
const router = Router();
router.use(installRouter);
router.use("/auth", authRoutes);
router.use(residentRoutes);

export default router;