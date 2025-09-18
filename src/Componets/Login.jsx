// src/pages/Login.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { login, clearError } from "../Featurs/auth/authslice";
import { toast, Bounce, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import Signup from "./Signup";
import { CheckCircle2, XCircle } from "lucide-react";

export default function Login({ onClose }) {
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { error, isLoggedIn } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Handle login submission
  const onSubmit = (data) => {
    dispatch(login({ email: data.email, password: data.password }));
  };

  // Success toast
  useEffect(() => {
    if (isLoggedIn) {
      toast.success(
        <div className="flex items-center gap-3">
          <CheckCircle2 className="text-green-600 w-6 h-6 animate-bounce" />
          <span className="font-semibold tracking-wide">Login Successful </span>
        </div>,
        {
          toastId: "login-success", // ✅ prevent duplicates
          position: "top-center",
          autoClose: 2000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: false,
          draggable: false,
          transition: Bounce,
          className:
            "bg-gradient-to-r from-green-50 via-white to-green-50 border border-green-200 shadow-lg rounded-xl px-4 py-3 text-gray-800 font-[Poppins]",
          bodyClassName: "text-base",
        }
      );

      setTimeout(() => {
        navigate("/dashboard");
        if (onClose) onClose();
      }, 2000);
    }
  }, [isLoggedIn, navigate, onClose]);

  // Error toast
  useEffect(() => {
    if (error) {
      toast.error(
        <div className="flex items-center gap-3">
          <XCircle className="text-red-600 w-6 h-6 animate-pulse" />
          <span className="font-semibold tracking-wide">{error}</span>
        </div>,
        {
          toastId: "login-error", // ✅ prevent duplicates
          position: "top-center",
          autoClose: 2500,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: false,
          draggable: false,
          transition: Bounce,
          className:
            "bg-gradient-to-r from-red-50 via-white to-red-50 border border-red-200 shadow-lg rounded-xl px-4 py-3 text-gray-800 font-[Poppins]",
          bodyClassName: "text-base",
        }
      );
      dispatch(clearError());
      reset();
    }
  }, [error, dispatch, reset]);

  // Open signup modal
  if (isSignupOpen) return <Signup onClose={() => setIsSignupOpen(false)} />;

  return (
    <>
      <ToastContainer limit={1} /> {/* ✅ Only 1 toast at a time */}
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 mx-4 relative"
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 font-bold text-lg"
          >
            ✕
          </button>

          <motion.h3 className="text-2xl font-bold text-center mb-6 text-gray-800 font-[Poppins]">
            Login
          </motion.h3>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-600 mb-1 font-[Poppins]">
                Email
              </label>
              <input
                {...register("email", { required: "Email is required" })}
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-[Poppins]"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-600 mb-1 font-[Poppins]">
                Password
              </label>
              <input
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 6, message: "Password must be at least 6 characters" },
                })}
                type="password"
                placeholder="Enter your password"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-[Poppins]"
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg shadow-md transition font-[Poppins]"
              type="submit"
            >
              Login
            </motion.button>

            <p
              onClick={() => setIsSignupOpen(true)}
              className="cursor-pointer mt-3 text-indigo-600 text-sm text-center font-[Poppins]"
            >
              <span className="text-black">Don’t have an account?</span>{" "}
              <span className="text-blue-600">Sign up</span>
            </p>
          </form>
        </motion.div>
      </div>
    </>
  );
}
