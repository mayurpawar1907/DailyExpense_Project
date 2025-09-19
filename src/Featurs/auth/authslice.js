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
  userdetails: null, // 🔹 extra field for profile/details
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup: (state, action) => {
      const userExists = state.users.find(
        (u) => u.email.toLowerCase() === action.payload.email.toLowerCase()
      );

      if (!userExists) {
        const newUser = {
          ...action.payload,
          id: Date.now(), // assign unique id
        };
        state.users.push(newUser);
        saveUsers(state.users);
        state.error = null;
      } else {
        state.error = "User already exists!";
      }
    },

    login: (state, action) => {
      const user = state.users.find(
        (u) =>
          u.email.toLowerCase() === action.payload.email.toLowerCase() &&
          u.password === action.payload.password
      );

      if (user) {
        state.isLoggedIn = true;
        state.currentUser = user;
        state.userdetails = user; // 🔹 also set as userdetails
        state.error = null;
        saveSession({ isLoggedIn: true, currentUser: user });
      } else {
        state.error = "Invalid email or password!";
      }
    },

    logout: (state) => {
      state.isLoggedIn = false;
      state.currentUser = null;
      state.userdetails = null; // 🔹 clear details
      state.error = null;
      localStorage.removeItem("authSession");
    },

    setUserDetails: (state, action) => {
      // ✅ Update local state
      state.userdetails = { ...state.userdetails, ...action.payload };
      state.currentUser = { ...state.currentUser, ...action.payload };

      // ✅ Update user in the users[] array
      const userIndex = state.users.findIndex(
        (u) => u.id === state.currentUser?.id
      );
      if (userIndex !== -1) {
        state.users[userIndex] = state.currentUser;
        saveUsers(state.users);
      }

      // ✅ Persist new session
      saveSession({ isLoggedIn: state.isLoggedIn, currentUser: state.currentUser });
    },

    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { signup, login, logout, clearError, setUserDetails } =
  authSlice.actions;
export default authSlice.reducer;
