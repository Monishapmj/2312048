import { useState, useEffect } from "react";
import {
  fetchNotifications,
  fetchPriorityNotifications,
  patchNotificationRead,
} from "../api/notifications";
import { Log } from "../utils/logger";

export function useNotifications({ page = 1, filter = "All", view = "all", limit = 5 } = {}) {
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      setLoading(true);
      setError(null);

      const requestMsg = view === "priority"
        ? "Priority notifications requested from local backend."
        : `Notifications requested for page ${page} with filter ${filter}`;
      
      Log("frontend", "info", "useNotifications", requestMsg);

      try {
        let data;
        if (view === "priority") {
          data = await fetchPriorityNotifications();
        } else {
          data = await fetchNotifications({ page, limit, filter });
        }

        if (!isMounted) return;

        const list = data.notifications ?? data ?? [];
        const totalCount = data.total ?? list.length;
        const computedPages = data.totalPages ?? (view === "priority" ? 1 : Math.ceil(totalCount / limit));

        setNotifications(list);
        setTotal(totalCount);
        setTotalPages(computedPages);
        setLoading(false);

        if (list.length === 0) {
          Log(
            "frontend",
            "info",
            "useNotifications",
            `Notifications loaded successfully but list is empty (view: ${view})`
          );
        } else {
          Log(
            "frontend",
            "info",
            "useNotifications",
            `Notifications loaded successfully. Count: ${list.length} (view: ${view})`
          );
        }
      } catch (err) {
        if (!isMounted) return;

        const errMsg = err.message || "Failed to load notifications";
        setError(errMsg);
        setLoading(false);
        setNotifications([]);
        setTotal(0);
        setTotalPages(0);

        Log("frontend", "error", "useNotifications", `API request failed: ${errMsg}`);
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, [page, filter, view, limit]);

  const markAsRead = async (id) => {
    try {
      setNotifications((prev) =>
        prev.map((notif) => (notif.id === id ? { ...notif, read: true, isRead: true } : notif))
      );
      
      await patchNotificationRead(id, true);
    } catch (err) {
      setNotifications((prev) =>
        prev.map((notif) => (notif.id === id ? { ...notif, read: false, isRead: false } : notif))
      );
      setError("Failed to mark notification as read.");
      Log("frontend", "error", "useNotifications", `Failed to mark notification ${id} as read: ${err.message}`);
    }
  };

  return { notifications, total, totalPages, loading, error, markAsRead };
}
