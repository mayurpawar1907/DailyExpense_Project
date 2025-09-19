// src/pages/DetailPage.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaWallet,
  FaGlobe,
  FaSave,
  FaShoppingCart,
  FaArrowUp,
  FaArrowDown
} from "react-icons/fa";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import Sidebar from "./Sidebar";

const COLORS = ["#6B46C1", "#805AD5", "#D53F8C", "#ED8936", "#38B2AC"];

const sampleData = {
  today: [
    { name: "Food", value: 200 },
    { name: "Transport", value: 100 },
    { name: "Shopping", value: 150 },
    { name: "Bills", value: 250 },
  ],
  monthly: [
    { name: "Food", value: 2000 },
    { name: "Transport", value: 800 },
    { name: "Shopping", value: 1200 },
    { name: "Bills", value: 2500 },
  ],
  salary: [
    { name: "Received", value: 50000 },
    { name: "Used", value: 20000 },
  ],
  remaining: [
    { name: "Used", value: 20000 },
    { name: "Remaining", value: 30000 },
  ],
};

const iconMap = {
  today: <FaWallet className="text-4xl text-blue-500" />,
  monthly: <FaGlobe className="text-4xl text-purple-500" />,
  salary: <FaSave className="text-4xl text-amber-500" />,
  remaining: <FaShoppingCart className="text-4xl text-green-500" />,
};

const transactionsSample = [
  { id: 1, date: "2025-09-01", description: "Salary Credited", type: "income", amount: 50000 },
  { id: 2, date: "2025-09-03", description: "Grocery Store", type: "expense", amount: -2500 },
  { id: 3, date: "2025-09-05", description: "Electricity Bill", type: "expense", amount: -1800 },
  { id: 4, date: "2025-09-07", description: "Freelance Payment", type: "income", amount: 12000 },
  { id: 5, date: "2025-09-10", description: "Movie Night", type: "expense", amount: -900 },
];

function DetailPage() {
  const { type } = useParams();
  const navigate = useNavigate();
  const chartData = sampleData[type] || [];

  const total = chartData.reduce((acc, item) => acc + item.value, 0);
  const totalIncome = chartData.filter(i => i.value > 0).reduce((acc, i) => acc + i.value, 0);
  const totalExpense = chartData.filter(i => i.value < 0).reduce((acc, i) => acc + Math.abs(i.value), 0);

  const titleMap = {
    today: "Today's Expense",
    monthly: "Monthly Expense",
    salary: "Monthly Salary",
    remaining: "Remaining Balance",
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex-1 p-6 flex flex-col gap-6"
      >
        {/* Back Button */}
        <motion.button
          onClick={() => navigate(-1)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="self-start px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 shadow-lg"
        >
          Back
        </motion.button>

        {/* Header & KPIs */}
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
          {/* Header Card */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 bg-white shadow-2xl rounded-2xl p-6 w-full md:w-[350px]"
          >
            {iconMap[type]}
            <h1 className="text-3xl font-bold text-gray-800">{titleMap[type]}</h1>
          </motion.div>

          {/* KPI Cards */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            <motion.div className="bg-gradient-to-r from-purple-400 to-purple-300 p-4 rounded-2xl shadow-lg hover:shadow-2xl transition cursor-pointer">
              <p className="text-gray-100 font-semibold">Total</p>
              <p className="text-white text-2xl font-bold">Rs. {total}</p>
            </motion.div>
            <motion.div className="bg-gradient-to-r from-green-400 to-green-300 p-4 rounded-2xl shadow-lg hover:shadow-2xl transition cursor-pointer">
              <p className="text-gray-100 font-semibold">Income</p>
              <p className="text-white text-2xl font-bold">Rs. {totalIncome}</p>
            </motion.div>
            <motion.div className="bg-gradient-to-r from-red-400 to-red-300 p-4 rounded-2xl shadow-lg hover:shadow-2xl transition cursor-pointer">
              <p className="text-gray-100 font-semibold">Expense</p>
              <p className="text-white text-2xl font-bold">Rs. {totalExpense}</p>
            </motion.div>
          </div>
        </div>

        {/* Chart Section */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-2xl p-6 flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <div className="w-full md:w-1/2 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                  animationDuration={500}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "#fff", borderRadius: "8px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Details Cards */}
          <div className="flex-1 flex flex-col gap-4">
            {chartData.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
                className="flex justify-between items-center p-4 bg-gradient-to-r from-purple-100 to-purple-50 rounded-xl shadow-lg hover:shadow-2xl transition cursor-pointer"
              >
                <span className="font-medium text-gray-700">{item.name}</span>
                <span className="font-bold text-gray-900">Rs. {item.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Transaction List */}
        {/* Transaction List */}
{/* Transaction List */}
<motion.div
  initial={{ y: 50, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.5 }}
  className="bg-white rounded-2xl shadow-2xl p-6"
>
  <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Transactions</h2>
  <div className="overflow-x-auto">
    <table className="min-w-full text-left border-collapse">
      <thead>
        <tr className="bg-gray-200 text-gray-700">
          <th className="py-3 px-4">Date</th>
          <th className="py-3 px-4">Description</th>
          <th className="py-3 px-4">Type</th>
          <th className="py-3 px-4 text-right">Amount</th>
        </tr>
      </thead>
      <tbody>
        {transactionsSample.map((txn, idx) => (
          <motion.tr
            key={txn.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className={`${idx % 2 === 0 ? "bg-blue-50" : "bg-gray-50"} hover:bg-gray-100 transition`}
          >
            <td className="py-2 px-4">{txn.date}</td>
            <td className="py-2 px-4">{txn.description}</td>
            <td className="py-2 px-4 capitalize">
              <span
                className={`px-2 py-1 text-xs font-semibold rounded-lg ${
                  txn.type === "income"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {txn.type}
              </span>
            </td>
            <td
              className={`py-2 px-4 text-right font-bold ${
                txn.amount > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              Rs. {txn.amount.toLocaleString()}
            </td>
          </motion.tr>
        ))}
      </tbody>
    </table>
  </div>
</motion.div>


      </motion.main>
    </div>
  );
}

export default DetailPage;
