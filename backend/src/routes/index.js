import { Router } from "express";
import installRouter from "./install.routes.js";
import authRoutes from "./auth.routes.js";
import residentRoutes from "./resident.routes.js";
import vehicleRoutes from "./vehicle.routes.js";
import paymentRoutes from "./payment.routes.js";


const router = Router();

router.use(installRouter);
router.use("/auth", authRoutes);
router.use(residentRoutes);
router.use(vehicleRoutes);
router.use(paymentRoutes);

export default router;
