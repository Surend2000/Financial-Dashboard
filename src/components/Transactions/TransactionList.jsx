import React, { useMemo, useState } from "react";
import {
  Card,  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Typography, Box, Chip, IconButton,
  useTheme, alpha, Tooltip, TablePagination, 
} from "@mui/material";
import {
  EditRounded, DeleteRounded, ArrowUpwardRounded,
  ArrowDownwardRounded, InboxRounded,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { deleteTransaction } from "../../store/slices/transactionsSlice";
import { format, parseISO, subDays, subMonths } from "date-fns";
import TransactionDialog from "./TransactionDialog";

const CAT_COLORS = {
  Salary: "#4FFFB0", Freelance: "#00D4FF", Investment: "#7B61FF",
  Bonus: "#FFB547", Refund: "#A8FF78",
  Housing: "#FF5C7A", "Food & Dining": "#FF8C42", Transportation: "#FFB547",
  Entertainment: "#7B61FF", Healthcare: "#00D4FF", Shopping: "#FF6B9D",
  Utilities: "#4FFFB0", Education: "#A8FF78",
};
const CAT_COLORS_LIGHT = {
  Salary: "#00875A", Freelance: "#0065FF", Investment: "#6B46C1",
  Bonus: "#FF8B00", Refund: "#00875A",
  Housing: "#DE350B", "Food & Dining": "#FF5722", Transportation: "#FF8B00",
  Entertainment: "#6B46C1", Healthcare: "#0065FF", Shopping: "#E91E63",
  Utilities: "#00875A", Education: "#2196F3",
};

function getDateCutoff(range) {
  const now = new Date();
  if (range === "7d") return subDays(now, 7);
  if (range === "30d") return subDays(now, 30);
  if (range === "3m") return subMonths(now, 3);
  if (range === "6m") return subMonths(now, 6);
  return null;
}

export default function TransactionList({ isAdmin }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const dispatch = useDispatch();
  const { items } = useSelector((s) => s.transactions);
  const filters = useSelector((s) => s.filters);

  const [editData, setEditData] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const COLORS = isDark ? CAT_COLORS : CAT_COLORS_LIGHT;
  const cutoff = getDateCutoff(filters.dateRange);

  const filtered = useMemo(() => {
    let result = [...items];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter((t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    }
    if (filters.type !== "all") result = result.filter((t) => t.type === filters.type);
    if (filters.category !== "all") result = result.filter((t) => t.category === filters.category);
    if (cutoff) result = result.filter((t) => parseISO(t.date) >= cutoff);
    result.sort((a, b) => {
      if (filters.sortBy === "date") {
        const diff = new Date(a.date) - new Date(b.date);
        return filters.sortOrder === "asc" ? diff : -diff;
      }
      const diff = a.amount - b.amount;
      return filters.sortOrder === "asc" ? diff : -diff;
    });
    return result;
  }, [items, filters, cutoff]);

  const paginated = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleEdit = (txn) => {
    setEditData(txn);
    setDialogOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this transaction?")) dispatch(deleteTransaction(id));
  };

  return (
    <>
      <Card sx={{ "& .MuiCard-root:hover": { transform: "none" } }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Type</TableCell>
                <TableCell align="right">Amount</TableCell>
                {isAdmin && <TableCell align="center">Actions</TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {paginated.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={isAdmin ? 6 : 5}>
                    <Box sx={{ textAlign: "center", py: 6 }}>
                      <InboxRounded sx={{ fontSize: 48, color: "text.muted", mb: 1.5 }} />
                      <Typography variant="body1" sx={{ color: "text.secondary", fontWeight: 600 }}>
                        No transactions found
                      </Typography>
                      <Typography variant="caption" sx={{ color: "text.muted", textTransform: "none", letterSpacing: 0 }}>
                        Try adjusting your filters
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                paginated.map((txn) => (
                  <TableRow
                    key={txn.id}
                    sx={{
                      "&:hover": {
                        background: alpha(theme.palette.primary.main, 0.04),
                      },
                      transition: "background 0.15s",
                    }}
                  >
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600, fontSize: "0.82rem" }}>
                        {format(parseISO(txn.date), "MMM d, yyyy")}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Box sx={{
                          width: 28, height: 28, borderRadius: "50%",
                          background: alpha(
                            txn.type === "income" ? theme.palette.success.main : theme.palette.error.main,
                            0.12
                          ),
                          display: "flex", alignItems: "center", justifyContent: "center",
                          flexShrink: 0,
                        }}>
                          {txn.type === "income"
                            ? <ArrowUpwardRounded sx={{ fontSize: 12, color: "success.main" }} />
                            : <ArrowDownwardRounded sx={{ fontSize: 12, color: "error.main" }} />
                          }
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 500, fontSize: "0.85rem" }}>
                          {txn.description}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={txn.category}
                        size="small"
                        sx={{
                          background: alpha(COLORS[txn.category] || theme.palette.primary.main, isDark ? 0.15 : 0.1),
                          color: COLORS[txn.category] || theme.palette.primary.main,
                          fontWeight: 600,
                          fontSize: "0.7rem",
                          height: 22,
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={txn.type}
                        size="small"
                        sx={{
                          background: alpha(
                            txn.type === "income" ? theme.palette.success.main : theme.palette.error.main,
                            0.12
                          ),
                          color: txn.type === "income" ? "success.main" : "error.main",
                          fontWeight: 700,
                          fontSize: "0.68rem",
                          height: 20,
                          textTransform: "capitalize",
                        }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 700,
                          color: txn.type === "income" ? "success.main" : "error.main",
                          fontSize: "0.9rem",
                        }}
                      >
                        {txn.type === "income" ? "+" : "-"}${txn.amount.toFixed(2)}
                      </Typography>
                    </TableCell>
                    {isAdmin && (
                      <TableCell align="center">
                        <Box sx={{ display: "flex", justifyContent: "center", gap: 0.5 }}>
                          <Tooltip title="Edit">
                            <IconButton
                              size="small"
                              onClick={() => handleEdit(txn)}
                              sx={{ color: "text.secondary", "&:hover": { color: "primary.main" } }}
                            >
                              <EditRounded sx={{ fontSize: 16 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton
                              size="small"
                              onClick={() => handleDelete(txn.id)}
                              sx={{ color: "text.secondary", "&:hover": { color: "error.main" } }}
                            >
                              <DeleteRounded sx={{ fontSize: 16 }} />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={filtered.length}
          page={page}
          onPageChange={(_, p) => setPage(p)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
          rowsPerPageOptions={[10, 25, 50]}
          sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
        />
      </Card>

      <TransactionDialog
        open={dialogOpen}
        onClose={() => { setDialogOpen(false); setEditData(null); }}
        editData={editData}
      />
    </>
  );
}
