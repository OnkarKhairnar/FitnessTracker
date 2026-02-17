import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#ff2e63",
    },
    secondary: {
      main: "#08d9d6",
    },
    background: {
      default: "#0a0f1c",
      paper: "rgba(255,255,255,0.05)",
    },
    text: {
      primary: "#ffffff",
      secondary: "#a0aec0",
    },
  },
  typography: {
    fontFamily: "Inter, sans-serif",
    h1: { fontWeight: 800 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backdropFilter: "blur(10px)",
          borderRadius: "16px",
        },
      },
    },
  },
});

export default theme;
