import * as notificationService from "../services/notificationService.js";
import { Log } from "../utils/logger.js";

export async function getNotifications(req, res) {
  try {
    const authHeader = req.headers.authorization;
    
    const queryPage = parseInt(req.query.page, 10);
    const queryLimit = parseInt(req.query.limit, 10);
    
    if (req.query.page && (isNaN(queryPage) || queryPage < 1)) {
      await Log("backend", "error", "notificationController", "Invalid query parameter 'page' provided.");
      return res.status(400).json({ error: "Query parameter 'page' must be a positive integer." });
    }
    if (req.query.limit && (isNaN(queryLimit) || queryLimit < 1)) {
      await Log("backend", "error", "notificationController", "Invalid query parameter 'limit' provided.");
      return res.status(400).json({ error: "Query parameter 'limit' must be a positive integer." });
    }

    const page = isNaN(queryPage) ? 1 : queryPage;
    const limit = isNaN(queryLimit) ? 5 : queryLimit;
    
    const notificationType = req.query.notification_type || req.query.filter || req.query.type || req.query.category || "All";

    await Log(
      "backend",
      "info",
      "notificationController",
      `Fetching paginated notifications: page=${page}, limit=${limit}, type=${notificationType}`
    );

    const data = await notificationService.getNotificationsFromAPI({
      page,
      limit,
      notificationType,
      authHeader,
    });

    await Log(
      "backend",
      "info",
      "notificationController",
      "Successfully loaded notifications from evaluation service."
    );

    return res.status(200).json(data);
  } catch (error) {
    await Log(
      "backend",
      "error",
      "notificationController",
      `Failed to load notifications: ${error.message}`
    );
    
    return res.status(502).json({
      message: "Failed to fetch notifications from evaluation service.",
      error: error.message,
    });
  }
}

export async function getPriorityNotifications(req, res) {
  try {
    const authHeader = req.headers.authorization;

    await Log(
      "backend",
      "info",
      "notificationController",
      "Priority notifications requested from external service API."
    );

    const topPriorityNotifications = await notificationService.getPriorityNotificationsFromAPI({ authHeader });

    await Log(
      "backend",
      "info",
      "notificationController",
      `Priority notification list generated successfully. Returned top ${topPriorityNotifications.length} notifications.`
    );

    return res.status(200).json({
      notifications: topPriorityNotifications,
    });
  } catch (error) {
    await Log(
      "backend",
      "error",
      "notificationController",
      `Failed to load priority notifications: ${error.message}`
    );

    return res.status(502).json({
      message: "Failed to fetch priority notifications from external service.",
      error: error.message,
    });
  }
}

export async function updateNotificationReadStatus(req, res) {
  try {
    const { id } = req.params;
    const { isRead } = req.body;
    const authHeader = req.headers.authorization;

    if (isRead === undefined || typeof isRead !== "boolean") {
      await Log("backend", "error", "notificationController", "Invalid body parameter 'isRead' provided.");
      return res.status(400).json({ error: "Request body parameter 'isRead' must be a boolean." });
    }

    await Log(
      "backend",
      "info",
      "notificationController",
      `Patch request initiated: setting notification ${id} read status to ${isRead}`
    );

    const result = await notificationService.markNotificationAsRead(id, isRead, authHeader);

    await Log(
      "backend",
      "info",
      "notificationController",
      `Successfully marked notification ${id} read status as ${isRead}.`
    );

    return res.status(200).json(result);
  } catch (error) {
    await Log(
      "backend",
      "error",
      "notificationController",
      `Failed to update read status for notification ${id}: ${error.message}`
    );

    return res.status(502).json({
      message: "Failed to update notification read status on external service.",
      error: error.message,
    });
  }
}
