import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { motion } from "framer-motion";
import { FaTrashAlt, FaEdit } from "react-icons/fa";

function MyPlans() {
  const [plans, setPlans] = useState([
    { id: 1, name: "Travel Fund", target: 50000, saved: 15000 },
    { id: 2, name: "Emergency Fund", target: 80000, saved: 30000 },
    { id: 3, name: "New Laptop", target: 60000, saved: 25000 },
  ]);

  const deletePlan = (id) => {
    setPlans(plans.filter((plan) => plan.id !== id));
  };

  const editPlan = (id) => {
    alert(`Edit functionality for Plan ID ${id} coming soon!`);
  };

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
          📊 My Saving Plans
        </motion.h1>

        {/* Plans List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan, i) => {
            const progress = Math.round((plan.saved / plan.target) * 100);
            return (
              <motion.div
                key={plan.id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.2 }}
                className="bg-white shadow-lg rounded-xl p-5 hover:shadow-xl transition relative"
              >
                {/* Title */}
                <h2 className="text-xl font-semibold text-gray-700">{plan.name}</h2>

                {/* Target & Saved */}
                <p className="text-sm text-gray-500 mt-2">
                  Target: ₹{plan.target.toLocaleString()}
                </p>
                <p className="text-sm text-gray-500">
                  Saved: ₹{plan.saved.toLocaleString()}
                </p>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
                  <div
                    className="bg-teal-500 h-3 rounded-full"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-2">{progress}% completed</p>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => editPlan(plan.id)}
                    className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-100 text-blue-600 rounded-md hover:bg-blue-200 transition"
                  >
                    <FaEdit /> Edit
                  </button>
                  <button
                    onClick={() => deletePlan(plan.id)}
                    className="flex items-center gap-2 px-3 py-2 text-sm bg-red-100 text-red-600 rounded-md hover:bg-red-200 transition"
                  >
                    <FaTrashAlt /> Delete
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* No Plans Message */}
        {plans.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-500 text-lg mt-10 text-center"
          >
            No saving plans found. Start by adding a new plan!
          </motion.p>
        )}
      </div>
    </div>
  );
}

export default MyPlans;
