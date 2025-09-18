// src/store/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Featurs/auth/authslice"
import expenseReducer from "./Featurs/expense/expenseSlice"

// Configure the store
const store = configureStore({
  reducer: {
    auth: authReducer,
    expense: expenseReducer,
  },
});

export default store;
