import express from "express";
import cors from "cors";
import logRoutes from "./routes/logRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

app.use(express.json());

app.use("/", logRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "healthy", service: "logging-middleware" });
});

app.listen(PORT, () => {
  console.log(`[Logging Server] Logging service is running on http://localhost:${PORT}`);
});
