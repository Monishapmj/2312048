import express from "express";
import {
  getNotifications,
  getPriorityNotifications,
  updateNotificationReadStatus,
} from "../controllers/notificationController.js";

const router = express.Router();

router.get("/priority", getPriorityNotifications);

router.patch("/:id", updateNotificationReadStatus);

router.get("/", getNotifications);

export default router;
