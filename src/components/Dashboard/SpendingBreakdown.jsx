import React, { useMemo } from "react";
import {
  Card, CardContent, Typography, Box, useTheme, alpha, LinearProgress,
} from "@mui/material";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useSelector } from "react-redux";

const COLORS_DARK = [
  "#4FFFB0", "#7B61FF", "#FF5C7A", "#FFB547", "#00D4FF",
  "#FF8C42", "#A8FF78", "#FF6B9D",
];
const COLORS_LIGHT = [
  "#0052CC", "#6B46C1", "#DE350B", "#FF8B00", "#00875A",
  "#E91E63", "#2196F3", "#FF5722",
];

export default function SpendingBreakdown() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const COLORS = isDark ? COLORS_DARK : COLORS_LIGHT;
  const { items } = useSelector((s) => s.transactions);

  const data = useMemo(() => {
    const expenses = items.filter((t) => t.type === "expense");
    const total = expenses.reduce((s, t) => s + t.amount, 0);
    const byCat = {};
    expenses.forEach((t) => {
      byCat[t.category] = (byCat[t.category] || 0) + t.amount;
    });
    return Object.entries(byCat)
      .map(([name, value]) => ({ name, value: Math.round(value), pct: (value / total) * 100 }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 7);
  }, [items]);

  

  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
            By Category
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Spending Breakdown
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2, alignItems: "center" }}>
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {data.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} stroke="none" />
                ))}
              </Pie>
              <Tooltip
                formatter={(v) => [`$${v.toLocaleString()}`, ""]}
                contentStyle={{
                  background: theme.palette.background.paper,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: 8,
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <Box sx={{ flex: 1, width: "100%" }}>
            {data.map((item, i) => (
              <Box key={item.name} sx={{ mb: 1.5 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.4 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: "50%", background: COLORS[i % COLORS.length], flexShrink: 0 }} />
                    <Typography variant="caption" sx={{ color: "text.secondary", textTransform: "none", letterSpacing: 0, fontWeight: 500, fontSize: "0.78rem" }}>
                      {item.name}
                    </Typography>
                  </Box>
                  <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                    <Typography variant="caption" sx={{ color: "text.secondary", textTransform: "none", letterSpacing: 0 }}>
                      {item.pct.toFixed(1)}%
                    </Typography>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: "text.primary", textTransform: "none", letterSpacing: 0, minWidth: 60, textAlign: "right" }}>
                      ${item.value.toLocaleString()}
                    </Typography>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={item.pct}
                  sx={{
                    background: alpha(COLORS[i % COLORS.length], 0.15),
                    "& .MuiLinearProgress-bar": { background: COLORS[i % COLORS.length] },
                  }}
                />
              </Box>
            ))}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
