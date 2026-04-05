import React from "react";
import {
  AppBar, Toolbar, IconButton, Box,
   Tooltip, useTheme, alpha, Chip,
} from "@mui/material";
import {
  MenuRounded, DarkModeRounded, LightModeRounded,
  AdminPanelSettingsRounded, VisibilityRounded,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme, setRole } from "../../store/slices/uiSlice";
import { DRAWER_WIDTH } from "./Sidebar";

export default function Header({ onMenuClick }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { role, themeMode } = useSelector((s) => s.ui);
  const isDark = themeMode === "dark";

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        ml: { md: `${DRAWER_WIDTH}px` },
        width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
        background: isDark
          ? alpha("#080d1a", 0.85)
          : alpha("#F0F4FF", 0.9),
        backdropFilter: "blur(20px)",
        borderBottom: `1px solid ${theme.palette.divider}`,
        color: theme.palette.text.primary,
      }}
    >
      <Toolbar sx={{ minHeight: { xs: 56, sm: 64 }, gap: 2 }}>
        <IconButton
          onClick={onMenuClick}
          sx={{ display: { md: "none" }, color: "text.primary" }}
          size="small"
        >
          <MenuRounded />
        </IconButton>

        <Box sx={{ flex: 1 }} />

       
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Tooltip title="Switch role for demo">
            <Chip
              icon={role === "admin" ? <AdminPanelSettingsRounded sx={{ fontSize: "1rem !important" }} /> : <VisibilityRounded sx={{ fontSize: "1rem !important" }} />}
              label={`Role: ${role.charAt(0).toUpperCase() + role.slice(1)}`}
              onClick={() => dispatch(setRole(role === "admin" ? "viewer" : "admin"))}
              color={role === "admin" ? "primary" : "default"}
              variant={role === "admin" ? "filled" : "outlined"}
              sx={{
                fontWeight: 700,
                fontSize: "0.78rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            />
          </Tooltip>
        </Box>

       
        <Tooltip title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
          <IconButton
            onClick={() => dispatch(toggleTheme())}
            size="small"
            sx={{
              background: isDark ? alpha("#4FFFB0", 0.1) : alpha("#0052CC", 0.08),
              color: isDark ? "#4FFFB0" : "#0052CC",
              "&:hover": {
                background: isDark ? alpha("#4FFFB0", 0.2) : alpha("#0052CC", 0.15),
              },
            }}
          >
            {isDark ? <LightModeRounded fontSize="small" /> : <DarkModeRounded fontSize="small" />}
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}
