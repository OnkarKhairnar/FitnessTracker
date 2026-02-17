import { Box, Typography, Button } from "@mui/material";

const CTA = () => {
  return (
    <Box
      sx={{
        py: 12,
        textAlign: "center",
        background:
          "linear-gradient(135deg, #ff2e63 0%, #6a11cb 100%)",
        borderRadius: 4,
        mx: 8,
        my: 10,
      }}
    >
      <Typography variant="h4" mb={3}>
        Ready to Upgrade Your Fitness?
      </Typography>

      <Button variant="contained" color="secondary" size="large">
        Get Started Now
      </Button>
    </Box>
  );
};

export default CTA;
