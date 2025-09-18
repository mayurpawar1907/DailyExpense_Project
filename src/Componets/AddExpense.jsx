// src/components/AddExpense.jsx
import React from "react";
import logo from "../assets/logo.png";

function AddExpense() {
  return (
    <nav className="w-full flex items-center mt-4 px-4">
      <div id="logo">
        <img src={logo} alt="Logo" className="h-6" /> {/* h-6 = 24px, similar to your previous 22px */}
      </div>
    </nav>
  );
}

export default AddExpense;
