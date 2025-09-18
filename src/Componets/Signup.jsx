// src/pages/Signup.jsx
import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { useForm } from "react-hook-form";
import { signup } from "../Featurs/auth/authslice";

import { useDispatch } from "react-redux";
export default function Signup({ onClose, openLogin }) {
    const dispatch = useDispatch();
    const {
    register,
    handleSubmit,
    formState:{errors},
    }=useForm();

    const onSubmit = (data) => {
        dispatch(signup({ email: data.email, password: data.password }));
        onClose();
      
    };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 mx-4 relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 font-bold text-lg"
        >
          ✕
        </button>

        {/* Title */}
        <motion.h3
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-center mb-6 text-gray-800 font-[Poppins]"
        >
          Signup 
        </motion.h3>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1 font-[Poppins]">
              Name
            </label>
            <input
              name="name"
              
              type="text"
              placeholder="Enter your name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-[Poppins]"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1 font-[Poppins]">
              Email
            </label>
            <input
            name="email"
            {
                ...register("email",{
                    required:"Email is required",
                    pattern:{
                        value:/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message:"Invalid email address"

                    }
                })
            }
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-[Poppins]"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1 font-[Poppins]">{errors.email.message}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1 font-[Poppins]">
              Password
            </label>
            <input
            name="password"
            {
                ...register("password",{
                    required:"Password is required",
                    minLength:{
                        value:6,
                        message:"Password must be at least 6 characters"
                    }
                })

            }
              type="password"
              placeholder="Enter your password"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-[Poppins]"
            />
            {errors.password && <p className="text-red-500 text-sm mt-1 font-[Poppins]">{errors.password.message}</p>}
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg shadow-md transition font-[Poppins]"
            type="submit"
          >
            Signup
          </motion.button>
        </form>

        {/* Links */}
        <div className="flex justify-between mt-4 text-sm text-gray-500 font-[Poppins]">
         
          {/* <button
            onClick={() => { onClose(); openLogin(); }}
            className="hover:text-indigo-600 transition font-[Poppins]"
          >
            Sign In
          </button> */}
        </div>
      </motion.div>
    </div>
  );
}
