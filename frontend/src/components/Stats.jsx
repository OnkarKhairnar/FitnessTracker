import { Box, Typography, Grid } from "@mui/material";

const Stats = () => {
  const stats = [
    { number: "25K+", label: "Active Users" },
    { number: "1M+", label: "Workouts Logged" },
    { number: "4.9★", label: "App Rating" },
  ];

  return (
    <Box sx={{ py: 10, px: 8, textAlign: "center" }}>
      <Grid container spacing={6} justifyContent="center">
        {stats.map((stat, index) => (
          <Grid item md={3} key={index}>
            <Typography variant="h3" color="primary">
              {stat.number}
            </Typography>
            <Typography color="gray">{stat.label}</Typography>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Stats;
