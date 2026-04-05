import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, CssBaseline, Box, Toolbar, useMediaQuery } from "@mui/material";
import { Provider, useSelector } from "react-redux";
import { store } from "./store";
import { getTheme } from "./theme/theme";
import Sidebar, { DRAWER_WIDTH } from "./components/Layout/Sidebar";
import Header from "./components/Layout/Header";
import DashboardPage from "./pages/Dashboard";
import TransactionsPage from "./pages/Transactions";
import InsightsPage from "./pages/Insights";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";

function AppShell() {
  const { themeMode } = useSelector((s) => s.ui);
  const theme = getTheme(themeMode);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Box sx={{ display: "flex", minHeight: "100vh", background: "background.default" }}>
          <Sidebar
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
          />

          <Box
            component="main"
            sx={{
              flexGrow: 1,
              width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
              minHeight: "100vh",
              background: theme.palette.background.default,
            }}
          >
            <Header onMenuClick={() => setMobileOpen(true)} />
            <Toolbar sx={{ minHeight: { xs: 56, sm: 64 } }} />

            <Box sx={{ p: { xs: 2, sm: 3, lg: 4 }, maxWidth: 1400, mx: "auto" }}>
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/transactions" element={<TransactionsPage />} />
                <Route path="/insights" element={<InsightsPage />} />
              </Routes>
            </Box>
          </Box>
        </Box>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppShell />
    </Provider>
  );
}
