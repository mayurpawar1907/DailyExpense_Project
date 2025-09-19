// src/pages/Home.jsx
import React from "react";
import { motion } from "framer-motion";
import { PieChart, UserCheck, LogIn } from "lucide-react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

export default function FirstPage() {
  const { currentUser, isLoggedIn } = useSelector((state) => state.auth);

  return (
    <main className="flex-1 bg-gray-50 font-[Poppins]">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-16">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
        >
          Take Control of Your{" "}
          <span className="text-indigo-600">Finances</span>
        </motion.h1>

        <p className="text-lg text-gray-600 max-w-xl mb-8">
          Track your expenses, manage budgets, and gain insights into your
          spending habits. Start your journey toward financial freedom today.
        </p>

        {!isLoggedIn && (
          <div className="flex space-x-4">
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition">
              Get Started
            </button>
            <NavLink to="/learn">
            <button className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg shadow hover:bg-gray-300 transition">
              Learn More
            </button>
            </NavLink>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 px-8">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-12">
          Why Choose Expense Tracker?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              icon: <PieChart className="w-10 h-10 text-indigo-600" />,
              title: "Smart Budgeting",
              desc: "Set budgets and monitor your spending in real time.",
            },
            {
              icon: <UserCheck className="w-10 h-10 text-indigo-600" />,
              title: "Easy Tracking",
              desc: "Log your daily expenses quickly and effortlessly.",
            },
            {
              icon: <LogIn className="w-10 h-10 text-indigo-600" />,
              title: "Detailed Reports",
              desc: "Visualize your expenses with insightful charts.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
