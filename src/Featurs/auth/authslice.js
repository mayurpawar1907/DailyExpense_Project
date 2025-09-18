// src/features/auth/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Load users from localStorage
const loadUsers = () => {
  try {
    const serializedUsers = localStorage.getItem("users");
    if (!serializedUsers) return [];
    return JSON.parse(serializedUsers);
  } catch (err) {
    console.error("Failed to load users", err);
    return [];
  }
};

// Save users to localStorage
const saveUsers = (users) => {
  try {
    localStorage.setItem("users", JSON.stringify(users));
  } catch (err) {
    console.error("Failed to save users", err);
  }
};

// Save current session
const saveSession = (session) => {
  try {
    localStorage.setItem("authSession", JSON.stringify(session));
  } catch (err) {
    console.error("Failed to save session", err);
  }
};

// Load current session
const loadSession = () => {
  try {
    const session = localStorage.getItem("authSession");
    if (!session) return { isLoggedIn: false, currentUser: null };
    return JSON.parse(session);
  } catch (err) {
    console.error("Failed to load session", err);
    return { isLoggedIn: false, currentUser: null };
  }
};

const initialState = {
  users: loadUsers(),
  ...loadSession(), // persist login state
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup: (state, action) => {
      const userExists = state.users.find(
        (u) => u.email === action.payload.email
      );
      if (!userExists) {
        state.users.push(action.payload);
        saveUsers(state.users);
        state.error = null;
      } else {
        state.error = "User already exists!";
      }
    },
    login: (state, action) => {
      const user = state.users.find(
        (u) =>
          u.email === action.payload.email &&
          u.password === action.payload.password
      );
      if (user) {
        state.isLoggedIn = true;
        state.currentUser = user;
        state.error = null;
        saveSession({ isLoggedIn: true, currentUser: user });
      } else {
        state.error = "Invalid email or password!";
      }
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.currentUser = null;
      state.error = null;
      localStorage.removeItem("authSession");
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { signup, login, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
