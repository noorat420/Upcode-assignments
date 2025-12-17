"use client";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import {
  Box,
  Button,
  Typography,
  TextField,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { loginUser } from "../../store/Loginslice";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Loading from "./Loading";

export default function Loginform() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [open, setOpen] = useState(true); //for dialogue ccomponet

  const { userdata, status, error } = useSelector((state) => state.login); //accessing the state

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  const handleClose = () => {
    setOpen(false);
    router.push("/dashboard");
  };

  return (
    <>
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        sx={{
          background: "#ffffffff",
        }}
      >
        <Paper
          elevation={6}
          sx={{
            p: 4,
            borderRadius: 3,
            width: 360,
            color: "darkblue",
            textAlign: "center",
            bgcolor: "#85a5e5ff",
          }}
        >
          <Box mb={2}>
            <Image
              src="/images/logo/logo.png"
              alt="Logo"
              width={60}
              height={60}
            />
          </Box>

          <Typography variant="h5" gutterBottom fontWeight="bold">
            Login
          </Typography>

          <form onSubmit={handleLogin}>
            <TextField
              label="Email"
              name="email"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {status === "successful" && userdata && (
              <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Success </DialogTitle>
                <DialogContent dividers>
                  <Typography variant="body1">Login successful!!!</Typography>
                </DialogContent>
                <DialogActions>
                  <Button
                    onClick={handleClose}
                    color="primary"
                    variant="contained"
                  >
                    OK
                  </Button>
                </DialogActions>
              </Dialog>
            )}

            {status === "loading" && <Loading />}

            {status === "failed" && (
              <Typography variant="body1" textAlign="center">
                Login Failed : {error}
              </Typography>
            )}
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                borderRadius: 2,
                py: 1.2,
                color: "white",
                background: "#07098bff",
              }}
            >
              Login
            </Button>
          </form>
        </Paper>
      </Box>
    </>
  );
}
