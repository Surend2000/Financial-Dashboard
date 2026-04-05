import { useState } from "react";
import {
  Box, Typography, Button, Chip, useTheme, alpha,
} from "@mui/material";
import { AddRounded, LockRounded } from "@mui/icons-material";
import { useSelector } from "react-redux";
import TransactionFilters from "../components/Transactions/TransactionFilters";
import TransactionList from "../components/Transactions/TransactionList";
import TransactionDialog from "../components/Transactions/TransactionDialog";

export default function TransactionsPage() {
  const theme = useTheme();
  const { role } = useSelector((s) => s.ui);
  const { items } = useSelector((s) => s.transactions);
  const isAdmin = role === "admin";
  const [dialogOpen, setDialogOpen] = useState(false);

  const totalIncome = items.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = items.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
     
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
            {items.length} total records
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>
            Transactions
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 1.5, alignItems: "center", flexWrap: "wrap" }}>
          <Chip
            label={`Income: $${totalIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
            sx={{
              fontWeight: 700,
              background: alpha(theme.palette.success.main, 0.12),
              color: "success.main",
            }}
          />
          <Chip
            label={`Expenses: $${totalExpense.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
            sx={{
              fontWeight: 700,
              background: alpha(theme.palette.error.main, 0.12),
              color: "error.main",
            }}
          />
          {isAdmin ? (
            <Button
              variant="contained"
              startIcon={<AddRounded />}
              onClick={() => setDialogOpen(true)}
              sx={{ borderRadius: 2 }}
            >
              Add Transaction
            </Button>
          ) : (
            <Chip
              icon={<LockRounded sx={{ fontSize: "0.9rem !important" }} />}
              label="View Only"
              variant="outlined"
              sx={{ fontWeight: 600, fontSize: "0.78rem" }}
            />
          )}
        </Box>
      </Box>

     
      <TransactionFilters />

     
      <TransactionList isAdmin={isAdmin} />

    
      <TransactionDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        editData={null}
      />
    </Box>
  );
}
