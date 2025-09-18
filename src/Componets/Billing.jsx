// src/pages/BillingPage.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEye, FaDownload, FaCreditCard } from "react-icons/fa";
import Sidebar from "../Componets/Sidebar"; // Make sure path is correct

function BillingPage() {
  const [invoices, setInvoices] = useState([
    { id: 1, client: "John Doe", amount: 2500, status: "Pending", dueDate: "2025-09-20" },
    { id: 2, client: "Acme Corp", amount: 12000, status: "Paid", dueDate: "2025-09-10" },
    { id: 3, client: "Jane Smith", amount: 5500, status: "Pending", dueDate: "2025-09-25" },
    { id: 4, client: "Global Ltd", amount: 7800, status: "Paid", dueDate: "2025-09-15" },
  ]);

  const totalInvoices = invoices.length;
  const pendingInvoices = invoices.filter(inv => inv.status === "Pending").length;
  const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-100 via-white to-teal-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-6">
        {/* Page Header */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold text-gray-800 mb-6"
        >
          💳 Billing & Invoices
        </motion.h1>

        {/* Summary Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-5 bg-blue-100 rounded-xl shadow-md flex justify-between items-center"
          >
            <div>
              <p className="text-sm text-blue-700">Total Invoices</p>
              <h3 className="text-xl font-semibold text-blue-900">{totalInvoices}</h3>
            </div>
            <FaCreditCard className="text-3xl text-blue-500" />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-5 bg-purple-100 rounded-xl shadow-md flex justify-between items-center"
          >
            <div>
              <p className="text-sm text-purple-700">Pending Payments</p>
              <h3 className="text-xl font-semibold text-purple-900">{pendingInvoices}</h3>
            </div>
            <FaCreditCard className="text-3xl text-purple-500" />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-5 bg-green-100 rounded-xl shadow-md flex justify-between items-center"
          >
            <div>
              <p className="text-sm text-green-700">Total Amount</p>
              <h3 className="text-xl font-semibold text-green-900">₹{totalAmount}</h3>
            </div>
            <FaCreditCard className="text-3xl text-green-500" />
          </motion.div>
        </div>

        {/* Invoice Table */}
        <div className="bg-white shadow-lg rounded-2xl p-5 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">Invoice List</h2>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-indigo-200">
                <th className="p-3">ID</th>
                <th className="p-3">Client</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Due Date</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {invoices.map((inv, index) => (
                  <motion.tr
                    key={inv.id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={`${index % 2 === 0 ? "bg-indigo-50" : "bg-indigo-100"} hover:bg-indigo-50 transition`}
                  >
                    <td className="p-3">{inv.id}</td>
                    <td className="p-3">{inv.client}</td>
                    <td className="p-3">₹{inv.amount}</td>
                    <td className={`p-3 font-medium ${inv.status === "Paid" ? "text-green-600" : "text-red-500"}`}>
                      {inv.status}
                    </td>
                    <td className="p-3">{inv.dueDate}</td>
                    <td className="p-3 flex gap-3">
                      <button className="text-blue-500 hover:text-blue-700"><FaEye /></button>
                      <button className="text-green-500 hover:text-green-700"><FaDownload /></button>
                      {inv.status === "Pending" && <button className="text-purple-500 hover:text-purple-700"><FaCreditCard /></button>}
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default BillingPage;
