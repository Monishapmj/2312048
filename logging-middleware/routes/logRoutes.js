import express from "express";
import { createLog } from "../controllers/logController.js";

const router = express.Router();

router.post("/logs", createLog);
router.post("/evaluation-service/logs", createLog);

export default router;
