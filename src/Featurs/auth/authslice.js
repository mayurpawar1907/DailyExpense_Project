// src/Featurs/auth/authslice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],          // Stores signup data
  isLoggedIn: false,  // Tracks login status
  currentUser: null,  // Stores logged in user info
  error: null,        // <-- Store error messages
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup: (state, action) => {
      const userExists = state.users.find(u => u.email === action.payload.email);
      if (!userExists) {
        state.users.push(action.payload);
        state.error = null; // Clear error
      } else {
        state.error = "User already exists!";
      }
    },
    login: (state, action) => {
      const user = state.users.find(
        u => u.email === action.payload.email && u.password === action.payload.password
      );
      if (user) {
        state.isLoggedIn = true;
        state.currentUser = user;
        state.error = null; // Clear error
      } else {
        state.error = "Invalid email or password!";
      }
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.currentUser = null;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { signup, login, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
