// src/Featurs/expense/expenseSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Load expenses from localStorage if available
const storedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];

const initialState = {
  expenses: storedExpenses,
};

const expenseSlice = createSlice({
  name: "expense",
  initialState,
  reducers: {
    addExpense: (state, action) => {
      state.expenses.push(action.payload);
      localStorage.setItem("expenses", JSON.stringify(state.expenses));
    },
    removeExpense: (state, action) => {
      state.expenses = state.expenses.filter(
        (expense, idx) => idx !== action.payload
      );
      localStorage.setItem("expenses", JSON.stringify(state.expenses));
    },
    clearExpenses: (state) => {
      state.expenses = [];
      localStorage.removeItem("expenses");
    },
  },
});

export const { addExpense, removeExpense, clearExpenses } = expenseSlice.actions;
export default expenseSlice.reducer;
