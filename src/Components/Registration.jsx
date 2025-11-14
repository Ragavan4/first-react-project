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
  Grid,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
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
    dob: "",
    gender: "",
    city: "",
    state: "",
    country: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });
  const navigate = useNavigate();

  const handleChanges = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await registerUser(values);
      if (data && data.message?.toLowerCase().includes("registration successful")) {
        setAlert({ type: "success", message: data.message });
        setTimeout(() => navigate("/", { replace: true }), 1500);
      } else {
        setAlert({ type: "error", message: data.message || "Registration failed!" });
      }
    } catch (error) {
      setAlert({ type: "error", message: error.message || "Something went wrong!" });
    }
  };

  const handleBack = () => {
    navigate("/");
  };

  // Example dropdown options
  const countries = ["India", "USA", "UK", "Canada"];
  const states = ["Tamil Nadu", "Maharashtra", "Kerala", "Karnataka"];
  const cities = ["Chennai", "Madurai", "Karur", "Namakkal"];

  return (
    <Box className="registration-page">
      <Paper elevation={4}  className="registration-container">
        <Typography variant="h4" className="registration-title" gutterBottom>
          Registration
        </Typography>

        {alert.message && (
          <Alert
            severity={alert.type}
            variant="filled"
            sx={{ mb: 2 }}
            onClose={() => setAlert({ type: "", message: "" })}
          >
            {alert.message}
          </Alert>
        )}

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
              label="Date of Birth"
              name="dob"
              type="date"
              value={values.dob}
              onChange={handleChanges}
              required
              fullWidth
              margin="normal"
              InputLabelProps={{ shrink: true }}
            />

            <FormControl component="fieldset" sx={{ mt: 2 }}>
              <FormLabel component="legend">Gender</FormLabel>
              <RadioGroup
                row
                name="gender"
                value={values.gender}
                onChange={handleChanges}
              >
                <FormControlLabel value="Male"
                control={<Radio sx={{color: "gray","&.Mui-checked": {color: "blue",},}} />} 
                label="Male" />
                <FormControlLabel value="Female" 
                control={<Radio sx={{color: "gray","&.Mui-checked": {color: "deeppink",},}} />}
                label="Female" />
                <FormControlLabel value="Other" 
                control={<Radio sx={{color: "gray","&.Mui-checked": {color: "gray",},}} />} 
                label="Other" />
              </RadioGroup>
            </FormControl>

            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid size={4}>
                <FormControl fullWidth required>
                  <InputLabel>City</InputLabel>
                  <Select name="city" value={values.city} onChange={handleChanges}>
                    {cities.map((city) => (
                      <MenuItem key={city} value={city}>
                        {city}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

               <Grid size={4}>
                <FormControl fullWidth required>
                  <InputLabel>State</InputLabel>
                  <Select name="state" value={values.state} onChange={handleChanges}>
                    {states.map((s) => (
                      <MenuItem key={s} value={s}>
                        {s}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={4}>
                <FormControl fullWidth required>
                  <InputLabel>Country</InputLabel>
                  <Select name="country" value={values.country} onChange={handleChanges}>
                    {countries.map((c) => (
                      <MenuItem key={c} value={c}>
                        {c}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Box>

          <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
            <Button type="submit" variant="contained" color="primary" fullWidth>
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
