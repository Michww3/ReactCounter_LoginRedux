import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { Box, Typography } from "@mui/material";

export default function LoginReduxSuccess() {
  const { email, password } = useSelector((state: RootState) => state.login);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4">Успешный вход</Typography>
      <Typography>Email: {email}</Typography>
      <Typography>Password: {password}</Typography>
    </Box>
  );
}