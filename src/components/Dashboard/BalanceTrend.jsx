import React, { useMemo } from "react";
import { Card, CardContent, Typography, Box, useTheme, alpha } from "@mui/material";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from "recharts";
import { useSelector } from "react-redux";
import { format, eachMonthOfInterval, subMonths } from "date-fns";

const CustomTooltip = ({ active, payload, label }) => {
  const theme = useTheme();
  if (!active || !payload?.length) return null;
  return (
    <Box sx={{
      background: theme.palette.background.paper,
      border: `1px solid ${theme.palette.divider}`,
      borderRadius: 2, p: 1.5, boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
    }}>
      <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 0.5 }}>
        {label}
      </Typography>
      {payload.map((p) => (
        <Box key={p.name} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box sx={{ width: 8, height: 8, borderRadius: "50%", background: p.color }} />
          <Typography variant="body2" sx={{ fontWeight: 600, color: p.color }}>
            ${p.value?.toLocaleString("en-US", { maximumFractionDigits: 0 })}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

export default function BalanceTrend() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const { items } = useSelector((s) => s.transactions);

  const data = useMemo(() => {
    const now = new Date();
    const months = eachMonthOfInterval({ start: subMonths(now, 5), end: now });

    return months.map((month) => {
      const monthStr = format(month, "yyyy-MM");
      const monthTxns = items.filter((t) => t.date.startsWith(monthStr));
      const income = monthTxns.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
      const expense = monthTxns.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
      return {
        month: format(month, "MMM"),
        income: Math.round(income),
        expense: Math.round(expense),
        net: Math.round(income - expense),
      };
    });
  }, [items]);

  const primaryColor = isDark ? "#4FFFB0" : "#0052CC";
  const errorColor = isDark ? "#FF5C7A" : "#DE350B";
  const infoColor = isDark ? "#7B61FF" : "#6B46C1";

  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
          <Box>
            <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
              6-Month Overview
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Balance Trend
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 2 }}>
            {[
              { label: "Income", color: primaryColor },
              { label: "Expense", color: errorColor },
              { label: "Net", color: infoColor },
            ].map(({ label, color }) => (
              <Box key={label} sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
                <Typography variant="caption" sx={{ color: "text.secondary", textTransform: "none", letterSpacing: 0 }}>
                  {label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={primaryColor} stopOpacity={0.25} />
                <stop offset="95%" stopColor={primaryColor} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={errorColor} stopOpacity={0.2} />
                <stop offset="95%" stopColor={errorColor} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={infoColor} stopOpacity={0.25} />
                <stop offset="95%" stopColor={infoColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.5)} />
            <XAxis
              dataKey="month"
              tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={0} stroke={theme.palette.divider} />
            <Area type="monotone" dataKey="income" stroke={primaryColor} strokeWidth={2} fill="url(#incomeGrad)" dot={{ r: 3, fill: primaryColor }} />
            <Area type="monotone" dataKey="expense" stroke={errorColor} strokeWidth={2} fill="url(#expenseGrad)" dot={{ r: 3, fill: errorColor }} />
            <Area type="monotone" dataKey="net" stroke={infoColor} strokeWidth={2} fill="url(#netGrad)" dot={{ r: 3, fill: infoColor }} strokeDasharray="5 3" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
