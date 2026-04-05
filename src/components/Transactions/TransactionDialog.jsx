import React, { useState, useEffect } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Box, MenuItem, ToggleButtonGroup,
  ToggleButton, Typography, useTheme, alpha, IconButton,
} from "@mui/material";
import { CloseRounded, AddRounded, EditRounded } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { addTransaction, updateTransaction } from "../../store/slices/transactionsSlice";
import { CATEGORIES } from "../../data/mockData";
import { format } from "date-fns";

const DEFAULT = {
  description: "",
  amount: "",
  category: "",
  type: "expense",
  date: format(new Date(), "yyyy-MM-dd"),
};

export default function TransactionDialog({ open, onClose, editData }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const isDark = theme.palette.mode === "dark";
  const isEdit = !!editData;

  const [form, setForm] = useState(DEFAULT);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editData) {
      setForm({ ...editData, amount: String(editData.amount) });
    } else {
      setForm(DEFAULT);
    }
    setErrors({});
  }, [editData, open]);

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = "Required";
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = "Must be > 0";
    if (!form.category) e.category = "Required";
    if (!form.date) e.date = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    if (isEdit) {
      dispatch(updateTransaction({ ...form, id: editData.id, amount: parseFloat(form.amount) }));
    } else {
      dispatch(addTransaction({ ...form, amount: parseFloat(form.amount) }));
    }
    onClose();
  };

  const cats = CATEGORIES[form.type] || [];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          background: isDark
            ? "linear-gradient(135deg, #111c35 0%, #0e1628 100%)"
            : theme.palette.background.paper,
          border: `1px solid ${theme.palette.divider}`,
        },
      }}
    >
      <DialogTitle sx={{ display: "flex", alignItems: "center", pb: 1 }}>
        <Box sx={{
          width: 36, height: 36, borderRadius: "10px", mr: 1.5,
          background: alpha(theme.palette.primary.main, 0.15),
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {isEdit
            ? <EditRounded sx={{ fontSize: 18, color: "primary.main" }} />
            : <AddRounded sx={{ fontSize: 18, color: "primary.main" }} />
          }
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          {isEdit ? "Edit Transaction" : "Add Transaction"}
        </Typography>
        <IconButton onClick={onClose} size="small" sx={{ ml: "auto", color: "text.secondary" }}>
          <CloseRounded fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          
          <ToggleButtonGroup
            value={form.type}
            exclusive
            onChange={(_, v) => v && setForm((f) => ({ ...f, type: v, category: "" }))}
            fullWidth size="small"
          >
            {["income", "expense"].map((t) => (
              <ToggleButton key={t} value={t} sx={{
                fontWeight: 700, textTransform: "capitalize", borderRadius: "10px !important",
                "&.Mui-selected": {
                  background: alpha(
                    t === "income" ? theme.palette.success.main : theme.palette.error.main, 0.15
                  ),
                  color: t === "income" ? "success.main" : "error.main",
                  borderColor: t === "income" ? theme.palette.success.main : theme.palette.error.main,
                },
              }}>
                {t}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>

          <TextField
            label="Description"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            error={!!errors.description}
            helperText={errors.description}
            fullWidth
          />

          <TextField
            label="Amount ($)"
            type="number"
            value={form.amount}
            onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
            error={!!errors.amount}
            helperText={errors.amount}
            fullWidth
            inputProps={{ min: 0, step: 0.01 }}
          />

          <TextField
            label="Category"
            select
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            error={!!errors.category}
            helperText={errors.category}
            fullWidth
          >
            {cats.map((c) => (
              <MenuItem key={c} value={c}>{c}</MenuItem>
            ))}
          </TextField>

          <TextField
            label="Date"
            type="date"
            value={form.date}
            onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
            error={!!errors.date}
            helperText={errors.date}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 1, gap: 1 }}>
        <Button onClick={onClose} variant="outlined" sx={{ flex: 1, borderRadius: 2 }}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" sx={{ flex: 1, borderRadius: 2 }}>
          {isEdit ? "Save Changes" : "Add Transaction"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
