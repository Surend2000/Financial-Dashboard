import { createSlice } from "@reduxjs/toolkit";
import { INITIAL_TRANSACTIONS } from "../../data/mockData";
import { format } from "date-fns";

const loadFromStorage = () => {
  try {
    const saved = localStorage.getItem("fintrack_transactions");
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  } catch {
    return INITIAL_TRANSACTIONS;
  }
};

const saveToStorage = (transactions) => {
  try {
    localStorage.setItem("fintrack_transactions", JSON.stringify(transactions));
  } catch (err) {
    console.log(err);
  }
};

const generateId = () => Math.random().toString(36).substr(2, 9);

const transactionsSlice = createSlice({
  name: "transactions",
  initialState: {
    items: loadFromStorage(),
  },
  reducers: {
    addTransaction: (state, action) => {
      const newTxn = {
        ...action.payload,
        id: generateId(),
        date: action.payload.date || format(new Date(), "yyyy-MM-dd"),
        amount: parseFloat(action.payload.amount),
      };
      state.items = [newTxn, ...state.items];
      saveToStorage(state.items);
    },
    updateTransaction: (state, action) => {
      const idx = state.items.findIndex((t) => t.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = {
          ...action.payload,
          amount: parseFloat(action.payload.amount),
        };
        saveToStorage(state.items);
      }
    },
    deleteTransaction: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
      saveToStorage(state.items);
    },
    resetTransactions: (state) => {
      state.items = INITIAL_TRANSACTIONS;
      saveToStorage(state.items);
    },
  },
});

export const {
  addTransaction,
  updateTransaction,
  deleteTransaction,
  resetTransactions,
} = transactionsSlice.actions;
export default transactionsSlice.reducer;
