import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { motion } from "framer-motion";

const AddPlan = () => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !date || !time) {
      alert("Please fill all required fields!");
      return;
    }

    const newPlan = { title, desc, date, time };
    console.log("Plan Added:", newPlan);
    alert("✅ Plan Added Successfully!");

    // Reset form
    setTitle("");
    setDesc("");
    setDate("");
    setTime("");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Form Container */}
      <motion.main
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 flex items-center justify-center p-6 relative bottom-[18px]"
      >
        <div className="bg-white shadow-2xl rounded-3xl w-full max-w-lg h-[90vh] flex flex-col p-10">
          {/* Form Title */}
          <h2 className="text-2xl font-bold text-center text-indigo-600 mb-4 animate-pulse relative bottom-[19px]">
            ➕ Add New Plan
          </h2>

          {/* Form Fields */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-between h-full"
          >
            <div className="flex-1 flex flex-col justify-between gap-6">
              {/* Title */}
              <div className="relative bottom-[10px]">
                <label className="block text-gray-700 font-medium mb-2">
                  Plan Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter plan title"
                  className="w-full px-5 py-3 border-1 border-indigo-300 rounded-2xl shadow-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 outline-none transition-all duration-300 hover:border-indigo-500"
                  required
                />
              </div>

              {/* Description */}
              <div  className="relative bottom-[15px]">
                <label className="block text-gray-700 font-medium mb-1">
                  Description
                </label>
                <textarea
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Enter details..."
                  rows="4"
                  className="w-full px-5 py-3 border-1 border-indigo-300 rounded-2xl shadow-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 outline-none transition-all duration-300 hover:border-indigo-500 resize-none h-[80px]"
                ></textarea>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative bottom-[15px]">
                  <label className="block text-gray-700 font-medium mb-1">
                    Date *
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-5 py-3 border-1 border-indigo-300 rounded-2xl shadow-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 outline-none transition-all duration-300 hover:border-indigo-500"
                    required
                  />
                </div>
                <div  className="relative bottom-[15px]">
                  <label className="block text-gray-700 font-medium mb-1">
                    Time *
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-5 py-3 border-1 border-indigo-300 rounded-2xl shadow-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 outline-none transition-all duration-300 hover:border-indigo-500"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-4 mt-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              Add Plan
            </motion.button>
          </form>
        </div>
      </motion.main>
    </div>
  );
};

export default AddPlan;
