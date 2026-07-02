import React from "react";
import { Card, CardContent, Typography, Chip, Box, Stack, Button } from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import AssessmentIcon from "@mui/icons-material/Assessment";
import EventIcon from "@mui/icons-material/Event";
import NotificationsIcon from "@mui/icons-material/Notifications";
import DoneIcon from "@mui/icons-material/Done";

export function NotificationCard({ notification, onMarkAsRead }) {
  const idVal = notification?.ID || notification?.id;
  const typeVal = notification?.Type || notification?.type;
  const messageVal = notification?.Message || notification?.message;
  
  const rawDate = notification?.Timestamp || notification?.timestamp || notification?.createdAt || notification?.date;
  const readStatus = notification?.read || notification?.isRead || notification?.Read || notification?.IsRead;
  const isUnread = readStatus === false;

  const getTypeConfig = (notiType) => {
    switch (notiType?.toLowerCase()) {
      case "placement":
        return { icon: <WorkIcon fontSize="small" />, color: "#1976d2", label: "Placement" };
      case "result":
        return { icon: <AssessmentIcon fontSize="small" />, color: "#2e7d32", label: "Result" };
      case "event":
        return { icon: <EventIcon fontSize="small" />, color: "#9c27b0", label: "Event" };
      default:
        return { icon: <NotificationsIcon fontSize="small" />, color: "#757575", label: notiType || "Notification" };
    }
  };

  const config = getTypeConfig(typeVal);

  const formattedDate = rawDate
    ? new Date(rawDate).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
    : "";

  return (
    <Card
      variant="outlined"
      sx={{
        borderLeft: `5px solid ${config.color}`,
        borderRadius: "8px",
        backgroundColor: isUnread ? "#f4f8fb" : "#ffffff",
        boxShadow: "0px 2px 4px rgba(0,0,0,0.05)",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
        },
      }}
    >
      <CardContent sx={{ "&:last-child": { pb: 2 } }}>
        <Stack spacing={1.5}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 1 }}>
            <Typography variant="subtitle1" fontWeight={700} color="text.primary">
              {typeVal || "Notification"}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              {isUnread && (
                <Chip
                  label="New"
                  color="error"
                  size="small"
                  sx={{ height: 20, fontSize: "0.7rem", fontWeight: "bold" }}
                />
              )}
              <Chip
                icon={config.icon}
                label={config.label}
                size="small"
                sx={{
                  backgroundColor: `${config.color}15`,
                  color: config.color,
                  fontWeight: 600,
                  "& .MuiChip-icon": { color: config.color },
                }}
              />
            </Stack>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: "pre-line" }}>
            {messageVal || "No message content."}
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1, pt: 0.5 }}>
            <Box>
              {isUnread && onMarkAsRead && (
                <Button
                  size="small"
                  variant="outlined"
                  color="primary"
                  startIcon={<DoneIcon fontSize="small" />}
                  onClick={() => onMarkAsRead(idVal)}
                  sx={{ textTransform: "none", borderRadius: "15px", px: 2 }}
                >
                  Mark as Read
                </Button>
              )}
            </Box>
            {formattedDate && (
              <Typography variant="caption" color="text.disabled">
                {formattedDate}
              </Typography>
            )}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
