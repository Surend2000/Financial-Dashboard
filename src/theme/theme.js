import { createTheme, alpha } from "@mui/material/styles";

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      ...(mode === "dark"
        ? {
            primary: { main: "#4FFFB0", contrastText: "#0a0f1e" },
            secondary: { main: "#7B61FF" },
            background: {
              default: "#111813",
              paper: "#0e1628",
            },
            surface: {
              card: "#111c35",
              elevated: "#162040",
            },
            success: { main: "#4FFFB0" },
            error: { main: "#FF5C7A" },
            warning: { main: "#FFB547" },
            info: { main: "#7B61FF" },
            text: {
              primary: "#EDF2FF",
              secondary: "#8899BB",
              muted: "#4a5c80",
            },
            divider: alpha("#4a5c80", 0.2),
          }
        : {
            primary: { main: "#0052CC", contrastText: "#ffffff" },
            secondary: { main: "#6B46C1" },
            background: {
              default: "#F0F4FF",
              paper: "#FFFFFF",
            },
            surface: {
              card: "#FFFFFF",
              elevated: "#EEF2FF",
            },
            success: { main: "#00875A" },
            error: { main: "#DE350B" },
            warning: { main: "#FF8B00" },
            info: { main: "#6B46C1" },
            text: {
              primary: "#091E42",
              secondary: "#42526E",
              muted: "#97A0AF",
            },
            divider: alpha("#091E42", 0.1),
          }),
    },
    typography: {
      fontFamily: '"DM Sans", "Helvetica Neue", sans-serif',
      h1: { fontWeight: 700, letterSpacing: "-0.03em" },
      h2: { fontWeight: 700, letterSpacing: "-0.025em" },
      h3: { fontWeight: 600, letterSpacing: "-0.02em" },
      h4: { fontWeight: 600, letterSpacing: "-0.015em" },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      subtitle1: { fontWeight: 500 },
      body1: { lineHeight: 1.6 },
      caption: { letterSpacing: "0.05em", textTransform: "uppercase" },
    },
    shape: { borderRadius: 16 },
    components: {
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({
            background:
              theme.palette.mode === "dark"
                ? "linear-gradient(135deg, #111c35 0%, #0e1628 100%)"
                : "#FFFFFF",
            border: `1px solid ${theme.palette.divider}`,
            boxShadow:
              theme.palette.mode === "dark"
                ? "0 4px 24px rgba(0,0,0,0.4)"
                : "0 2px 16px rgba(0,82,204,0.08)",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            "&:hover": {
              transform: "translateY(-2px)",
              boxShadow:
                theme.palette.mode === "dark"
                  ? "0 8px 32px rgba(0,0,0,0.5)"
                  : "0 8px 24px rgba(0,82,204,0.12)",
            },
          }),
        },
      },
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 10, textTransform: "none", fontWeight: 600 },
          containedPrimary: ({ theme }) => ({
            background:
              theme.palette.mode === "dark"
                ? "linear-gradient(135deg, #4FFFB0, #00D4AA)"
                : "linear-gradient(135deg, #0052CC, #0065FF)",
            color: theme.palette.mode === "dark" ? "#0a0f1e" : "#fff",
            "&:hover": {
              background:
                theme.palette.mode === "dark"
                  ? "linear-gradient(135deg, #5FFFBD, #10E4BA)"
                  : "linear-gradient(135deg, #0047B3, #0052CC)",
            },
          }),
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: 8, fontWeight: 600 },
        },
      },
      MuiTextField: {
        defaultProps: { size: "small" },
        styleOverrides: {
          root: ({ theme }) => ({
            "& .MuiOutlinedInput-root": {
              borderRadius: 10,
              background:
                theme.palette.mode === "dark"
                  ? alpha("#162040", 0.6)
                  : alpha("#F0F4FF", 0.8),
            },
          }),
        },
      },
      MuiTableCell: {
        styleOverrides: {
          head: ({ theme }) => ({
            fontWeight: 700,
            fontSize: "0.7rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: theme.palette.text.secondary,
            background: "transparent",
            borderBottom: `2px solid ${theme.palette.divider}`,
          }),
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: { borderRadius: 4, height: 6 },
        },
      },
    },
  });
