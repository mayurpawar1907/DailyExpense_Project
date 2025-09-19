import React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { signup } from "../Featurs/auth/authslice";
import { useDispatch, useSelector } from "react-redux";
import { toast, Bounce } from "react-toastify";
import { CheckCircle2, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom"; // ✅ Added

export default function Signup({ onClose }) {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.auth.users);
  const navigate = useNavigate(); // ✅ Added

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    const userExists = users.find((u) => u.email === data.email);
    if (userExists) {
      toast.error(
        <div className="flex items-center gap-3">
          <XCircle className="w-6 h-6 text-red-600 animate-pulse" />
          <span className="font-semibold tracking-wide">Email already registered</span>
        </div>,
        {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: false,
          transition: Bounce,
          className:
            "bg-white border border-red-200 shadow-lg rounded-xl px-4 py-3 text-gray-900 font-[Poppins] flex items-center",
          bodyClassName: "text-sm",
          progressClassName: "bg-red-500",
        }
      );
      return;
    }

    // ✅ Save new user
    dispatch(signup({ name: data.name, email: data.email, password: data.password }));

    // ✅ Success toast
    toast.success(
      <div className="flex items-center gap-3">
        <CheckCircle2 className="w-6 h-6 text-green-600 animate-bounce" />
        <span className="font-semibold tracking-wide">Signup Successful</span>
      </div>,
      {
        position: "top-center",
        autoClose: 3500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: false,
        transition: Bounce,
        className:
          "bg-white border border-green-200 shadow-lg rounded-xl px-4 py-3 text-gray-900 font-[Poppins] flex items-center",
        bodyClassName: "text-sm",
        progressClassName: "bg-green-500",
      }
    );

    reset();

    // ✅ Close modal if provided
    if (onClose) onClose();

    // ✅ Redirect to login
    navigate("/login");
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

        {/* Heading */}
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
          {/* Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1 font-[Poppins]">
              Name
            </label>
            <input
              {...register("name", { required: "Name is required" })}
              type="text"
              placeholder="Enter your name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-[Poppins]"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1 font-[Poppins]">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1 font-[Poppins]">
              Email
            </label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-[Poppins]"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1 font-[Poppins]">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1 font-[Poppins]">
              Password
            </label>
            <input
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              type="password"
              placeholder="Enter your password"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-[Poppins]"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1 font-[Poppins]">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg shadow-md transition font-[Poppins]"
            type="submit"
          >
            Signup
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
