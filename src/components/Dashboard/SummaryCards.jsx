import React from "react";
import {
  Grid, Card, CardContent, Typography, Box, alpha, useTheme,
} from "@mui/material";
import {
  AccountBalanceWalletRounded, TrendingUpRounded,
  TrendingDownRounded, SavingsRounded,
} from "@mui/icons-material";
import { useSelector } from "react-redux";
import { subDays, parseISO, isAfter } from "date-fns";

function StatCard({ title, amount, subtitle, icon, color, trend }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const isPositive = trend >= 0;

  return (
    <Card sx={{ height: "100%", position: "relative", overflow: "hidden" }}>
      <Box
        sx={{
          position: "absolute", top: -30, right: -30,
          width: 120, height: 120, borderRadius: "50%",
          background: alpha(color, isDark ? 0.06 : 0.08),
        }}
      />
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
          <Box
            sx={{
              width: 44, height: 44, borderRadius: "12px",
              background: alpha(color, isDark ? 0.15 : 0.1),
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            {React.cloneElement(icon, { sx: { color, fontSize: 22 } })}
          </Box>
          {trend !== undefined && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
              {isPositive
                ? <TrendingUpRounded sx={{ fontSize: 16, color: theme.palette.success.main }} />
                : <TrendingDownRounded sx={{ fontSize: 16, color: theme.palette.error.main }} />
              }
              <Typography variant="caption" sx={{
                color: isPositive ? "success.main" : "error.main",
                fontWeight: 700, letterSpacing: 0, textTransform: "none",
              }}>
                {isPositive ? "+" : ""}{trend.toFixed(1)}%
              </Typography>
            </Box>
          )}
        </Box>

        <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 0.5 }}>
          {title}
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 800, color: "text.primary", mb: 0.5, fontSize: { xs: "1.5rem", sm: "1.8rem" } }}>
          ${amount.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
        </Typography>
        <Typography variant="caption" sx={{ color: "text.secondary", textTransform: "none", letterSpacing: 0 }}>
          {subtitle}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default function SummaryCards() {
  const theme = useTheme();
  const { items } = useSelector((s) => s.transactions);

  const now = new Date();
  const thirtyDaysAgo = subDays(now, 30);
  const sixtyDaysAgo = subDays(now, 60);

  const recent = items.filter((t) => isAfter(parseISO(t.date), thirtyDaysAgo));
  const previous = items.filter((t) =>
    isAfter(parseISO(t.date), sixtyDaysAgo) && !isAfter(parseISO(t.date), thirtyDaysAgo)
  );

  const totalIncome = items.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = items.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;
  const savings = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

  const recentIncome = recent.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const recentExpense = recent.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const prevIncome = previous.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const prevExpense = previous.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  const incTrend = prevIncome > 0 ? ((recentIncome - prevIncome) / prevIncome) * 100 : 0;
  const expTrend = prevExpense > 0 ? ((recentExpense - prevExpense) / prevExpense) * 100 : 0;

  const cards = [
    {
      title: "Total Balance",
      amount: balance,
      subtitle: "Net of all transactions",
      icon: <AccountBalanceWalletRounded />,
      color: theme.palette.primary.main,
    },
    {
      title: "Total Income",
      amount: totalIncome,
      subtitle: "All time earnings",
      icon: <TrendingUpRounded />,
      color: theme.palette.success.main,
      trend: incTrend,
    },
    {
      title: "Total Expenses",
      amount: totalExpense,
      subtitle: "All time spending",
      icon: <TrendingDownRounded />,
      color: theme.palette.error.main,
      trend: expTrend,
    },
    {
      title: "Savings Rate",
      amount: Math.max(0, savings),
      subtitle: "Of income saved",
      icon: <SavingsRounded />,
      color: theme.palette.info.main,
    },
  ];

  return (
    <Grid container spacing={2.5}>
      {cards.map((card, i) => (
        <Grid item xs={12} sm={6} lg={3} key={i}>
          <StatCard {...card} amount={card.title === "Savings Rate" ? savings : card.amount} />
        </Grid>
      ))}
    </Grid>
  );
}
