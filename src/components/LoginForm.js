import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  TextField,
  Button,
  Box,
  Typography,
  CircularProgress,
} from "@mui/material";

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);

  const email = watch("email");
  const password = watch("password");

  const onSubmit = (data) => {
    setLoading(true);

    // IMPORTANT: use setTimeout so spinner becomes visible
    setTimeout(() => {
      if (data.email === "admin@gmail.com" && data.password === "123456") {
        alert("Login Successful ✅");
      } else {
        alert("Invalid Credentials ❌");
      }

      setLoading(false); // stop spinner AFTER alert
    }, 2000);
  };

  return (
    <Box
      sx={{
        width: 320,
        margin: "auto",
        mt: 10,
        p: 3,
        boxShadow: 3,
        borderRadius: 2,
        textAlign: "center",
      }}
    >
      <Typography variant="h5" mb={2}>
        Login Form
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          label="Email"
          value={email || ""}
          fullWidth
          margin="normal"
          {...register("email", {
            required: "Email is required",
          })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <TextField
          label="Password"
          type="password"
          value={password || ""}
          fullWidth
          margin="normal"
          {...register("password", {
            required: "Password is required",
          })}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={loading}
          sx={{ mt: 2 }}
        >
          {loading ? <CircularProgress size={24} /> : "Login"}
        </Button>
      </form>
    </Box>
  );
};

export default LoginForm;