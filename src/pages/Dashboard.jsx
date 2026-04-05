
import { Box, Typography, Grid } from "@mui/material";
import SummaryCards from "../components/Dashboard/SummaryCards";
import BalanceTrend from "../components/Dashboard/BalanceTrend";
import SpendingBreakdown from "../components/Dashboard/SpendingBreakdown";
import RecentTransactions from "../components/Dashboard/RecentTransactions";

export default function DashboardPage() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Box>
        <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
          Welcome back
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>
          Financial Overview
        </Typography>
      </Box>

      <SummaryCards />

      <Grid container spacing={3}>
        <Grid item xs={12} lg={7}>
          <BalanceTrend />
        </Grid>
        <Grid item xs={12} lg={5}>
          <SpendingBreakdown />
        </Grid>
      </Grid>

      <RecentTransactions />
    </Box>
  );
}
