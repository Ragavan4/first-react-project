import React from "react";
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
export default function Home() {



  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.clear();
    navigate("/");
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box",
          bgcolor: "#1a237e",
          color: "white",
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" fontWeight="bold">
          Home
        </Typography>
      </Box>

      <Divider sx={{ bgcolor: "rgba(15, 215, 250, 0.39)" }} />

      <List>
        <ListItem button>
        <ListItemText sx={{ mr: 4 }} primary="First" />
        </ListItem>

        <ListItem button> 
        <ListItemText primary="Second"
          sx={{ mr: 4}}  />
        </ListItem>

        <ListItem button>
          
        <ListItemText sx={{ mr: 4 }} primary="Third" />
        </ListItem>

        <ListItem button>
        <ListItemText sx={{ mr: 4 }} primary="Fourth" />
        </ListItem>
        
        <ListItem button onClick={handleLogout}>
        <ListItemText sx={{ mr: 4 }} primary="Back" />
        </ListItem>


         
      
      </List>
    </Drawer>
  );
}
