import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import equipmentRoutes from "./routes/equipment.js";
import personnelRoutes from "./routes/personnel.js";
import allocationRoutes from "./routes/allocations.js";
import maintenanceRoutes from "./routes/maintenance.js";

dotenv.config();
const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.get("/api/health", (_req, res) => res.json({ status: "ok", project: "Army Weapons Management System" }));
app.use("/api/auth", authRoutes);
app.use("/api/equipment", equipmentRoutes);
app.use("/api/personnel", personnelRoutes);
app.use("/api/allocations", allocationRoutes);
app.use("/api/maintenance", maintenanceRoutes);

const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(port, () => console.log(`API running on ${port}`)))
  .catch(err => { console.error("Database connection failed:", err.message); process.exit(1); });
