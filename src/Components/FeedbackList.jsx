import React, { useEffect, useState } from "react";
import {
  Box, Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Button, Rating, Tooltip, Dialog, DialogTitle, DialogContent, IconButton, TextField,
  Snackbar, Alert
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import { getAllFeedbacks, submitFeedback } from "./Api";

export default function FeedbackList() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [open, setOpen] = useState(false);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  const loggedInUserId = parseInt(localStorage.getItem("UserId")) || 1;

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const data = await getAllFeedbacks();
      setFeedbacks(data || []);
    } catch (err) {
      setSnackbar({ open: true, message: "Failed to fetch feedbacks", severity: "error" });
    }
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setComment("");
    setRating(0);
    setOpen(false);
  };

  const handleSubmit = async () => {
  if (!comment || rating === 0) {
    setSnackbar({ open: true, message: "Please enter comment and rating.", severity: "warning" });
    return;
  }

  const feedbackData = {
    UserId: loggedInUserId, 
    Comment: comment,       
    Rating: rating          
  };

  console.log("Submitting feedback data:", feedbackData);

  try {
    await submitFeedback(feedbackData);

    setSnackbar({ open: true, message: "Feedback submitted successfully!", severity: "success" });
    handleClose();
    fetchFeedbacks();
  } catch (error) {
    setSnackbar({ open: true, message: error.message || "Failed to submit feedback", severity: "error" });
  }
};


  return (
    <Box sx={{ margin: 6, p: 4, minHeight: "100vh", hover:"green", background: "linear-gradient(to bottom right, #ffffffff, #ffffffff)", display: "flex", justifyContent: "center", alignItems: "flex-start" }}>
      <Paper elevation={6} sx={{ p: 4, width: "90%", maxWidth: "1000px", borderRadius: 4, backgroundColor: "whitw" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: "bold", color: "#133b03ff" }}>Feedback List</Typography>
          <Tooltip title="Add New Feedback">
            <Button 
              variant="contained" 
              startIcon={<AddIcon />} 
              onClick={handleOpen} 
              sx={{ textTransform: "none", fontWeight: "bold", borderRadius: 3, px: 2.5, py: 1, backgroundColor: "#468f5eff", "&:hover": { backgroundColor: "#74b47fff" } }}
            >
              Add Feedback
            </Button>
          </Tooltip>
        </Box>

        <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 2 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#085334ff" }}>
              <TableRow>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>ID</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>User</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Rating</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Comment</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {feedbacks.length > 0 ? (
                feedbacks.map((fb) => (
                  <TableRow key={fb.id} hover sx={{ "&:hover": { backgroundColor: "#f9f9f9" } }}>
                    <TableCell>{fb.id}</TableCell>
                    <TableCell>{fb.user?.name || "Anonymous"}</TableCell>
                    <TableCell>
                      <Rating value={fb.rating} readOnly size="small" />
                    </TableCell>
                    <TableCell>{fb.comment}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    <Typography color="text.secondary">No feedback available</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Feedback Submission Dialog */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          Submit Feedback
          <IconButton onClick={handleClose}><CloseIcon /></IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>Rating:</Typography>
            <Rating value={rating || 0} onChange={(e, newValue) => setRating(newValue || 0)} size="large" />

            <Typography variant="subtitle1" sx={{ mt: 2, mb: 1 }}>Comment:</Typography>
            <TextField fullWidth multiline rows={3} placeholder="Enter your feedback..." value={comment} onChange={(e) => setComment(e.target.value)} />

            <Button 
              variant="contained" 
              fullWidth 
              sx={{ mt: 3, backgroundColor: "#468f5eff", "&:hover": { backgroundColor: "#74b47fff" } }} 
              onClick={handleSubmit}
            >
              Submit Feedback
            </Button>
          </Box>
        </DialogContent>
      </Dialog>

      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={4000} 
        onClose={() => setSnackbar({ ...snackbar, open: false })} 
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}
