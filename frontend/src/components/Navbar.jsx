import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: "transparent",
        backdropFilter: "blur(10px)",
      }}
    >
      <Toolbar sx={{ px: 8 }}>

        {/* Logo - Fit to content */}
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            fontWeight: 700,
            textDecoration: "none",
            color: "inherit",
            display: "inline-block",
          }}
        >
          FitSync
        </Typography>

        {/* Right Side Menu */}
        <Box sx={{ ml: "auto" }}>
          <Button color="inherit" component={Link} to="/features">
            Features
          </Button>
          <Button color="inherit" component={Link} to="/pricing">
            Pricing
          </Button>
          <Button
            variant="outlined"
            color="inherit"
            component={Link}
            to="/login"
            sx={{ ml: 2 }}
          >
            Login
          </Button>
          <Button
            variant="contained"
            component={Link}
            to="/register"
            sx={{
              ml: 2,
              backgroundColor: "#1976d2",
              "&:hover": { backgroundColor: "#1565c0" },
            }}
          >
            Register
          </Button>
        </Box>

      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
