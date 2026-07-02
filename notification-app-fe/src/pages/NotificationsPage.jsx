import React, { useState } from "react";
import {
  Alert,
  AppBar,
  Box,
  CircularProgress,
  Divider,
  IconButton,
  Pagination,
  Stack,
  Tab,
  Tabs,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

import { NotificationCard } from "../components/NotificationCard";
import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";
import { Log } from "../utils/logger";

export function NotificationsPage() {
  const [view, setView] = useState("all");
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const limit = 5;

  const { notifications, totalPages, loading, error, markAsRead } = useNotifications({
    page,
    filter,
    view,
    limit,
  });

  const unreadCount = notifications
    ? notifications.filter((n) => n.read === false || n.isRead === false).length
    : 0;

  const handleTabChange = (event, newViewValue) => {
    setView(newViewValue);
    setPage(1);
    setFilter("All");
    Log("frontend", "info", "NotificationsPage", `Switched tab view to: ${newViewValue}`);
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setPage(1);
    Log("frontend", "info", "NotificationsPage", `Filter altered to: ${newFilter}`);
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
    Log("frontend", "info", "NotificationsPage", `Page navigated to: ${newPage}`);
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8f9fa", pb: 6 }}>
      <AppBar position="static" sx={{ mb: 4, bgcolor: "#1976d2" }}>
        <Toolbar sx={{ flexWrap: "wrap", justifyContent: "space-between" }}>
          <Stack direction="row" sx={{ alignItems: "center" }}>
            <IconButton size="large" edge="start" color="inherit" aria-label="menu" sx={{ mr: 1 }}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ fontWeight: 700, mr: 3 }}>
              Notification Center
            </Typography>
          </Stack>

          <Tabs
            value={view}
            onChange={handleTabChange}
            textColor="inherit"
            indicatorColor="secondary"
            sx={{
              "& .MuiTabs-indicator": { backgroundColor: "#ffc107", height: 3 },
              flexGrow: 1,
            }}
          >
            <Tab value="all" label="All Notifications" sx={{ textTransform: "none", fontWeight: 600 }} />
            <Tab value="priority" label="Priority Notifications" sx={{ textTransform: "none", fontWeight: 600 }} />
          </Tabs>


        </Toolbar>
      </AppBar>

      <Box sx={{ maxWidth: 720, mx: "auto", px: 2 }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 3 }}>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            {view === "priority" ? "Priority High-Rank Notifications" : "All Notifications"}
          </Typography>
          <ChipCount count={notifications.length} />
        </Stack>

        <Divider sx={{ mb: 3 }} />

        {view === "all" && (
          <Box sx={{ marginBottom: 3 }}>
            <NotificationFilter value={filter} onChange={handleFilterChange} />
          </Box>
        )}

        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress size={50} />
          </Box>
        )}

        {!loading && error && (
          <Alert severity="error" sx={{ borderRadius: "8px", mb: 2 }}>
            Failed to load notifications: {error}
          </Alert>
        )}

        {!loading && !error && notifications.length === 0 && (
          <Alert severity="info" sx={{ borderRadius: "8px" }}>
            No notifications available. Check back later!
          </Alert>
        )}

        {!loading && !error && notifications.length > 0 && (
          <Stack spacing={2}>
            {notifications.map((notif) => (
              <NotificationCard
                key={notif.id || Math.random()}
                notification={notif}
                onMarkAsRead={markAsRead}
              />
            ))}
          </Stack>
        )}

        {view === "all" && !loading && totalPages > 1 && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={handlePageChange}
              color="primary"
              shape="rounded"
              size="medium"
            />
          </Box>
        )}
      </Box>
    </Box>
  );
}

function ChipCount({ count }) {
  if (count === 0) return null;
  return (
    <Box
      sx={{
        bgcolor: "#e0e0e0",
        color: "#616161",
        px: 1.5,
        py: 0.25,
        borderRadius: 3,
        fontSize: "0.85rem",
        fontWeight: 600,
      }}
    >
      {count}
    </Box>
  );
}
