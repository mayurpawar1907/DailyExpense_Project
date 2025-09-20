// src/pages/ExpenseList.jsx
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Edit3, Plus } from "lucide-react"; 
import { NavLink } from "react-router-dom";

const ExpenseList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  const [expenses, setExpenses] = useState([
    { id: 1, date: "29/07/2023", item: "Birthday Gift", price: "Rs. 15000", payment: "Cash", expenseBy: "Rahul", priority: "Fixed" },
    { id: 2, date: "30/07/2023", item: "Groceries", price: "Rs. 5000", payment: "UPI", expenseBy: "Rahul", priority: "Variable" },
    { id: 3, date: "30/07/2023", item: "Snacks", price: "Rs. 300", payment: "Cash", expenseBy: "Rahul", priority: "Variable" },
    { id: 4, date: "31/07/2023", item: "Petrol", price: "Rs. 2000", payment: "Cash", expenseBy: "Rahul", priority: "Fixed" },
    { id: 5, date: "01/08/2023", item: "Dining Out", price: "Rs. 2500", payment: "Card", expenseBy: "Rahul", priority: "Variable" },
    { id: 6, date: "02/08/2023", item: "Movie Tickets", price: "Rs. 800", payment: "UPI", expenseBy: "Rahul", priority: "Variable" },
    { id: 7, date: "03/08/2023", item: "Books", price: "Rs. 1200", payment: "Cash", expenseBy: "Rahul", priority: "Fixed" },
    { id: 8, date: "04/08/2023", item: "Coffee", price: "Rs. 300", payment: "UPI", expenseBy: "Rahul", priority: "Variable" },
    { id: 9, date: "05/08/2023", item: "Lunch", price: "Rs. 500", payment: "Card", expenseBy: "Rahul", priority: "Variable" },
    { id: 10, date: "06/08/2023", item: "Stationery", price: "Rs. 200", payment: "Cash", expenseBy: "Rahul", priority: "Fixed" },
    { id: 11, date: "07/08/2023", item: "Snacks", price: "Rs. 400", payment: "UPI", expenseBy: "Rahul", priority: "Variable" },
    { id: 12, date: "08/08/2023", item: "Fuel", price: "Rs. 1500", payment: "Card", expenseBy: "Rahul", priority: "Fixed" },
    { id: 13, date: "09/08/2023", item: "Dinner", price: "Rs. 1800", payment: "Cash", expenseBy: "Rahul", priority: "Variable" },
    { id: 14, date: "10/08/2023", item: "Gift", price: "Rs. 1000", payment: "UPI", expenseBy: "Rahul", priority: "Fixed" },
  ]);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedExpenseId, setSelectedExpenseId] = useState(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editExpenseData, setEditExpenseData] = useState({
    id: null,
    date: "",
    item: "",
    price: "",
    payment: "",
    expenseBy: "",
    priority: "Variable",
  });

  const startIndex = (currentPage - 1) * itemsPerPage;
  const selectedExpenses = expenses.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(expenses.length / itemsPerPage);

  // Delete Modal Functions
  const openDeleteModal = (id) => {
    setSelectedExpenseId(id);
    setShowDeleteModal(true);
  };
  const cancelDelete = () => {
    setSelectedExpenseId(null);
    setShowDeleteModal(false);
  };
  const confirmDelete = () => {
    setExpenses(expenses.filter((exp) => exp.id !== selectedExpenseId));
    setShowDeleteModal(false);
  };

  // Edit Modal Functions
  const openEditModal = (expense) => {
    setEditExpenseData(expense);
    setShowEditModal(true);
  };
  const cancelEdit = () => {
    setShowEditModal(false);
  };
  const submitEdit = (e) => {
    e.preventDefault();
    setExpenses(expenses.map((exp) => (exp.id === editExpenseData.id ? editExpenseData : exp)));
    setShowEditModal(false);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditExpenseData({ ...editExpenseData, [name]: value });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 p-6 relative bottom-[20px]">
        <div className="flex items-center justify-between mb-4">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-semibold"
          >
            Expense List
          </motion.h2>
          <NavLink to="/add">
            <motion.button
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md shadow-md"
            >
              <Plus size={20} /> Add Expense
            </motion.button>
          </NavLink>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-xl shadow-lg bg-white"
        >
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-blue-200 text-gray-700">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Items</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Payment Type</th>
                <th className="py-3 px-4">Expense By</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {selectedExpenses.map((exp, idx) => (
                <motion.tr
                  key={exp.id + idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`${idx % 2 === 0 ? "bg-cyan-50" : "bg-orange-50"} hover:bg-gray-100`}
                >
                  <td className="py-3 px-4">{exp.id}</td>
                  <td className="py-3 px-4">{exp.date}</td>
                  <td className="py-3 px-4">{exp.item}</td>
                  <td className="py-3 px-4">{exp.price}</td>
                  <td className="py-3 px-4">{exp.payment}</td>
                  <td className="py-3 px-4">{exp.expenseBy}</td>
                  <td className={`py-3 px-4 font-medium ${exp.priority === "Fixed" ? "text-red-500" : "text-green-500"}`}>
                    {exp.priority}
                  </td>
                  <td className="py-3 px-4 flex gap-3">
                    <button onClick={() => openDeleteModal(exp.id)} className="text-red-500 hover:text-red-700">
                      <Trash2 size={20} />
                    </button>
                    <button onClick={() => openEditModal(exp)} className="text-blue-500 hover:text-blue-700">
                      <Edit3 size={20} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-4">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="px-3 py-1 rounded-md border text-sm disabled:opacity-50"
          >
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded-md border text-sm ${currentPage === i + 1 ? "bg-purple-500 text-white" : "bg-white text-gray-700"}`}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="px-3 py-1 rounded-md border text-sm disabled:opacity-50"
          >
            Next
          </button>
        </div>

        {/* Delete Modal */}
        <AnimatePresence>
          {showDeleteModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0  bg-opacity-40 flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white p-6 rounded-2xl shadow-lg w-80 text-center"
              >
                <h2 className="text-xl font-bold mb-4 text-red-600">⚠️ Confirm Delete</h2>
                <p className="mb-6 text-gray-600">Are you sure you want to delete this expense? This action cannot be undone.</p>
                <div className="flex justify-center gap-4">
                  <button onClick={confirmDelete} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
                    Yes, Delete
                  </button>
                  <button onClick={cancelDelete} className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400">
                    Cancel
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Edit Modal */}
       {/* Edit Modal */}
<AnimatePresence>
  {showEditModal && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
    >
      <motion.form
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onSubmit={submitEdit}
        className="bg-white p-6 rounded-2xl shadow-lg w-96 h-[90vh] flex flex-col justify-between overflow-hidden"
      >
        <h2 className="text-xl font-bold text-blue-600 text-center mb-4">✏️ Edit Expense</h2>

        {/* Scrollable content wrapper */}
        <div
          className="flex-1 overflow-y-auto pr-2 space-y-4"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "#3b82f6 #f1f1f1",
          }}
        >
          {/* Scoped Webkit scrollbar for this div only */}
          <style>{`
            .scrollable-form::-webkit-scrollbar {
              width: 8px;
            }
            .scrollable-form::-webkit-scrollbar-track {
              background: #f1f1f1;
              border-radius: 4px;
            }
            .scrollable-form::-webkit-scrollbar-thumb {
              background: #3b82f6;
              border-radius: 4px;
              transition: background 0.3s;
            }
            .scrollable-form::-webkit-scrollbar-thumb:hover {
              background: #2563eb;
            }
          `}</style>

          <div className="scrollable-form flex flex-col gap-4">
            {/* Date */}
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium">Date</label>
              <input
                type="text"
                name="date"
                value={editExpenseData.date}
                onChange={handleEditChange}
                className="border px-3 py-2 rounded-md w-full"
                required
              />
            </div>

            {/* Item */}
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium">Item</label>
              <input
                type="text"
                name="item"
                value={editExpenseData.item}
                onChange={handleEditChange}
                className="border px-3 py-2 rounded-md w-full"
                required
              />
            </div>

            {/* Price */}
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium">Price</label>
              <input
                type="text"
                name="price"
                value={editExpenseData.price}
                onChange={handleEditChange}
                className="border px-3 py-2 rounded-md w-full"
                required
              />
            </div>

            {/* Payment Type */}
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium">Payment Type</label>
              <select
                name="payment"
                value={editExpenseData.payment}
                onChange={handleEditChange}
                className="border px-3 py-2 rounded-md w-full"
              >
                <option value="Cash">Cash</option>
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
              </select>
            </div>

            {/* Expense By */}
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium">Expense By</label>
              <input
                type="text"
                name="expenseBy"
                value={editExpenseData.expenseBy}
                onChange={handleEditChange}
                className="border px-3 py-2 rounded-md w-full"
                required
              />
            </div>

            {/* Priority */}
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium">Priority</label>
              <select
                name="priority"
                value={editExpenseData.priority}
                onChange={handleEditChange}
                className="border px-3 py-2 rounded-md w-full"
              >
                <option value="Fixed">Fixed</option>
                <option value="Variable">Variable</option>
              </select>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-4">
          <button
            type="submit"
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            Save
          </button>
          <button
            type="button"
            onClick={cancelEdit}
            className="bg-gray-300 px-6 py-2 rounded-lg hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </motion.form>
    </motion.div>
  )}
</AnimatePresence>




      </div>
    </div>
  );
};

export default ExpenseList;
