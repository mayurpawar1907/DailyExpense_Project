// src/pages/Dashboard.jsx
import React, { useState } from "react";
import {
  FaWallet,
  FaGlobe,
  FaSave,
  FaShoppingCart,
  FaTrash,
  FaEdit,
  FaArrowLeft,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Componets/Sidebar";

function Dashboard() {
  const navigate = useNavigate();

  const [monthlySalary, setMonthlySalary] = useState(50000);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const expenses = [
    {
      id: 1,
      date: "29/07/2023",
      item: "Birthday Gift",
      price: 15000,
      paymentType: "Cash",
      expenseBy: "Rahul",
      priority: "Fixed",
    },
    {
      id: 2,
      date: "30/07/2023",
      item: "Groceries",
      price: 5000,
      paymentType: "UPI",
      expenseBy: "Rahul",
      priority: "Variable",
    },
    {
      id: 3,
      date: "30/07/2023",
      item: "Snacks",
      price: 300,
      paymentType: "Cash",
      expenseBy: "Rahul",
      priority: "Variable",
    },
    {
      id: 4,
      date: "31/07/2023",
      item: "Petrol",
      price: 2000,
      paymentType: "Cash",
      expenseBy: "Rahul",
      priority: "Fixed",
    },
    {
      id: 5,
      date: "01/08/2023",
      item: "Dining Out",
      price: 2500,
      paymentType: "Card",
      expenseBy: "Rahul",
      priority: "Variable",
    },
    {
      id: 6,
      date: "01/08/2023",
      item: "Books",
      price: 800,
      paymentType: "Cash",
      expenseBy: "Rahul",
      priority: "Variable",
    },
    {
      id: 7,
      date: "02/08/2023",
      item: "Medicine",
      price: 1200,
      paymentType: "UPI",
      expenseBy: "Rahul",
      priority: "Fixed",
    },
  ];

  const today = "30/07/2023";
  const todayExpense = expenses
    .filter((exp) => exp.date === today)
    .reduce((sum, exp) => sum + exp.price, 0);
  const monthlyExpense = expenses.reduce((sum, exp) => sum + exp.price, 0);
  const remainingBalance = monthlySalary - monthlyExpense;

  // --- New Section Data ---
  const recentExpenses = [...expenses].slice(-3).reverse(); // last 3
  const highExpenses = [...expenses]
    .sort((a, b) => b.price - a.price)
    .slice(0, 3); // top 3

  // Pagination
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = expenses.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(expenses.length / rowsPerPage);

  const changePage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-2xl font-bold text-gray-800">
            Expense Dashboard
          </h1>
          <button
            onClick={() => navigate("/home")}
            className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 shadow"
          >
            <FaArrowLeft /> Back
          </button>
        </div>

        {/* Stat Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div
            onClick={() => navigate("/dashboard/details/today")}
            className="flex items-center justify-between p-5 bg-blue-100 rounded-xl shadow-md cursor-pointer hover:shadow-lg transition"
          >
            <div>
              <p className="text-sm text-blue-700">Today's Expense</p>
              <h3 className="text-xl font-semibold text-blue-900">
                Rs. {todayExpense}
              </h3>
            </div>
            <FaWallet className="text-3xl text-blue-500" />
          </div>

          <div
            onClick={() => navigate("/dashboard/details/monthly")}
            className="flex items-center justify-between p-5 bg-purple-100 rounded-xl shadow-md cursor-pointer hover:shadow-lg transition"
          >
            <div>
              <p className="text-sm text-purple-700">Monthly Expense</p>
              <h3 className="text-xl font-semibold text-purple-900">
                Rs. {monthlyExpense}
              </h3>
            </div>
            <FaGlobe className="text-3xl text-purple-500" />
          </div>

          <div
            onClick={() => navigate("/dashboard/details/salary")}
            className="flex items-center justify-between p-5 bg-amber-100 rounded-xl shadow-md cursor-pointer hover:shadow-lg transition"
          >
            <div>
              <p className="text-sm text-amber-700">Monthly Salary</p>
              <input
                type="number"
                value={monthlySalary}
                onChange={(e) => setMonthlySalary(Number(e.target.value))}
                className="border rounded-md p-1 mt-1 w-32 text-sm"
              />
            </div>
            <FaSave className="text-3xl text-amber-500" />
          </div>

          <div
            onClick={() => navigate("/dashboard/details/remaining")}
            className="flex items-center justify-between p-5 bg-green-100 rounded-xl shadow-md cursor-pointer hover:shadow-lg transition"
          >
            <div>
              <p className="text-sm text-green-700">Remaining Balance</p>
              <h3 className="text-xl font-semibold text-green-900">
                Rs. {remainingBalance}
              </h3>
            </div>
            <FaShoppingCart className="text-3xl text-green-500" />
          </div>
        </div>

        {/* --- New Section: Recent + High Expenses --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Expenses */}
          <div className="bg-white shadow-md rounded-xl p-5">
            <h2 className="text-lg font-bold mb-4 text-gray-800">
              Recent Expenses
            </h2>
            <ul className="space-y-3">
              {recentExpenses.map((exp) => (
                <li
                  key={exp.id}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg shadow-sm hover:bg-gray-100 transition"
                >
                  <div>
                    <p className="font-medium text-gray-700">{exp.item}</p>
                    <p className="text-xs text-gray-500">
                      {exp.date} • {exp.paymentType}
                    </p>
                  </div>

                  <span className="text-sm font-semibold text-red-500">
                    Rs. {exp.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* High Expenses */}
          <div className="bg-white shadow-md rounded-xl p-5">
            <h2 className="text-lg font-bold mb-4 text-gray-800">
              Highest Expenses
            </h2>
            <ul className="space-y-3">
              {highExpenses.map((exp) => (
                <li
                  key={exp.id}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg shadow-sm hover:bg-gray-100 transition"
                >
                  <div>
                    <p className="font-medium text-gray-700">{exp.item}</p>
                    <p className="text-xs text-gray-500">
                      {exp.date} • {exp.paymentType}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-purple-600">
                    Rs. {exp.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Expense Table */}
        <div className="bg-white shadow-md rounded-xl p-5">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Expense List
          </h2>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-indigo-200">
                <th className="p-3">ID</th>
                <th className="p-3">Date</th>
                <th className="p-3">Items</th>
                <th className="p-3">Price</th>
                <th className="p-3">Payment Type</th>
                <th className="p-3">Expense By</th>
                <th className="p-3">Priority</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentRows.map((exp, index) => (
                <tr
                  key={exp.id}
                  className={`${
                    index % 2 === 0 ? "bg-teal-50" : "bg-amber-50"
                  } hover:bg-teal-100 transition cursor-pointer`}
                >
                  <td className="p-3">{exp.id}</td>
                  <td className="p-3">{exp.date}</td>
                  <td className="p-3">{exp.item}</td>
                  <td className="p-3">Rs. {exp.price}</td>
                  <td className="p-3">{exp.paymentType}</td>
                  <td className="p-3">{exp.expenseBy}</td>
                  <td
                    className={`p-3 font-medium ${
                      exp.priority === "Fixed"
                        ? "text-red-500"
                        : "text-green-600"
                    }`}
                  >
                    {exp.priority}
                  </td>
                  <td className="p-3 flex gap-3">
                    <button className="text-red-500 hover:text-red-700">
                      <FaTrash />
                    </button>
                    <button className="text-blue-500 hover:text-blue-700">
                      <FaEdit />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex justify-center items-center mt-4 gap-2">
            <button
              onClick={() => changePage(currentPage - 1)}
              className="px-2 py-1 border rounded disabled:opacity-50"
              disabled={currentPage === 1}
            >
              Prev
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => changePage(i + 1)}
                className={`px-3 py-1 border rounded ${
                  currentPage === i + 1 ? "bg-purple-500 text-white" : ""
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => changePage(currentPage + 1)}
              className="px-2 py-1 border rounded disabled:opacity-50"
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
