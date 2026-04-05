
import {
  Card, CardContent, Typography, Box, useTheme, alpha, Chip, Button,
} from "@mui/material";
import {
  ArrowUpwardRounded, ArrowDownwardRounded, ArrowForwardRounded,
} from "@mui/icons-material";
import { useSelector } from "react-redux";
import { format, parseISO } from "date-fns";
import { useNavigate } from "react-router-dom";

export default function RecentTransactions() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const navigate = useNavigate();
  const { items } = useSelector((s) => s.transactions);
  const recent = items.slice(0, 7);

  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2.5 }}>
          <Box>
            <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
              Latest Activity
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Recent Transactions
            </Typography>
          </Box>
          <Button
            size="small"
            endIcon={<ArrowForwardRounded />}
            onClick={() => navigate("/transactions")}
            sx={{ textTransform: "none", fontWeight: 600, fontSize: "0.8rem" }}
          >
            View All
          </Button>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {recent.length === 0 ? (
            <Box sx={{ textAlign: "center", py: 4 }}>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                No transactions yet.
              </Typography>
            </Box>
          ) : (
            recent.map((txn) => (
              <Box
                key={txn.id}
                sx={{
                  display: "flex", alignItems: "center", gap: 1.5,
                  p: 1.2, borderRadius: 2,
                  background: alpha(
                    txn.type === "income"
                      ? theme.palette.success.main
                      : theme.palette.error.main,
                    0.04
                  ),
                  border: `1px solid ${alpha(
                    txn.type === "income"
                      ? theme.palette.success.main
                      : theme.palette.error.main,
                    isDark ? 0.12 : 0.08
                  )}`,
                  transition: "background 0.15s",
                  "&:hover": {
                    background: alpha(
                      txn.type === "income"
                        ? theme.palette.success.main
                        : theme.palette.error.main,
                      0.08
                    ),
                  },
                }}
              >
                <Box sx={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: alpha(
                    txn.type === "income" ? theme.palette.success.main : theme.palette.error.main,
                    0.15
                  ),
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  {txn.type === "income"
                    ? <ArrowUpwardRounded sx={{ fontSize: 14, color: "success.main" }} />
                    : <ArrowDownwardRounded sx={{ fontSize: 14, color: "error.main" }} />
                  }
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, fontSize: "0.82rem", noWrap: true }}>
                    {txn.description}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary", textTransform: "none", letterSpacing: 0 }}>
                    {txn.category} · {format(parseISO(txn.date), "MMM d")}
                  </Typography>
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 700,
                    color: txn.type === "income" ? "success.main" : "error.main",
                    flexShrink: 0, fontSize: "0.85rem",
                  }}
                >
                  {txn.type === "income" ? "+" : "-"}${txn.amount.toFixed(2)}
                </Typography>
              </Box>
            ))
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
