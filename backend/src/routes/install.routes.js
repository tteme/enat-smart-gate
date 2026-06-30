// Import express module
import { Router } from "express";
// Import the install controller
import { installController } from "../controllers/install.controllers.js";

// Import the router module
const router = Router();
// Create a get request handler for the install route
router.get("/install", installController);
// Export the router
export default router;
