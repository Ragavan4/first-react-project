import React, { useState } from "react";
import {
  Drawer,
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import UserList from "./UserList";
import FeedbackList from "./FeedbackList"; 

const drawerWidth = 240;

export default function Home() {
  const navigate = useNavigate();
  const [selectedPage, setSelectedPage] = useState("dashboard");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <Box sx={{ display: "flex", height: "100vh", width: "100vw" }}>
      
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            bgcolor: "#012627ff",
            color: "white",
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" fontWeight="bold">
            Dashboard
          </Typography>
        </Box>

        <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)" }} />

        <List>
          <ListItem button onClick={() => setSelectedPage("userlist")}>
            <ListItemText primary="User List" />
          </ListItem>

          <ListItem button onClick={() => setSelectedPage("feedbacklist")}>
            <ListItemText primary="Feedback List" />
          </ListItem>

          <ListItem button onClick={handleLogout}>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          height: "100vh",
          bgcolor: "#ffffffff",
          overflowY: "auto",
          p: 3,
        }}
      >
        {selectedPage === "userlist" && <UserList />}
        {selectedPage === "feedbacklist" && <FeedbackList />}
        {selectedPage === "dashboard" && (
          <Box
            sx={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography variant="h5">Welcome to Dashboard!</Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
