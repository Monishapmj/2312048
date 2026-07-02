import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import notificationRoutes from "./routes/notificationRoutes.js";
import { Log } from "./utils/logger.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());

app.use("/notifications", notificationRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "healthy", service: "notification-backend" });
});

app.listen(PORT, () => {
  console.log(`[Server] Notification Backend is running on http://localhost:${PORT}`);
  Log("backend", "info", "Server", `Notification Backend started on port ${PORT}`);
});
