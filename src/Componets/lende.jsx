// src/pages/CalendarPage.jsx
import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { motion } from "framer-motion";

function CalendarPage() {
  const [value, setValue] = useState(new Date());

  // Example expenses with dates
  const expenses = [
    { id: 1, title: "Groceries", amount: 2500, date: "2025-09-05" },
    { id: 2, title: "Electricity Bill", amount: 1200, date: "2025-09-07" },
    { id: 3, title: "Internet", amount: 999, date: "2025-09-10" },
    { id: 4, title: "Snacks", amount: 200, date: "2025-09-18" },
  ];

  // Convert expense dates to Date objects
  const expenseDates = expenses.map(exp => new Date(exp.date).toDateString());

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-xl font-bold mb-4">📅 Expense Calendar</h1>

      {/* Calendar */}
      <div className="bg-white shadow-md rounded-xl p-4">
        <Calendar
          onChange={setValue}
          value={value}
          tileClassName={({ date }) =>
            expenseDates.includes(date.toDateString())
              ? "bg-red-100 rounded-full"
              : null
          }
        />
      </div>

      {/* Expense List for selected date */}
      <div className="bg-white shadow-md rounded-xl p-4 mt-6">
        <h2 className="text-lg font-semibold mb-3">
          Expenses on {value.toDateString()}
        </h2>
        <ul className="divide-y divide-gray-200">
          {expenses
            .filter(exp => new Date(exp.date).toDateString() === value.toDateString())
            .map(exp => (
              <motion.li
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="flex justify-between items-center py-2"
              >
                <p>{exp.title}</p>
                <p className="font-semibold text-red-600">- ₹{exp.amount}</p>
              </motion.li>
            ))}
          {expenses.filter(
            exp => new Date(exp.date).toDateString() === value.toDateString()
          ).length === 0 && (
            <p className="text-gray-500 text-sm">No expenses recorded.</p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default CalendarPage;
