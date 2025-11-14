import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Box,
  IconButton,
  Tooltip,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === "/" || location.pathname === "/registration") {
    return null;
  }

  const user = JSON.parse(localStorage.getItem("user"));
  const firstLetter =
    user?.name?.[0]?.toUpperCase() ||
    user?.email?.[0]?.toUpperCase() ||
    "?";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <AppBar  sx={{ bgcolor: "#344d3aff" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Tooltip title="Logout">
            <IconButton onClick={handleLogout}>
              <Avatar sx={{ bgcolor: "#515277ff" }}>{firstLetter}</Avatar>
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
