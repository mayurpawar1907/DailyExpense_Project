// src/store/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Featurs/auth/authslice";

const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default store;
