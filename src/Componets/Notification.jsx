// src/pages/NotificationPage.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, X } from "lucide-react";

export default function NotificationPage() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Expense Added",
      message: "You added ₹500 for Food.",
      time: "2 min ago",
      type: "success",
    },
    {
      id: 2,
      title: "Budget Alert",
      message: "You exceeded your monthly budget!",
      time: "10 min ago",
      type: "warning",
    },
    {
      id: 3,
      title: "Payment Reminder",
      message: "Electricity bill due tomorrow.",
      time: "1 hr ago",
      type: "info",
    },
  ]);

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white p-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-gray-800 mb-6 text-center font-[Poppins]"
      >
        Notifications
      </motion.h1>

      <div className="max-w-2xl mx-auto space-y-4">
        <AnimatePresence>
          {notifications.map((n) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.3 }}
              className={`relative p-4 rounded-2xl shadow-md flex items-start gap-3 ${
                n.type === "success"
                  ? "bg-green-50 border-l-4 border-green-500"
                  : n.type === "warning"
                  ? "bg-yellow-50 border-l-4 border-yellow-500"
                  : "bg-blue-50 border-l-4 border-blue-500"
              }`}
            >
              <Bell
                className={`w-6 h-6 mt-1 ${
                  n.type === "success"
                    ? "text-green-600"
                    : n.type === "warning"
                    ? "text-yellow-600"
                    : "text-blue-600"
                }`}
              />

              <div className="flex-1">
                <h2 className="font-semibold text-gray-800">{n.title}</h2>
                <p className="text-sm text-gray-600">{n.message}</p>
                <span className="text-xs text-gray-400">{n.time}</span>
              </div>

              <button
                onClick={() => removeNotification(n.id)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {notifications.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-500 mt-10"
          >
            🎉 No new notifications!
          </motion.p>
        )}
      </div>
    </div>
  );
}
