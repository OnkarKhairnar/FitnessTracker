import { Box, Typography, Button, Grid } from "@mui/material"
import appImage from "../assets/focus.jpg"

const HeroSection = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        mt: 10,
        px: { xs: 3, md: 8 },
        background:
          "radial-gradient(circle at 20% 30%, #1a1f35, #0a0f1c 60%)",
      }}
    >
      <Grid container spacing={6} alignItems="center">
        <Grid item xs={12} md={6}>
          <Typography variant="h2" fontWeight={800} gutterBottom>
            Track Your Fitness.
            <br />
            Transform Your Life.
          </Typography>

          <Typography sx={{ color: "gray", mb: 4 }}>
            Monitor workouts, calories, and progress with a powerful
            all-in-one fitness tracking system.
          </Typography>

          <Button variant="contained" size="large" sx={{ mr: 2 }}>
            Start Free
          </Button>

          <Button variant="outlined" size="large">
            Learn More
          </Button>
        </Grid>

        <Grid item xs={12} md={6}>
          <img
            src={appImage}
            alt="App Preview"
            style={{
              width: "100%",
              borderRadius: "20px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
            }}
          />
        </Grid>
      </Grid>
    </Box>
  )
}

export default HeroSection
