import React from "react";
import Sidebar from "./Sidebar";
import { motion } from "framer-motion";

function SavingPlans() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-6">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-gray-800 mb-6"
        >
          💰 My Saving Plans
        </motion.h1>

        {/* Example Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {["Travel Fund", "Emergency Fund", "New Laptop"].map((plan, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.2 }}
              className="bg-white shadow-lg rounded-xl p-5 hover:shadow-xl transition"
            >
              <h2 className="text-xl font-semibold text-gray-700">{plan}</h2>
              <p className="text-sm text-gray-500 mt-2">Target: ₹{(i + 1) * 50000}</p>
              <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
                <div
                  className="bg-teal-500 h-3 rounded-full"
                  style={{ width: `${30 + i * 20}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-2">{30 + i * 20}% completed</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SavingPlans;
