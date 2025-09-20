// src/Pages/DetailPage.jsx
import React, { useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../Componets/Sidebar";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaTrash, FaEdit, FaPlus, FaFileExport } from "react-icons/fa";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";
import CountUp from "react-countup";

function DetailPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { type } = location.state || { type: "monthly" };

  const [expensesData, setExpensesData] = useState([
    { id: 1, date: "29/07/2023", item: "Birthday Gift", price: 15000, paymentType: "Cash", expenseBy: "Rahul", priority: "Fixed" },
    { id: 2, date: "30/07/2023", item: "Groceries", price: 5000, paymentType: "UPI", expenseBy: "Rahul", priority: "Variable" },
    { id: 3, date: "30/07/2023", item: "Snacks", price: 300, paymentType: "Cash", expenseBy: "Rahul", priority: "Variable" },
    { id: 4, date: "31/07/2023", item: "Petrol", price: 2000, paymentType: "Cash", expenseBy: "Rahul", priority: "Fixed" },
    { id: 5, date: "01/08/2023", item: "Dining Out", price: 2500, paymentType: "Card", expenseBy: "Rahul", priority: "Variable" },
    { id: 6, date: "01/08/2023", item: "Books", price: 800, paymentType: "Cash", expenseBy: "Rahul", priority: "Variable" },
    { id: 7, date: "02/08/2023", item: "Medicine", price: 1200, paymentType: "UPI", expenseBy: "Rahul", priority: "Fixed" },
  ]);

  const [deleteModal, setDeleteModal] = useState({ show: false, id: null });
  const [editModal, setEditModal] = useState({ show: false, expense: null });
  const [monthlySalary, setMonthlySalary] = useState(50000);
  const [filter, setFilter] = useState({ search: "", paymentType: "All", priority: "All" });

  // Filtered Expenses
  const filteredExpenses = useMemo(() =>
    expensesData.filter(exp =>
      (type === "today" ? exp.date === "30/07/2023" : true) &&
      (filter.search ? exp.item.toLowerCase().includes(filter.search.toLowerCase()) : true) &&
      (filter.paymentType !== "All" ? exp.paymentType === filter.paymentType : true) &&
      (filter.priority !== "All" ? exp.priority === filter.priority : true)
    )
    , [expensesData, type, filter]);

  const totalExpense = filteredExpenses.reduce((sum, exp) => sum + exp.price, 0);
  const remainingBalance = monthlySalary - totalExpense;

  const recentExpenses = [...filteredExpenses].slice(-3).reverse();
  const highExpenses = [...filteredExpenses].sort((a, b) => b.price - a.price).slice(0, 3);

  const categoryData = Object.entries(
    filteredExpenses.reduce((acc, exp) => { acc[exp.item] = (acc[exp.item] || 0) + exp.price; return acc; }, {})
  ).map(([name, value]) => ({ name, value }));

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff6b6b", "#00bfff"];

  const dailyData = filteredExpenses.reduce((acc, exp) => { acc[exp.date] = (acc[exp.date] || 0) + exp.price; return acc; }, {});
  const lineChartData = Object.entries(dailyData).map(([date, value]) => ({ date, value }));

  // Handlers
  const handleDelete = (id) => { setExpensesData(prev => prev.filter(exp => exp.id !== id)); setDeleteModal({ show: false, id: null }); };
  const handleEditSave = (updatedExpense) => { setExpensesData(prev => prev.map(exp => exp.id === updatedExpense.id ? updatedExpense : exp)); setEditModal({ show: false, expense: null }); };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <h1 className="text-3xl font-bold text-gray-800">Expense Dashboard</h1>
          <div className="flex gap-2 flex-wrap">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 shadow-lg"><FaArrowLeft /> Back</button>
            
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 shadow-lg"><FaFileExport /> Export</button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[{ label: "Total Expense", value: totalExpense, color: "blue" },
          { label: "Remaining Balance", value: remainingBalance, color: "green" },
          { label: "Expenses Count", value: filteredExpenses.length, color: "amber" },
          { label: "Savings", value: remainingBalance, color: "teal" }]
            .map((card, i) => (
              <motion.div key={i} whileHover={{ scale: 1.05 }} className={`p-5 bg-${card.color}-100 rounded-xl shadow-lg flex justify-between items-center cursor-pointer`}>
                <div>
                  <p className={`text-sm text-${card.color}-700`}>{card.label}</p>
                  <h3 className={`text-xl font-bold text-${card.color}-900`}>
                    <CountUp end={card.value} duration={1.5} separator="," prefix={card.label==="Expenses Count"?"":"Rs. "} />
                  </h3>
                </div>
              </motion.div>
            ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Pie Chart */}
          <div className="bg-white p-5 rounded-xl shadow-lg">
            <p className="text-gray-700 font-semibold mb-4">Category-wise Expense</p>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {categoryData.map((entry, index) => (<Cell key={index} fill={COLORS[index % COLORS.length]} />))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Line Chart */}
          <div className="bg-white p-5 rounded-xl shadow-lg">
            <p className="text-gray-700 font-semibold mb-4">Daily Expense Trend</p>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={lineChartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#8884d8" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-xl shadow-lg mb-4 flex flex-col md:flex-row gap-4 items-center">
          <input type="text" placeholder="Search by item..." className="border p-2 rounded-md flex-1" value={filter.search} onChange={(e) => setFilter(prev => ({ ...prev, search: e.target.value }))} />
          <select className="border p-2 rounded-md" value={filter.paymentType} onChange={(e) => setFilter(prev => ({ ...prev, paymentType: e.target.value }))}>
            <option>All</option><option>Cash</option><option>UPI</option><option>Card</option>
          </select>
          <select className="border p-2 rounded-md" value={filter.priority} onChange={(e) => setFilter(prev => ({ ...prev, priority: e.target.value }))}>
            <option>All</option><option>Fixed</option><option>Variable</option>
          </select>
        </div>

        {/* Expense Table */}
        <div className="bg-white shadow-lg rounded-xl p-5 mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-indigo-200">
                <th className="p-3">ID</th>
                <th className="p-3">Date</th>
                <th className="p-3">Item</th>
                <th className="p-3">Price</th>
                <th className="p-3">Payment Type</th>
                <th className="p-3">Expense By</th>
                <th className="p-3">Priority</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.map((exp, index) => (
                <tr key={exp.id} className={`${index % 2 === 0 ? "bg-teal-50" : "bg-amber-50"} hover:bg-teal-100 transition`}>
                  <td className="p-3">{exp.id}</td>
                  <td className="p-3">{exp.date}</td>
                  <td className="p-3">{exp.item}</td>
                  <td className={`p-3 font-medium ${exp.price > 5000 ? "text-red-600 rounded-lg" : ""}`}>Rs. {exp.price}</td>
                  <td className="p-3"><span className={`px-2 py-1 rounded-full ${exp.paymentType==="Cash"?"bg-yellow-200":exp.paymentType==="UPI"?"bg-blue-200":"bg-green-200"} text-sm`}>{exp.paymentType}</span></td>
                  <td className="p-3">{exp.expenseBy}</td>
                  <td className="p-3"><span className={`px-2 py-1 rounded-full ${exp.priority==="Fixed"?"bg-red-200":"bg-green-200"} text-sm`}>{exp.priority}</span></td>
                  <td className="p-3 flex gap-3">
                    <button className="text-red-500 hover:text-red-700" onClick={() => setDeleteModal({ show: true, id: exp.id })}><FaTrash /></button>
                    <button className="text-blue-500 hover:text-blue-700" onClick={() => setEditModal({ show: true, expense: exp })}><FaEdit /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Delete Modal */}
        <AnimatePresence>
          {deleteModal.show && (
            <motion.div className="fixed inset-0  bg-opacity-40 flex items-center justify-center z-50"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div className="bg-white p-6 rounded-2xl shadow-lg w-80 text-center"
                initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
                <h2 className="text-xl font-bold mb-4 text-red-600">⚠️ Confirm Delete</h2>
                <p className="mb-6 text-gray-600">Are you sure you want to delete this expense?</p>
                <div className="flex justify-center gap-4">
                  <button onClick={() => handleDelete(deleteModal.id)} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">Delete</button>
                  <button onClick={() => setDeleteModal({ show: false, id: null })} className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400">Cancel</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Edit Modal */}
        <AnimatePresence>
          {editModal.show && (
            <motion.div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div className="bg-white p-6 rounded-2xl shadow-lg w-11/12 md:w-96 h-[90vh] overflow-y-auto"
                initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
                <h2 className="text-xl font-bold mb-4 text-gray-800">Edit Expense</h2>
                <form onSubmit={(e) => { e.preventDefault(); handleEditSave(editModal.expense); }} className="flex flex-col gap-4">
                  {["date", "item", "price", "paymentType", "expenseBy"].map((field) => (
                    <label key={field} className="flex flex-col capitalize text-gray-700">
                      {field.replace(/([A-Z])/g, " $1")}:
                      <input type={field === "price" ? "number" : "text"} value={editModal.expense[field]} onChange={(e) => setEditModal(prev => ({ ...prev, expense: { ...prev.expense, [field]: field === "price" ? Number(e.target.value) : e.target.value } }))} className="border rounded-md p-2"/>
                    </label>
                  ))}
                  <label className="flex flex-col text-gray-700">
                    Priority:
                    <select value={editModal.expense.priority} onChange={(e) => setEditModal(prev => ({ ...prev, expense: { ...prev.expense, priority: e.target.value } }))} className="border rounded-md p-2">
                      <option value="Fixed">Fixed</option>
                      <option value="Variable">Variable</option>
                    </select>
                  </label>
                  <div className="flex justify-end gap-4 mt-4">
                    <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">Save</button>
                    <button type="button" onClick={() => setEditModal({ show: false, expense: null })} className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400">Cancel</button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default DetailPage;
