import { BEARER_TOKEN } from "../utils/logger";

const BASE_URL = "http://localhost:3000/notifications";

function getHeaders() {
  const headers = {
    "Content-Type": "application/json",
  };
  if (BEARER_TOKEN) {
    headers["Authorization"] = `Bearer ${BEARER_TOKEN}`;
  }
  return headers;
}

export async function fetchNotifications({ page = 1, limit = 5, filter = "All" } = {}) {
  const params = new URLSearchParams();
  params.append("page", page);
  params.append("limit", limit);
  
  if (filter && filter !== "All") {
    params.append("notification_type", filter);
  }

  const url = `${BASE_URL}?${params.toString()}`;
  const response = await fetch(url, {
    method: "GET",
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error(`API response error (Status ${response.status})`);
  }

  return await response.json();
}

export async function fetchPriorityNotifications() {
  const url = `${BASE_URL}/priority`;
  const response = await fetch(url, {
    method: "GET",
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error(`API response error (Status ${response.status})`);
  }

  return await response.json();
}

export async function patchNotificationRead(id, isRead) {
  const url = `${BASE_URL}/${id}`;
  const response = await fetch(url, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify({ isRead }),
  });

  if (!response.ok) {
    throw new Error(`API response error (Status ${response.status})`);
  }

  return await response.json();
}
