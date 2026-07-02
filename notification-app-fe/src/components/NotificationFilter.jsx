import React from "react";
import { ToggleButton, ToggleButtonGroup } from "@mui/material";

const filters = ["All", "Placement", "Result", "Event"];

export function NotificationFilter({ value, onChange }) {
  const handleAlignment = (event, newAlignment) => {
    if (newAlignment !== null && onChange) {
      onChange(newAlignment);
    }
  };

  return (
    <ToggleButtonGroup
      value={value || "All"}
      exclusive
      onChange={handleAlignment}
      size="medium"
      sx={{
        flexWrap: "wrap",
        gap: 1,
        border: "none",
        "& .MuiToggleButtonGroup-grouped": {
          border: "1px solid #e0e0e0",
          borderRadius: "20px !important",
          mx: 0.5,
          "&.Mui-selected": {
            backgroundColor: "#1976d2",
            color: "#ffffff",
            "&:hover": {
              backgroundColor: "#115293",
            },
          },
        },
      }}
    >
      {filters.map((type) => (
        <ToggleButton
          key={type}
          value={type}
          sx={{
            textTransform: "none",
            px: 3,
            py: 0.75,
            fontWeight: 500,
            borderRadius: "20px",
          }}
        >
          {type}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}