// src/components/AddExpense.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import Sidebar from "./Sidebar";
import Userlogo from "../assets/User-logo.png";
import Mail from "../assets/Mail.png";
import Key from "../assets/Key.png";
import Country from "../assets/Country.png";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { use } from "react";
import { addExpense } from "../Featurs/expense/expenseSlice";
function AddExpense() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const dispatch = useDispatch();

  // Dropdown state
  const [expenseBy, setExpenseBy] = useState("");
  const [paymentType, setPaymentType] = useState("");

  const expenseByOptions = ["John Doe", "Jane Smith", "Admin"];
  const paymentTypeOptions = ["Cash", "Card", "UPI", "Net Banking"];

  const onSubmit = (data) => {
    dispatch(addExpense(data))
    
    reset();
  };

  return (
    <div className="flex min-h-screen relative bottom-[15px] bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl flex flex-col gap-6"
        >
          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold text-center text-gray-800 font-[Poppins]"
          >
            Add Expense
          </motion.h1>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
            {/* Item Description */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="relative flex flex-col"
            >
              <div className="flex items-center gap-3 px-4 py-2 border border-gray-300 rounded-2xl shadow-md focus-within:ring-2 focus-within:ring-black transition">
                <img src={Userlogo} alt="user" className="w-5 h-5" />
                <input
                  type="text"
                  placeholder="Item Description"
                  {...register("description", { required: "Description is required" })}
                  className="flex-1 bg-transparent outline-none text-gray-700 font-[Poppins] placeholder-gray-400 text-sm"
                />
              </div>
              {errors.description && (
                <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
              )}
            </motion.div>

            {/* Amount */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative flex flex-col"
            >
              <div className="flex items-center gap-3 px-4 py-2 border border-gray-300 rounded-2xl shadow-md focus-within:ring-2 focus-within:ring-black transition">
                <img src={Mail} alt="amount" className="w-5 h-5" />
                <input
                  type="number"
                  placeholder="Amount"
                  {...register("amount", { required: "Amount is required" })}
                  className="flex-1 bg-transparent outline-none text-gray-700 font-[Poppins] placeholder-gray-400 text-sm"
                />
              </div>
              {errors.amount && (
                <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
              )}
            </motion.div>

            {/* Expense By Dropdown */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative flex flex-col"
            >
              <div className="flex items-center gap-3 px-4 py-2 border border-gray-300 rounded-2xl shadow-md focus-within:ring-2 focus-within:ring-black transition">
                <img src={Key} alt="expense by" className="w-5 h-5" />
                <select
                  {...register("expenseBy", { required: "Expense By is required" })}
                  value={expenseBy}
                  onChange={(e) => setExpenseBy(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-gray-700 font-[Poppins] text-sm cursor-pointer"
                >
                  <option value="">Expense By</option>
                  {expenseByOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              {errors.expenseBy && (
                <p className="text-red-500 text-sm mt-1">{errors.expenseBy.message}</p>
              )}
            </motion.div>

            {/* Payment Type Dropdown */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative flex flex-col"
            >
              <div className="flex items-center gap-3 px-4 py-2 border border-gray-300 rounded-2xl shadow-md focus-within:ring-2 focus-within:ring-black transition">
                <img src={Key} alt="payment type" className="w-5 h-5" />
                <select
                  {...register("paymentType", { required: "Payment Type is required" })}
                  value={paymentType}
                  onChange={(e) => setPaymentType(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-gray-700 font-[Poppins] text-sm cursor-pointer"
                >
                  <option value="">Payment Type</option>
                  {paymentTypeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              {errors.paymentType && (
                <p className="text-red-500 text-sm mt-1">{errors.paymentType.message}</p>
              )}
            </motion.div>

            {/* Date */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="relative flex flex-col"
            >
              <div className="flex items-center gap-3 px-4 py-2 border border-gray-300 rounded-2xl shadow-md focus-within:ring-2 focus-within:ring-black transition">
                <img src={Country} alt="date" className="w-5 h-5" />
                <input
                  type="date"
                  {...register("date", { required: "Date is required" })}
                  className="flex-1 bg-transparent outline-none text-gray-700 font-[Poppins] text-sm"
                />
              </div>
              {errors.date && (
                <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>
              )}
            </motion.div>

            {/* Expense Priority */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h2 className="font-[Poppins] font-semibold text-gray-700 mb-2 text-sm ml-1">
                Expense Priority
              </h2>
              <div className="flex gap-3">
                {["Fixed", "Required", "Not Required"].map((priority, idx) => (
                  <motion.label
                    key={priority}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 + idx * 0.1 }}
                    className="flex items-center justify-center gap-2 w-32 h-10 border border-gray-300 rounded-xl cursor-pointer hover:border-indigo-500 transition-all shadow-sm hover:shadow-md"
                  >
                    <input
                      type="radio"
                      {...register("priority", { required: "Priority is required" })}
                      value={priority}
                      className="w-4 h-4 accent-indigo-600"
                    />
                    <span className="font-[Poppins] text-sm text-gray-700">
                      {priority}
                    </span>
                  </motion.label>
                ))}
              </div>
              {errors.priority && (
                <p className="text-red-500 text-sm mt-1">{errors.priority.message}</p>
              )}
            </motion.div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-2 cursor-pointer w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-2xl shadow-lg text-sm font-[Poppins] transition-all"
              type="submit"
            >
              Add Expense
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

export default AddExpense;
