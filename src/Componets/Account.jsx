import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { motion } from "framer-motion";

const BankTransactionsPage = () => {
  const [transactions] = useState([
    { id: 1, date: "2025-09-01", description: "Salary Credited", type: "income", amount: 50000 },
    { id: 2, date: "2025-09-03", description: "Grocery Store", type: "expense", amount: -2500 },
    { id: 3, date: "2025-09-05", description: "Electricity Bill", type: "expense", amount: -1800 },
    { id: 4, date: "2025-09-07", description: "Freelance Payment", type: "income", amount: 12000 },
    { id: 5, date: "2025-09-10", description: "Movie Night", type: "expense", amount: -900 },
  ]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Transactions Section */}
      <div className="flex-1 p-4 md:p-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6"
        >
          🏦 Bank Transactions
        </motion.h1>

        <div className="bg-white shadow-lg rounded-xl overflow-x-auto">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-700">
                <th className="py-3 px-4 sm:px-6">Date</th>
                <th className="py-3 px-4 sm:px-6">Description</th>
                <th className="py-3 px-4 sm:px-6">Type</th>
                <th className="py-3 px-4 sm:px-6 text-right">Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn, idx) => (
                <motion.tr
                  key={txn.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-2 sm:py-3 px-4 sm:px-6">{txn.date}</td>
                  <td className="py-2 sm:py-3 px-4 sm:px-6">{txn.description}</td>
                  <td className="py-2 sm:py-3 px-4 sm:px-6 capitalize">
                    <span
                      className={`px-2 py-1 text-xs sm:text-sm font-semibold rounded-lg ${
                        txn.type === "income"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {txn.type}
                    </span>
                  </td>
                  <td
                    className={`py-2 sm:py-3 px-4 sm:px-6 text-right font-bold ${
                      txn.amount > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {txn.amount.toLocaleString()}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BankTransactionsPage;
