import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
  name: "filters",
  initialState: {
    search: "",
    type: "all",
    category: "all",
    dateRange: "6m",
    sortBy: "date",
    sortOrder: "desc",
  },
  reducers: {
    setSearch: (state, action) => { state.search = action.payload; },
    setType: (state, action) => { state.type = action.payload; },
    setCategory: (state, action) => { state.category = action.payload; },
    setDateRange: (state, action) => { state.dateRange = action.payload; },
    setSortBy: (state, action) => { state.sortBy = action.payload; },
    setSortOrder: (state, action) => { state.sortOrder = action.payload; },
    resetFilters: (state) => {
      state.search = "";
      state.type = "all";
      state.category = "all";
      state.dateRange = "6m";
      state.sortBy = "date";
      state.sortOrder = "desc";
    },
  },
});

export const {
  setSearch, setType, setCategory, setDateRange,
  setSortBy, setSortOrder, resetFilters,
} = filtersSlice.actions;
export default filtersSlice.reducer;
