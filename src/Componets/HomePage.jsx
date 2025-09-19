import React from "react";
import Sidebar from "./Sidebar";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Sample Data
const data = {
  dailyExpense: [
    { name: "Food", value: 200 },
    { name: "Transport", value: 100 },
    { name: "Shopping", value: 150 },
    { name: "Others", value: 50 },
  ],
  monthlyExpense: [
    { name: "Rent", value: 1000 },
    { name: "Bills", value: 500 },
    { name: "Groceries", value: 800 },
    { name: "Entertainment", value: 300 },
  ],
  monthlySalary: [
    { name: "Salary", value: 5000 },
    { name: "Bonus", value: 800 },
  ],
  savings: [
    { name: "Bank Savings", value: 2000 },
    { name: "Investments", value: 1500 },
    { name: "Emergency Fund", value: 1000 },
  ],
};

// Chart Colors
const COLORS = ["#4F46E5", "#06B6D4", "#F59E0B", "#EF4444", "#10B981"];

// Calculate totals
const getTotal = (arr) => arr.reduce((acc, item) => acc + item.value, 0);

// Styled Pie Chart Component
const ExpenseChart = ({ title, chartData = [] }) => {
  if (!chartData || chartData.length === 0) {
    return (
      <div className="bg-white shadow-lg rounded-2xl p-4 flex items-center justify-center h-60 md:h-64 lg:h-72">
        <p className="text-gray-500 text-base md:text-lg">No data available for {title}</p>
      </div>
    );
  }

  const total = getTotal(chartData);

  return (
    <div className="bg-white shadow-lg rounded-2xl p-4 md:p-6 hover:shadow-2xl transition duration-300">
      <h3 className="text-lg md:text-xl font-bold text-gray-700 mb-4">{title}</h3>
      <div className="h-60 md:h-72 lg:h-80 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              paddingAngle={4}
              dataKey="value"
              isAnimationActive={true}
              label={({ name, percent }) =>
                `${name}: ${(percent * 100).toFixed(0)}%`
              }
            >
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                  stroke="#fff"
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => `$${value}`}
              contentStyle={{ backgroundColor: "#f3f4f6", borderRadius: "10px" }}
            />
            <Legend
              verticalAlign="bottom"
              align="center"
              iconType="circle"
              wrapperStyle={{ marginTop: 10 }}
            />
          </PieChart>
        </ResponsiveContainer>
        {/* Total in center */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <p className="text-gray-500 text-sm md:text-base">Total</p>
          <p className="text-base md:text-lg font-bold text-gray-700">${total}</p>
        </div>
      </div>
    </div>
  );
};

const HomePage = () => {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 md:gap-6">
        <ExpenseChart title="📅 Daily Expense" chartData={data.dailyExpense} />
        <ExpenseChart title="📆 Monthly Expense" chartData={data.monthlyExpense} />
        <ExpenseChart title="💵 Monthly Salary" chartData={data.monthlySalary} />
        <ExpenseChart title="🏦 Savings" chartData={data.savings} />
      </main>
    </div>
  );
};

export default HomePage;
