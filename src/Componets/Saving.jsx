import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { motion, AnimatePresence } from "framer-motion";

const GoalsPage = () => {
  const [goals, setGoals] = useState([
    { id: 1, title: "Buy a Bike", target: 100000, saved: 45000 },
    { id: 2, title: "Emergency Fund", target: 50000, saved: 20000 },
    { id: 3, title: "Vacation Trip", target: 30000, saved: 12000 },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: "", target: "", saved: "" });

  // Add new goal
  const handleAddGoal = () => {
    if (!newGoal.title || !newGoal.target) return;
    setGoals([
      ...goals,
      {
        id: Date.now(),
        title: newGoal.title,
        target: Number(newGoal.target),
        saved: Number(newGoal.saved || 0),
      },
    ]);
    setNewGoal({ title: "", target: "", saved: "" });
    setShowModal(false);
  };

  // Update savings
  const handleAddSaving = (id, amount = 5000) => {
    setGoals(
      goals.map((g) =>
        g.id === id ? { ...g, saved: Math.min(g.saved + amount, g.target) } : g
      )
    );
  };

  // Delete goal
  const handleDelete = (id) => {
    setGoals(goals.filter((g) => g.id !== id));
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Goals Section */}
      <div className="flex-1 p-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-gray-800 mb-6"
        >
          My Savings Goals
        </motion.h1>

        {/* Add Goal Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowModal(true)}
          className="mb-6 px-5 py-2 bg-gradient-to-r from-green-400 to-blue-500 
                     text-white rounded-lg shadow-lg hover:shadow-2xl 
                     transition-all font-semibold tracking-wide"
        >
          ➕ Add New Goal
        </motion.button>

        {/* Goals List */}
        <div className="grid md:grid-cols-2 gap-6">
          {goals.map((goal, idx) => {
            const progress = Math.min((goal.saved / goal.target) * 100, 100);

            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all relative"
              >
                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(goal.id)}
                  className="absolute top-3 right-3 text-red-500 hover:text-red-700"
                >
                  ❌
                </button>

                <h2 className="text-lg font-semibold text-gray-700 mb-2">
                  {goal.title}
                </h2>
                <p className="text-sm text-gray-500 mb-4">
                  Target: ₹{goal.target.toLocaleString()} | Saved: ₹
                  {goal.saved.toLocaleString()}
                </p>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden mb-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1 }}
                    className={`h-4 ${
                      progress >= 100
                        ? "bg-gradient-to-r from-purple-400 to-pink-500"
                        : "bg-gradient-to-r from-green-400 to-blue-500"
                    } rounded-full`}
                  ></motion.div>
                </div>

                <p className="text-sm font-medium text-gray-600 mb-4">
                  {progress.toFixed(1)}% completed
                </p>

                {/* Add Savings Button */}
                {progress < 100 ? (
                  <button
                    onClick={() => handleAddSaving(goal.id)}
                    className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600 transition"
                  >
                    + Add ₹5,000
                  </button>
                ) : (
                  <span className="text-purple-600 font-bold">
                    🎉 Goal Reached!
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Add Goal Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: -50, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -50, opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, type: "spring", stiffness: 120 }}
              className="bg-white rounded-2xl p-6 w-[400px] shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
              >
                ✕
              </button>

              {/* Title */}
              <h2 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                🎯 Add New Goal
              </h2>

              {/* Inputs */}
              <input
                type="text"
                placeholder="Goal Title"
                value={newGoal.title}
                onChange={(e) =>
                  setNewGoal({ ...newGoal, title: e.target.value })
                }
                className="w-full border border-gray-300 p-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                placeholder="Target Amount"
                value={newGoal.target}
                onChange={(e) =>
                  setNewGoal({ ...newGoal, target: e.target.value })
                }
                className="w-full border border-gray-300 p-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                placeholder="Initial Saved Amount"
                value={newGoal.saved}
                onChange={(e) =>
                  setNewGoal({ ...newGoal, saved: e.target.value })
                }
                className="w-full border border-gray-300 p-3 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />

              {/* Buttons */}
              <div className="flex justify-end gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAddGoal}
                  className="px-5 py-2 bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-lg shadow-lg hover:shadow-xl transition"
                >
                  Add Goal
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GoalsPage;
