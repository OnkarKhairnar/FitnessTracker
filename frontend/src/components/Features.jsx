import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

const features = [
  {
    title: "Internship Tracking",
    desc: "Easily manage and monitor student internship progress with automated tracking and reporting.",
  },
  {
    title: "Placement Management",
    desc: "Streamline placement drives, company registrations, and student applications efficiently.",
  },
  {
    title: "Student Analytics",
    desc: "Gain insights into student performance, placement trends, and recruiter engagement.",
  },
];

export default function FeaturesSection() {
  const [open, setOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState(null);

  const handleOpen = (feature) => {
    setSelectedFeature(feature);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedFeature(null);
  };

  return (
    <Box
      sx={{
        py: 12,
        px: { xs: 3, md: 8 },
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      {/* Section Title */}
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ fontWeight: 600 }}
      >
        Our Features
      </Typography>

      <Typography
        align="center"
        sx={{ mb: 8, color: "text.secondary", maxWidth: 600, mx: "auto" }}
      >
        Powerful tools designed to simplify internship and placement management
        for institutions.
      </Typography>

      {/* Responsive Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          },
          gap: 4,
        }}
      >
        {features.map((feature, index) => (
          <Paper
            key={index}
            elevation={0}
            sx={{
              p: 4,
              height: 260,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              borderRadius: 4,
              backdropFilter: "blur(10px)",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-8px)",
                borderColor: "primary.main",
              },
            }}
          >
            <Box>
              <Typography variant="h6" mb={2}>
                {feature.title}
              </Typography>

              <Typography
                sx={{
                  color: "text.secondary",
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {feature.desc}
              </Typography>
            </Box>

            <Button
              size="small"
              onClick={() => handleOpen(feature)}
              sx={{ alignSelf: "flex-start", mt: 2 }}
            >
              Read More →
            </Button>
          </Paper>
        ))}
      </Box>

      {/* Modal */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        slotProps={{
          paper: {
            sx: {
              bg: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 3,
              p: 3,
            },
          },
        }}
      >
        <DialogTitle>{selectedFeature?.title}</DialogTitle>
        <DialogContent>{selectedFeature?.desc}</DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
