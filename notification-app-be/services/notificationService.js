import { sortNotifications } from "../utils/priorityHelper.js";

const EVALUATION_API_BASE = "http://4.224.186.213/evaluation-service/notifications";

export async function getNotificationsFromAPI({ page, limit, notificationType, authHeader }) {
  const queryParams = new URLSearchParams();
  queryParams.append("page", page);
  queryParams.append("limit", limit);

  if (notificationType && notificationType.toLowerCase() !== "all") {
    queryParams.append("notification_type", notificationType);
    queryParams.append("type", notificationType);
    queryParams.append("category", notificationType);
  }

  const url = `${EVALUATION_API_BASE}?${queryParams.toString()}`;
  const headers = { "Content-Type": "application/json" };

  if (authHeader) {
    headers["Authorization"] = authHeader;
  }

  const response = await fetch(url, { method: "GET", headers });
  if (!response.ok) {
    throw new Error(`Upstream evaluation service API returned status: ${response.status}`);
  }

  return await response.json();
}

export async function getPriorityNotificationsFromAPI({ authHeader }) {
  const url = EVALUATION_API_BASE;
  const headers = { "Content-Type": "application/json" };

  if (authHeader) {
    headers["Authorization"] = authHeader;
  }

  const response = await fetch(url, { method: "GET", headers });
  if (!response.ok) {
    throw new Error(`Upstream evaluation service API returned status: ${response.status}`);
  }

  const data = await response.json();
  const rawList = data.notifications || data || [];

  const sorted = sortNotifications(rawList);
  return sorted.slice(0, 10);
}

export async function markNotificationAsRead(id, isRead, authHeader) {
  const url = `${EVALUATION_API_BASE}/${id}`;
  const headers = { "Content-Type": "application/json" };

  if (authHeader) {
    headers["Authorization"] = authHeader;
  }

  const response = await fetch(url, {
    method: "PATCH",
    headers,
    body: JSON.stringify({ isRead }),
  });

  if (!response.ok) {
    throw new Error(`Upstream evaluation service API PATCH returned status: ${response.status}`);
  }

  return await response.json();
}
