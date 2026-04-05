import React, { useMemo } from "react";
import {
  Grid, Card, CardContent, Typography, Box, useTheme, alpha,
  LinearProgress,
} from "@mui/material";
import {
  EmojiEventsRounded, TrendingUpRounded, TrendingDownRounded,
   InfoRounded,
} from "@mui/icons-material";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, 
} from "recharts";
import { useSelector } from "react-redux";
import { format, parseISO, subMonths, startOfMonth } from "date-fns";

function InsightCard({ icon, title, value, subtitle, color, type = "info" }) {
  const theme = useTheme();
  

  const typeConfig = {
    success: { bg: alpha(theme.palette.success.main, 0.1), border: alpha(theme.palette.success.main, 0.2) },
    warning: { bg: alpha(theme.palette.warning.main, 0.1), border: alpha(theme.palette.warning.main, 0.2) },
    error: { bg: alpha(theme.palette.error.main, 0.1), border: alpha(theme.palette.error.main, 0.2) },
    info: { bg: alpha(theme.palette.info.main, 0.08), border: alpha(theme.palette.info.main, 0.15) },
  };

  const cfg = typeConfig[type];

  return (
    <Card sx={{ height: "100%", background: `${cfg.bg} !important`, border: `1px solid ${cfg.border} !important` }}>
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
          <Box sx={{
            width: 40, height: 40, borderRadius: "10px", flexShrink: 0,
            background: alpha(color || theme.palette.primary.main, 0.15),
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {React.cloneElement(icon, { sx: { fontSize: 20, color: color || "primary.main" } })}
          </Box>
          <Box>
            <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 0.3 }}>
              {title}
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "1.1rem", lineHeight: 1.2 }}>
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="caption" sx={{ color: "text.secondary", textTransform: "none", letterSpacing: 0, mt: 0.3, display: "block" }}>
                {subtitle}
              </Typography>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default function InsightsPanel() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const { items } = useSelector((s) => s.transactions);

  const insights = useMemo(() => {
    const now = new Date();
    const thisMonthStart = startOfMonth(now);
    const lastMonthStart = startOfMonth(subMonths(now, 1));
    const twoMonthsStart = startOfMonth(subMonths(now, 2));

    const thisMonth = items.filter((t) => parseISO(t.date) >= thisMonthStart);
    const lastMonth = items.filter((t) =>
      parseISO(t.date) >= lastMonthStart && parseISO(t.date) < thisMonthStart
    );

    const thisIncome = thisMonth.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const thisExpense = thisMonth.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const lastIncome = lastMonth.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const lastExpense = lastMonth.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

    
    const expByCat = {};
    items.filter((t) => t.type === "expense").forEach((t) => {
      expByCat[t.category] = (expByCat[t.category] || 0) + t.amount;
    });
    const topCat = Object.entries(expByCat).sort((a, b) => b[1] - a[1])[0];
    const totalExp = Object.values(expByCat).reduce((s, v) => s + v, 0);

   
    const months = Array.from({ length: 6 }, (_, i) => {
      const month = subMonths(now, 5 - i);
      const monthStr = format(month, "yyyy-MM");
      const monthItems = items.filter((t) => t.date.startsWith(monthStr));
      return {
        month: format(month, "MMM"),
        income: Math.round(monthItems.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0)),
        expense: Math.round(monthItems.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0)),
      };
    });

    
    const savingsRate = thisIncome > 0 ? ((thisIncome - thisExpense) / thisIncome) * 100 : 0;
    const expChangePct = lastExpense > 0 ? ((thisExpense - lastExpense) / lastExpense) * 100 : 0;
    const incChangePct = lastIncome > 0 ? ((thisIncome - lastIncome) / lastIncome) * 100 : 0;

    
    const daysInMonth = now.getDate();
    const avgDaily = thisExpense / daysInMonth;

    return {
      topCat, totalExp, months, savingsRate, expChangePct, incChangePct,
      thisExpense, thisIncome, lastExpense, lastIncome, avgDaily,
      catBreakdown: Object.entries(expByCat)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([name, value]) => ({ name, value: Math.round(value), pct: (value / totalExp) * 100 })),
    };
  }, [items]);

  const barColor = isDark ? "#7B61FF" : "#6B46C1";
  const barColor2 = isDark ? "#4FFFB0" : "#0052CC";

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
     
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <InsightCard
            icon={<EmojiEventsRounded />}
            title="Top Spending Category"
            value={insights.topCat?.[0] || "—"}
            subtitle={insights.topCat ? `$${insights.topCat[1].toLocaleString(undefined, { maximumFractionDigits: 0 })} (${((insights.topCat[1] / insights.totalExp) * 100).toFixed(1)}% of total)` : "No data"}
            color={theme.palette.warning.main}
            type="warning"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <InsightCard
            icon={<TrendingUpRounded />}
            title="This Month's Savings Rate"
            value={`${Math.max(0, insights.savingsRate).toFixed(1)}%`}
            subtitle={insights.savingsRate >= 20 ? "Great — above 20% target!" : insights.savingsRate < 0 ? "Spending exceeds income" : "Below 20% target"}
            color={insights.savingsRate >= 20 ? theme.palette.success.main : theme.palette.error.main}
            type={insights.savingsRate >= 20 ? "success" : insights.savingsRate < 0 ? "error" : "warning"}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <InsightCard
            icon={insights.expChangePct <= 0 ? <TrendingDownRounded /> : <TrendingUpRounded />}
            title="Expense vs Last Month"
            value={`${insights.expChangePct >= 0 ? "+" : ""}${insights.expChangePct.toFixed(1)}%`}
            subtitle={`$${insights.thisExpense.toFixed(0)} vs $${insights.lastExpense.toFixed(0)} last month`}
            color={insights.expChangePct <= 0 ? theme.palette.success.main : theme.palette.error.main}
            type={insights.expChangePct <= 0 ? "success" : "error"}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <InsightCard
            icon={<InfoRounded />}
            title="Avg Daily Spending"
            value={`$${insights.avgDaily.toFixed(0)}`}
            subtitle="This month so far"
            color={theme.palette.info.main}
            type="info"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
                Month-by-Month
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                Income vs Expenses Comparison
              </Typography>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={insights.months} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.5)} vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: theme.palette.text.secondary, fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: theme.palette.text.secondary, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{
                      background: theme.palette.background.paper,
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 8,
                    }}
                    formatter={(v, name) => [`$${v.toLocaleString()}`, name.charAt(0).toUpperCase() + name.slice(1)]}
                  />
                  <Bar dataKey="income" fill={barColor2} radius={[6, 6, 0, 0]} name="income" />
                  <Bar dataKey="expense" fill={barColor} radius={[6, 6, 0, 0]} name="expense" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        
        <Grid item xs={12} md={5}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
                All Time
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2.5 }}>
                Category Breakdown
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {insights.catBreakdown.map((cat, i) => {
                  const colors = isDark
                    ? ["#4FFFB0", "#7B61FF", "#FF5C7A", "#FFB547", "#00D4FF", "#FF8C42"]
                    : ["#0052CC", "#6B46C1", "#DE350B", "#FF8B00", "#00875A", "#E91E63"];
                  const color = colors[i % colors.length];
                  return (
                    <Box key={cat.name}>
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, fontSize: "0.82rem" }}>
                          {cat.name}
                        </Typography>
                        <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                          <Typography variant="caption" sx={{ color: "text.secondary", textTransform: "none", letterSpacing: 0 }}>
                            {cat.pct.toFixed(1)}%
                          </Typography>
                          <Typography variant="caption" sx={{ fontWeight: 700, color: "text.primary", textTransform: "none", letterSpacing: 0 }}>
                            ${cat.value.toLocaleString()}
                          </Typography>
                        </Box>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={cat.pct}
                        sx={{
                          background: alpha(color, 0.15),
                          "& .MuiLinearProgress-bar": { background: color },
                          height: 7,
                        }}
                      />
                    </Box>
                  );
                })}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
             Key Observations
          </Typography>
          <Grid container spacing={2}>
            {[
              insights.savingsRate >= 20
                ? { text: `You're saving ${insights.savingsRate.toFixed(1)}% of your income this month — excellent financial health!`, itype: "success" }
                : { text: `Your savings rate is ${Math.max(0, insights.savingsRate).toFixed(1)}% — aim for at least 20% to build a healthy emergency fund.`, type: "warning" },
              insights.topCat
                ? { text: `"${insights.topCat[0]}" is your biggest expense at ${((insights.topCat[1] / insights.totalExp) * 100).toFixed(1)}% of total spending. Review if this aligns with your goals.`,  type: "info" }
                : null,
              insights.expChangePct > 10
                ? { text: `Your expenses jumped ${insights.expChangePct.toFixed(1)}% compared to last month. Consider reviewing non-essential spending.`, type: "warning" }
                : { text: `Your spending is well controlled — ${Math.abs(insights.expChangePct).toFixed(1)}% ${insights.expChangePct <= 0 ? "lower" : "higher"} than last month.`,  type: "success" },
              { text: `You're spending an average of $${insights.avgDaily.toFixed(0)}/day this month. Over a year, that projects to $${(insights.avgDaily * 365).toFixed(0)}.`, type: "info" },
            ].filter(Boolean).map((obs, i) => (
              <Grid item xs={12} sm={6} key={i}>
                <Box sx={{
                  p: 2, borderRadius: 2,
                  background: alpha(
                    obs.type === "success" ? theme.palette.success.main
                      : obs.type === "warning" ? theme.palette.warning.main
                      : theme.palette.info.main,
                    0.07
                  ),
                  border: `1px solid ${alpha(
                    obs.type === "success" ? theme.palette.success.main
                      : obs.type === "warning" ? theme.palette.warning.main
                      : theme.palette.info.main,
                    0.15
                  )}`,
                }}>
                  <Typography variant="body2" sx={{ fontSize: "0.85rem", lineHeight: 1.5 }}>
                    {obs.icon} {obs.text}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}
