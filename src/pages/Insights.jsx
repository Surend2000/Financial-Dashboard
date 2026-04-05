import React from "react";
import { Box, Typography } from "@mui/material";
import InsightsPanel from "../components/Insights/InsightsPanel";

export default function InsightsPage() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Box>
        <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
          Data-driven analysis
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>
          Financial Insights
        </Typography>
      </Box>
      <InsightsPanel />
    </Box>
  );
}
