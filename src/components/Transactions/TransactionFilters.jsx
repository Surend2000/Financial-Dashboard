import React from "react";
import {
  Box, TextField, MenuItem, InputAdornment, Button, Chip,
  useTheme, alpha, Tooltip,
} from "@mui/material";
import {
  SearchRounded, FilterListRounded, SortRounded,
  RestartAltRounded,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import {
  setSearch, setType, setCategory, setDateRange,
  setSortBy, setSortOrder, resetFilters,
} from "../../store/slices/filtersSlice";
import { CATEGORIES } from "../../data/mockData";

const allCats = [...CATEGORIES.income, ...CATEGORIES.expense];

export default function TransactionFilters() {
  const dispatch = useDispatch();
  const filters = useSelector((s) => s.filters);

  const hasActive = filters.type !== "all" || filters.category !== "all"
    || filters.dateRange !== "6m" || filters.search !== "";

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, alignItems: "center" }}>
      
      <TextField
        placeholder="Search transactions…"
        value={filters.search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchRounded sx={{ fontSize: 18, color: "text.secondary" }} />
            </InputAdornment>
          ),
        }}
        sx={{ flexGrow: 1, minWidth: 200 }}
      />

      
      <TextField
        select
        value={filters.type}
        onChange={(e) => dispatch(setType(e.target.value))}
        sx={{ minWidth: 120 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <FilterListRounded sx={{ fontSize: 16, color: "text.secondary" }} />
            </InputAdornment>
          ),
        }}
      >
        <MenuItem value="all">All Types</MenuItem>
        <MenuItem value="income">Income</MenuItem>
        <MenuItem value="expense">Expense</MenuItem>
      </TextField>

     
      <TextField
        select
        value={filters.category}
        onChange={(e) => dispatch(setCategory(e.target.value))}
        sx={{ minWidth: 140 }}
      >
        <MenuItem value="all">All Categories</MenuItem>
        {allCats.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
      </TextField>

      
      <TextField
        select
        value={filters.dateRange}
        onChange={(e) => dispatch(setDateRange(e.target.value))}
        sx={{ minWidth: 120 }}
      >
        {[
          { value: "7d", label: "Last 7 days" },
          { value: "30d", label: "Last 30 days" },
          { value: "3m", label: "Last 3 months" },
          { value: "6m", label: "Last 6 months" },
          { value: "all", label: "All time" },
        ].map((o) => <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>)}
      </TextField>

     
      <TextField
        select
        value={`${filters.sortBy}-${filters.sortOrder}`}
        onChange={(e) => {
          const [by, ord] = e.target.value.split("-");
          dispatch(setSortBy(by));
          dispatch(setSortOrder(ord));
        }}
        sx={{ minWidth: 150 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SortRounded sx={{ fontSize: 16, color: "text.secondary" }} />
            </InputAdornment>
          ),
        }}
      >
        <MenuItem value="date-desc">Date (Newest)</MenuItem>
        <MenuItem value="date-asc">Date (Oldest)</MenuItem>
        <MenuItem value="amount-desc">Amount (High→Low)</MenuItem>
        <MenuItem value="amount-asc">Amount (Low→High)</MenuItem>
      </TextField>

     
      {hasActive && (
        <Tooltip title="Reset filters">
          <Button
            startIcon={<RestartAltRounded />}
            onClick={() => dispatch(resetFilters())}
            variant="outlined"
            size="small"
            color="error"
            sx={{ height: 40, borderRadius: 2 }}
          >
            Reset
          </Button>
        </Tooltip>
      )}
    </Box>
  );
}
