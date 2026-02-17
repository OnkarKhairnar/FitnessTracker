import { Box, Typography, Grid, TextField, Button } from "@mui/material"

const Footer = () => {
  return (
    <Box
      sx={{
        py: 10,
        px: { xs: 3, md: 8 },
        background: "#0a0f1c",
      }}
    >
      <Grid container spacing={6}>
        <Grid item xs={12} md={4}>
          <Typography variant="h6" mb={2}>
            FitSync
          </Typography>
          <Typography color="gray">
            Your ultimate fitness tracking companion.
          </Typography>
        </Grid>

        <Grid item xs={12} md={4}>
          <Typography variant="h6" mb={2}>
            Newsletter
          </Typography>
          <TextField
            fullWidth
            placeholder="Enter your email"
            size="small"
            sx={{ mb: 2 }}
          />
          <Button variant="contained">
            Subscribe
          </Button>
        </Grid>

        <Grid item xs={12} md={4}>
          <Typography variant="h6" mb={2}>
            Contact
          </Typography>
          <Typography color="gray">
            support@fitsync.com
          </Typography>
        </Grid>
      </Grid>

      <Typography textAlign="center" mt={8} color="gray">
        © 2026 FitSync. All rights reserved.
      </Typography>
    </Box>
  )
}

export default Footer
