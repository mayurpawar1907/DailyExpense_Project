// src/pages/LearnMore.jsx
import React, { useState } from "react";
import { FaPiggyBank, FaChartPie, FaCalendarAlt, FaWallet, FaBell, FaMobileAlt } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Login from "../Componets/Login";
import Signup from "../Componets/Signup";

const features = [
  {
    icon: <FaWallet size={30} className="text-indigo-600" />,
    title: "Track Expenses",
    description: "Easily log your daily expenses and categorize them into food, transport, shopping, bills, and more.",
  },
  {
    icon: <FaChartPie size={30} className="text-green-500" />,
    title: "Visualize Spending",
    description: "View interactive charts and graphs to understand your spending patterns at a glance.",
  },
  {
    icon: <FaPiggyBank size={30} className="text-yellow-500" />,
    title: "Manage Savings",
    description: "Create savings plans, track bank savings, investments, and emergency funds effortlessly.",
  },
  {
    icon: <FaCalendarAlt size={30} className="text-red-500" />,
    title: "Set Budgets & Goals",
    description: "Plan monthly budgets, set spending limits, and monitor your progress over time.",
  },
  {
    icon: <FaBell size={30} className="text-purple-500" />,
    title: "Notifications & Reminders",
    description: "Get timely reminders for bills, subscriptions, or recurring expenses so you never miss a payment.",
  },
  {
    icon: <FaMobileAlt size={30} className="text-pink-500" />,
    title: "Mobile Friendly",
    description: "Access your expense tracker anywhere, anytime on desktop or mobile devices.",
  },
];

const LearnMore = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("login"); // default: login first

  const openModal = (tab = "login") => {
    setActiveTab(tab);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-700 text-white py-28 px-6 text-center overflow-hidden">
        <div className="absolute -top-20 -left-20 w-56 h-56 bg-white opacity-10 rounded-full"></div>
        <div className="absolute -bottom-24 -right-16 w-72 h-72 bg-white opacity-10 rounded-full"></div>

        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
          Expense Tracker App
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90 drop-shadow">
          Take control of your finances with our all-in-one solution to track expenses, plan budgets, and save efficiently.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <button
            onClick={() => openModal("login")} // open login by default
            className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-2xl hover:bg-gray-100 transition transform hover:-translate-y-1"
          >
            Get Started
          </button>
        </div>
      </section>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition duration-300 flex flex-col items-start gap-4"
            >
              <div>{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-700">{feature.title}</h3>
              <p className="text-gray-500">{feature.description}</p>
            </div>
          ))}
        </section>

        {/* Workflow Section */}
        <section className="mb-20 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">How It Works</h2>
          <div className="max-w-3xl mx-auto space-y-4 text-gray-600">
            <p>1. Add your daily expenses quickly using the intuitive Add Expense option.</p>
            <p>2. Categorize your expenses automatically or manually for accurate tracking.</p>
            <p>3. Visualize spending patterns through interactive pie charts and summaries.</p>
            <p>4. Set budgets and saving goals to achieve financial stability.</p>
            <p>5. Receive timely notifications for bills, reminders, or planned expenses.</p>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="mb-20 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Why Choose Expense Tracker?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white shadow-lg rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">Save Money</h3>
              <p className="text-gray-500">Identify unnecessary spending and save for important goals.</p>
            </div>
            <div className="bg-white shadow-lg rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">Stay Organized</h3>
              <p className="text-gray-500">Keep track of all your expenses, bills, and savings plans in one place.</p>
            </div>
            <div className="bg-white shadow-lg rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">Plan Ahead</h3>
              <p className="text-gray-500">Set budgets and get reminders to avoid overspending.</p>
            </div>
          </div>
        </section>

        {/* Call-to-Action Section */}
        <section className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Manage Your Money?</h2>
          <p className="text-gray-600 mb-6">Start using Expense Tracker today and take control of your financial future.</p>
          <button
            onClick={() => openModal("login")}
            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-indigo-700 transition"
          >
            Get Started
          </button>
        </section>
      </div>

      {/* Modal for Login/Signup */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-white rounded-2xl shadow-2xl w-[90%] max-w-md p-6 relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold text-xl"
              >
                &times;
              </button>

              {/* Modal Content */}
              <div className="mt-4">
                {activeTab === "login" ? (
                  <Login
                    onClose={() => setIsModalOpen(false)}
                    switchToSignup={() => setActiveTab("signup")} // link inside login
                  />
                ) : (
                  <Signup
                    onClose={() => setIsModalOpen(false)}
                    switchToLogin={() => setActiveTab("login")} // link inside signup
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LearnMore;
