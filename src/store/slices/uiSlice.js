import { createSlice } from "@reduxjs/toolkit";

const loadRole = () => {
  try { return localStorage.getItem("fintrack_role") || "viewer"; } catch { return "viewer"; }
};
const loadTheme = () => {
  try { return localStorage.getItem("fintrack_theme") || "dark"; } catch { return "dark"; }
};

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    role: loadRole(),
    themeMode: loadTheme(),
    sidebarOpen: true,
  },
  reducers: {
    setRole: (state, action) => {
      state.role = action.payload;
      try { localStorage.setItem("fintrack_role", action.payload); } catch {}
    },
    toggleTheme: (state) => {
      state.themeMode = state.themeMode === "dark" ? "light" : "dark";
      try { localStorage.setItem("fintrack_theme", state.themeMode); } catch {}
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },
  },
});

export const { setRole, toggleTheme, toggleSidebar, setSidebarOpen } = uiSlice.actions;
export default uiSlice.reducer;
