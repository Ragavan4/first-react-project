import React, { useEffect, useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Button,
  IconButton,
  Tooltip,
  Divider,
  MenuItem,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import { getAllUsers, deleteUser, updateUser } from "./Api";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [viewDialog, setViewDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const [selectedUser, setSelectedUser] = useState({
    id: "",
    name: "",
    email: "",
    gender: "",
    city: "",
    state: "",
    dob: "",
    password: "",
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    type: "",
    message: "",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await getAllUsers();
      setUsers(data);
    } catch (error) {
      showSnackbar("error", "Failed to fetch users!");
    }
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setOpenDialog(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteUser(deleteId);
      showSnackbar("success", "User deleted successfully!");
      setOpenDialog(false);
      fetchUsers();
    } catch (error) {
      showSnackbar("error", "Failed to delete user!");
      setOpenDialog(false);
    }
  };

  const handleCancelDelete = () => {
    setDeleteId(null);
    setOpenDialog(false);
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setViewDialog(true);
    setEditMode(false);
  };

  const handleCloseView = () => {
    setViewDialog(false);
    setSelectedUser(null);
  };

  const handleEdit = () => {
    setEditMode(true);
  };

  const handleUpdateChange = (e) => {
    setSelectedUser({
      ...selectedUser,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      await updateUser(selectedUser);
      showSnackbar("success", "User updated successfully!");
      setEditMode(false);
      fetchUsers();
    } catch (error) {
      showSnackbar("error", "Failed to update user!");
    }
  };

  const showSnackbar = (type, message) => {
    setSnackbar({ open: true, type, message });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name?.toLowerCase().includes(search.toLowerCase()) ||
      user.email?.toLowerCase().includes(search.toLowerCase())
  );

  const formatDOB = (dob) => {
    if (!dob) return "—";
    return dob.split("T")[0];
  };

  return (
    <Box sx={{ marginTop: 6, flexGrow: 1, p: 3, bgcolor: "rgba(255, 255, 255, 1)", height: "100vh", overflow: "auto" }}>
      <Paper elevation={4} sx={{ p: 6, borderRadius: 2 }}>
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
          <TextField
            label="Search by name or email..."
            variant="outlined"
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Box>

        <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#044233ff" }}>
              <TableRow>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>ID</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Name</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Email</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Gender</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>City</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>State</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>DOB</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <TableRow key={user.id} hover>
                    <TableCell>{user.id}</TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.gender || "—"}</TableCell>
                    <TableCell>{user.city || "—"}</TableCell>
                    <TableCell>{user.state || "—"}</TableCell>
                    <TableCell>{formatDOB(user.dob)}</TableCell>

                    <TableCell>
                      <Tooltip title="View Details">
                        <IconButton color="primary" size="small" onClick={() => handleViewUser(user)}>
                          <VisibilityIcon />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Delete User">
                        <IconButton color="error" size="small" onClick={() => handleDeleteClick(user.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No users found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* View/Edit Dialog */}
      <Dialog open={viewDialog} onClose={handleCloseView} fullWidth maxWidth="xs">
        <DialogTitle sx={{ fontWeight: "bold", textAlign: "center" }}>
          {editMode ? "Edit User" : "User Details"}
        </DialogTitle>

        <DialogContent dividers>
          {selectedUser && (
            <Box sx={{ lineHeight: 2 }}>

              <Typography><b>ID:</b> {selectedUser.id}</Typography>
              <Divider sx={{ my: 1 }} />

              <TextField
                fullWidth
                label="Name"
                name="name"
                margin="dense"
                value={selectedUser.name}
                onChange={handleUpdateChange}
                disabled={!editMode}
              />

              <TextField
                fullWidth
                label="Email"
                name="email"
                margin="dense"
                value={selectedUser.email}
                disabled
              />

              <TextField
                select
                fullWidth
                label="Gender"
                name="gender"
                margin="dense"
                value={selectedUser.gender}
                onChange={handleUpdateChange}
                disabled={!editMode}
              >
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </TextField>

              <TextField
                fullWidth
                label="City"
                name="city"
                margin="dense"
                value={selectedUser.city}
                onChange={handleUpdateChange}
                disabled={!editMode}
              />

              <TextField
                fullWidth
                label="State"
                name="state"
                margin="dense"
                value={selectedUser.state}
                onChange={handleUpdateChange}
                disabled={!editMode}
              />

              <TextField
                fullWidth
                type="date"
                label="Date of Birth"
                name="dob"
                margin="dense"
                value={formatDOB(selectedUser.dob)}
                InputLabelProps={{ shrink: true }}
                onChange={handleUpdateChange}
                disabled={!editMode}
              />

              <TextField
                fullWidth
                type="password"
                label="Password"
                name="password"
                margin="dense"
                value={selectedUser.password || ""}
                onChange={handleUpdateChange}
                disabled={!editMode}
              />
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ justifyContent: "center" }}>
          {!editMode ? (
            <Button variant="contained" startIcon={<EditIcon />} onClick={handleEdit}>
              Edit
            </Button>
          ) : (
            <Button variant="contained" onClick={handleUpdate}>
              Save
            </Button>
          )}

          <Button onClick={handleCloseView}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
<Dialog open={openDialog} onClose={handleCancelDelete}>
  <DialogTitle>Confirm Delete</DialogTitle>

  <DialogContent>
    Are you sure you want to delete this user?
  </DialogContent>

  <DialogActions>
    <Button onClick={handleCancelDelete}>Cancel</Button>

    <Button color="error" variant="contained" onClick={handleConfirmDelete}>
      Delete
    </Button>
  </DialogActions>
</Dialog>


      <Snackbar
        open={snackbar.open}
        autoHideDuration={2000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.type} variant="filled" sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
