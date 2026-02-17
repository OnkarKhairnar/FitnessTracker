import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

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
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
          FitSync
        </Typography>

        <Box>
          <Button color="inherit">Features</Button>
          <Button color="inherit">Pricing</Button>
          <Button variant="contained" sx={{ ml: 2 }}>
            Get Started
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
