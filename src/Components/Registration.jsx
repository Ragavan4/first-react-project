import React, { useState } from "react";
import {
  TextField,
  Button,
  Paper,
  Typography,
  Box,
  IconButton,
  InputAdornment,
  Stack,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import "../App.css";
import { registerUser } from "./Api";
import { useNavigate } from "react-router-dom";

function Registration() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    city: "",
    country: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChanges = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await registerUser(values);
      console.log("Registration success:", data);

      if (data && data.message?.toLowerCase().includes("registration successful")) {
        navigate("/home", { replace: true });
      } else {
        alert(data.message || "Registration failed!");
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert(error.message || "Something went wrong!");
    }
  };

  const handleBack = () => {
    navigate("/"); 
  };

  return (
    <Box className="registration-page">
      <Paper elevation={4} className="registration-container">
        <Typography variant="h4" className="registration-title" gutterBottom>
          Registration
        </Typography>

        <form onSubmit={handleSubmit} noValidate>
          <Box className="registration-field-group">
            <TextField
              label="Name"
              name="name"
              value={values.name}
              onChange={handleChanges}
              required
              fullWidth
            />

            <TextField
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChanges}
              required
              fullWidth
            />

            <TextField
              label="Password"
              name="password"
              value={values.password}
              onChange={handleChanges}
              type={showPassword ? "text" : "password"}
              fullWidth
              margin="normal"
              required
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              label="City"
              name="city"
              value={values.city}
              onChange={handleChanges}
              required
              fullWidth
            />

            <TextField
              label="Country"
              name="country"
              value={values.country}
              onChange={handleChanges}
              required
              fullWidth
            />
          </Box>

          <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
            >
              Submit
            </Button>

            <Button
              variant="contained"
              color="secondary"
              fullWidth
              onClick={handleBack}
            >
              Back
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}

export default Registration;
