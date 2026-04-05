import React from "react";
import {
  Drawer, Box, List, ListItem, ListItemButton, ListItemIcon,
  ListItemText, Typography, Divider, Avatar, Chip, useTheme,
  alpha, IconButton, 
} from "@mui/material";
import {
  DashboardRounded, ReceiptLongRounded, LightbulbRounded,
  AccountBalanceWalletRounded, ChevronLeftRounded,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const DRAWER_WIDTH = 260;

const navItems = [
  { label: "Dashboard", icon: <DashboardRounded />, path: "/" },
  { label: "Transactions", icon: <ReceiptLongRounded />, path: "/transactions" },
  { label: "Insights", icon: <LightbulbRounded />, path: "/insights" },
];

export default function Sidebar({ open, onClose }) {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { role } = useSelector((s) => s.ui);
  const isDark = theme.palette.mode === "dark";

  const content = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: isDark
          ? "linear-gradient(180deg, #0e1628 0%, #080d1a 100%)"
          : "linear-gradient(180deg, #0052CC 0%, #003A99 100%)",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: -80,
          right: -80,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: isDark
            ? alpha("#4FFFB0", 0.04)
            : alpha("#fff", 0.08),
        },
      }}
    >
     
      <Box sx={{ px: 3, pt: 3, pb: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.5 }}>
          <Box
            sx={{
              width: 36, height: 36, borderRadius: "10px",
              background: isDark
                ? "linear-gradient(135deg, #4FFFB0, #00D4AA)"
                : "linear-gradient(135deg, #FFE066, #FFB547)",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <AccountBalanceWalletRounded sx={{ fontSize: 20, color: isDark ? "#0a0f1e" : "#7A4F00" }} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: "#fff", lineHeight: 1, fontSize: "1.1rem" }}>
              FinTrack
            </Typography>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.5), textTransform: "none", letterSpacing: 0, fontSize: "0.68rem" }}>
              Financial Dashboard
            </Typography>
          </Box>
          <IconButton
            onClick={onClose}
            sx={{ ml: "auto", color: alpha("#fff", 0.5), display: { md: "none" } }}
            size="small"
          >
            <ChevronLeftRounded />
          </IconButton>
        </Box>
      </Box>

      <Divider sx={{ borderColor: alpha("#fff", 0.08), mx: 2 }} />

      
      <List sx={{ px: 1.5, pt: 2, flex: 1 }}>
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => { navigate(item.path); onClose && onClose(); }}
                sx={{
                  borderRadius: 3,
                  py: 1.2,
                  background: active
                    ? isDark ? alpha("#4FFFB0", 0.12) : alpha("#fff", 0.15)
                    : "transparent",
                  border: active
                    ? `1px solid ${isDark ? alpha("#4FFFB0", 0.25) : alpha("#fff", 0.2)}`
                    : "1px solid transparent",
                  "&:hover": {
                    background: isDark ? alpha("#4FFFB0", 0.07) : alpha("#fff", 0.1),
                  },
                  transition: "all 0.2s ease",
                }}
              >
                <ListItemIcon sx={{
                  minWidth: 38,
                  color: active ? (isDark ? "#4FFFB0" : "#FFE066") : alpha("#fff", 0.6),
                }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: active ? 700 : 500,
                    fontSize: "0.9rem",
                    color: active ? "#fff" : alpha("#fff", 0.7),
                  }}
                />
                {active && (
                  <Box sx={{
                    width: 4, height: 4, borderRadius: "50%",
                    background: isDark ? "#4FFFB0" : "#FFE066",
                  }} />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

     
      <Box sx={{ p: 2 }}>
        <Divider sx={{ borderColor: alpha("#fff", 0.08), mb: 2 }} />
        <Box sx={{
          display: "flex", alignItems: "center", gap: 1.5,
          p: 1.5, borderRadius: 3,
          background: alpha("#fff", 0.05),
          border: `1px solid ${alpha("#fff", 0.08)}`,
        }}>
          <Avatar sx={{
            width: 34, height: 34, fontSize: "0.85rem", fontWeight: 700,
            background: isDark
              ? "linear-gradient(135deg, #4FFFB0, #00D4AA)"
              : "linear-gradient(135deg, #FFE066, #FFB547)",
            color: isDark ? "#0a0f1e" : "#7A4F00",
          }}>
            {role === "admin" ? "A" : "V"}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body2" sx={{ color: "#fff", fontWeight: 600, fontSize: "0.82rem" }}>
              {role === "admin" ? "Admin User" : "Viewer"}
            </Typography>
            <Chip
              label={role.toUpperCase()}
              size="small"
              sx={{
                height: 16, fontSize: "0.6rem", fontWeight: 700,
                background: role === "admin"
                  ? isDark ? alpha("#4FFFB0", 0.2) : alpha("#FFE066", 0.3)
                  : alpha("#fff", 0.15),
                color: role === "admin"
                  ? isDark ? "#4FFFB0" : "#7A4F00"
                  : alpha("#fff", 0.8),
                "& .MuiChip-label": { px: 0.8 },
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );

  return (
    <>
     
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          width: DRAWER_WIDTH,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            boxSizing: "border-box",
            border: "none",
          },
        }}
      >
        {content}
      </Drawer>

     
      <Drawer
        variant="temporary"
        open={open}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            boxSizing: "border-box",
            border: "none",
          },
        }}
      >
        {content}
      </Drawer>
    </>
  );
}

export { DRAWER_WIDTH };
