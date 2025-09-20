import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { motion, AnimatePresence } from "framer-motion";
import { FaTrashAlt, FaEdit, FaPlus } from "react-icons/fa"; 
import { NavLink } from "react-router-dom";

function MyPlans() {
  const [plans, setPlans] = useState([
    { id: 1, name: "Travel Fund", target: 50000, saved: 15000 },
    { id: 2, name: "Emergency Fund", target: 80000, saved: 30000 },
    { id: 3, name: "New Laptop", target: 60000, saved: 25000 },
  ]);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState(null);

  const deletePlan = (id) => {
    setPlans(plans.filter((plan) => plan.id !== id));
    setShowDeleteModal(false);
  };

  const editPlan = (id) => {
    alert(`Edit functionality for Plan ID ${id} coming soon!`);
  };

  const openDeleteModal = (id) => {
    setSelectedPlanId(id);
    setShowDeleteModal(true);
  };

  const cancelDelete = () => {
    setSelectedPlanId(null);
    setShowDeleteModal(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-6">
        <div className="flex items-center justify-between mb-6">
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold text-gray-800 flex items-center gap-2"
          >
            📊 My Saving Plans
          </motion.h1>

          <NavLink to="/addplans">
            <motion.button
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md shadow-md"
            >
              <FaPlus /> Add Plan
            </motion.button>
          </NavLink>
        </div>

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
                <h2 className="text-xl font-semibold text-gray-700">{plan.name}</h2>
                <p className="text-sm text-gray-500 mt-2">Target: ₹{plan.target.toLocaleString()}</p>
                <p className="text-sm text-gray-500">Saved: ₹{plan.saved.toLocaleString()}</p>
                <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
                  <div
                    className="bg-teal-500 h-3 rounded-full"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-2">{progress}% completed</p>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => editPlan(plan.id)}
                    className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-100 text-blue-600 rounded-md hover:bg-blue-200 transition"
                  >
                    <FaEdit /> Edit
                  </button>
                  <button
                    onClick={() => openDeleteModal(plan.id)}
                    className="flex items-center gap-2 px-3 py-2 text-sm bg-red-100 text-red-600 rounded-md hover:bg-red-200 transition"
                  >
                    <FaTrashAlt /> Delete
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {plans.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-500 text-lg mt-10 text-center"
          >
            No saving plans found. Start by adding a new plan!
          </motion.p>
        )}

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {showDeleteModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white p-6 rounded-2xl shadow-lg w-80 text-center"
              >
                <h2 className="text-xl font-bold mb-4 text-red-600">⚠️ Confirm Delete</h2>
                <p className="mb-6 text-gray-600">Are you sure you want to delete this saving plan? This action cannot be undone.</p>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => deletePlan(selectedPlanId)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                  >
                    Yes, Delete
                  </button>
                  <button
                    onClick={cancelDelete}
                    className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default MyPlans;
