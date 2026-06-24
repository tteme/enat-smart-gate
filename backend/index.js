// Load environment variables FIRST
import dotenv from "dotenv";
dotenv.config();

// Imports
import express from "express";
import cors from "cors";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import routes from "./src/routes/index.js";

const app = express();

// Resolve __dirname in ESM
const __filename = fileURLToPath(import.meta.url);

const __dirname = dirname(__filename);
// Application configuration
app.set("PORT", process.env.PORT || 3030);
app.set("static-path", join(__dirname, "assets"));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Static files
app.use("/api/assets", express.static(app.get("static-path")));

// Routes
app.use("/api", routes);

// Start server
app.listen(app.get("PORT"), (err) => {
  if (err) {
    console.error("Failed to start the server:", err);
    process.exit(1);
  }

  console.log(`🚀 Server is listening at http://localhost:${app.get("PORT")}`);
});
