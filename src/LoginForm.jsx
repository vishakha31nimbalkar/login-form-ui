import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  Link,
  Paper,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import LockIcon from "@mui/icons-material/Lock";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(135deg, #14b8a6 0%, #7c3aed 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
        overflow: "auto",
      }}
    >
      <Paper
        elevation={6}
        sx={{ p: 5, maxWidth: 360, width: "100%", borderRadius: 4 }}
      >
        <Typography variant="h4" align="center" gutterBottom>
          Login
        </Typography>
        <Box component="form">
          <TextField
            fullWidth
            margin="normal"
            label="Username"
            name="username"
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon color="primary" />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Password"
            name="password"
            required
            type={showPassword ? "text" : "password"}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon color="primary" />
                </InputAdornment>
              ),
            }}
          />
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mt: -1,
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  checked={showPassword}
                  onChange={(e) => setShowPassword(e.target.checked)}
                  name="showPassword"
                  color="primary"
                />
              }
              label="Show Password"
            />
          </Box>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            type="submit"
            sx={{
              mt: 2,
              py: 1.5,
              fontWeight: "bold",
              fontSize: "1.1em",
              background: "linear-gradient(90deg, #06b6d4, #7c3aed)",
              boxShadow: "0 8px 20px rgba(124, 58, 237, 0.25)",
              transition:
                "transform 120ms ease, box-shadow 160ms ease, background 160ms ease",
              "&:hover": {
                background: "linear-gradient(90deg, #22d3ee, #7c3aed)",
                transform: "scale(1.02)",
                boxShadow: "0 12px 30px rgba(124, 58, 237, 0.35)",
              },
              "&:focusVisible": {
                boxShadow:
                  "0 0 0 3px rgba(147, 197, 253, 0.65), 0 8px 20px rgba(124, 58, 237, 0.25)",
                outline: "none",
              },
            }}
          >
            SIGN IN
          </Button>
          <Box sx={{ mt: 2, textAlign: "center" }}>
            <Typography variant="body2">
              Forgot <Link href="#">Username / Password</Link>?
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Don't have an account? <Link href="#">Sign up</Link>
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}

export default LoginForm;
