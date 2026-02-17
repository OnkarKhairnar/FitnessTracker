import React from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  useTheme,
} from "@mui/material";

export default function Register() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        mt : 6,
        backgroundColor: "background.default",
      }}
    >
      {/* LEFT PANEL */}
      <Box
        sx={{
          width: { md: "45%" },
          display: { xs: "none", md: "flex" },
          mt: 10,
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
          color: theme.palette.primary.contrastText,
          borderTopRightRadius: 60,
          borderBottomRightRadius: 60,
          px: 8,
          position: "relative",
        }}
      >
        <Typography variant="h4" fontWeight={600} gutterBottom>
          Sign Up
        </Typography>

        <Typography sx={{ maxWidth: 320, opacity: 0.9 }}>
          add sone info
        </Typography>

        {/* Wave */}
        <Box
          component="svg"
          viewBox="0 0 1440 320"
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
          }}
        >
          <path
            fill="rgba(255,255,255,0.15)"
            d="M0,192L80,208C160,224,320,256,480,245.3C640,235,800,181,960,165.3C1120,149,1280,171,1360,181.3L1440,192L1440,320L0,320Z"
          />
        </Box>
      </Box>

      {/* RIGHT PANEL */}
      <Box
        sx={{
          width: { xs: "100%", md: "55%" },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 4,
        }}
      >
        <Paper
          elevation={6}
          sx={{
            width: "100%",
            maxWidth: 420,
            p: 5,
            borderRadius: 4,
            backgroundColor: "background.paper",
          }}
        >
          <Typography variant="h5" fontWeight={600} gutterBottom>
            Create your account
          </Typography>

          <TextField fullWidth label="Username" margin="normal" />
          <TextField fullWidth label="Email" margin="normal" />
          <TextField fullWidth label="Password" type="password" margin="normal" />
          <TextField fullWidth label="Repeat Password" type="password" margin="normal" />

          <Button
            fullWidth
            variant="contained"
            size="large"
            sx={{
              mt: 3,
              py: 1.4,
              borderRadius: 2,
              textTransform: "none",
            }}
          >
            Sign Up
          </Button>

          <Typography variant="body2" align="center" sx={{ mt: 3 }}>
            Already have an account? Log in
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
