// src/components/Navbar.jsx
import React, { useState } from "react";
import logo from "../assets/logo.png";
import Setting from "../assets/setting.png";
import Notification from "../assets/notification.png";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";
import Login from "../Componets/Login";
import Signup from "./Signup";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../Featurs/auth/authslice";
import profile from "../assets/profile.png";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  const dispatch = useDispatch();
  const { isLoggedIn, currentUser } = useSelector(state => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="w-full bg-white h-[50px] shadow-sm px-4 md:px-6 flex items-center justify-between relative z-50">
      {/* Logo */}
      <div className="flex items-center gap-2 cursor-pointer">
        <img src={logo} alt="Logo" className="h-[35px] w-[35px]" />
        <h5 className="font-[Poppins] font-semibold text-lg cursor-pointer">Expense Tracker</h5>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-6 ml-auto">
        {/* Always show search bar */}
        <input
          type="text"
          placeholder="Search here..."
          className="w-64 px-4 py-2 border border-gray-300 rounded-lg font-[Poppins] focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {!isLoggedIn ? (
          <>
            {/* Show only Signup & Sign In */}
            <p
              onClick={() => setIsSignupOpen(true)}
              className="cursor-pointer font-[Poppins] font-medium text-gray-700 hover:text-indigo-600 transition"
            >
              Signup
            </p>
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setIsLoginOpen(true)}
            >
              <img src={profile} alt="" className="h-6 w-6 hover:text-indigo-600 transition" />
              <p className="font-[Poppins] font-medium text-gray-700 hover:text-indigo-600 transition relative right-[8px]">
                Sign In
              </p>
            </div>
          </>
        ) : (
          <>
            {/* Show full options after login */}
            <p className="font-[Poppins] font-medium text-gray-700">{currentUser?.name}</p>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg font-[Poppins]"
            >
              Logout
            </button>

            <div className="flex items-center gap-4 cursor-pointer">
              <img src={Setting} alt="Setting" className="h-6 w-6 hover:text-indigo-600 transition" />
              <img src={Notification} alt="Notification" className="h-6 w-6 hover:text-indigo-600 transition" />
            </div>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center ml-auto">
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="focus:outline-none">
          {isMobileMenuOpen ? <XMarkIcon className="h-6 w-6 text-gray-800" /> : <Bars3Icon className="h-6 w-6 text-gray-800" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col gap-4 p-4 md:hidden z-40"
          >
            <input
              type="text"
              placeholder="Search here..."
              className="border border-gray-300 rounded-lg px-3 py-2 font-[Poppins]"
            />

            {!isLoggedIn ? (
              <>
                <p className="cursor-pointer font-[Poppins] font-medium" onClick={() => setIsSignupOpen(true)}>Signup</p>
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIsLoginOpen(true)}>
                  <p className="font-[Poppins] font-medium">Sign In</p>
                </div>
              </>
            ) : (
              <>
                <p className="font-[Poppins] font-medium">{currentUser?.name}</p>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg font-[Poppins]"
                >
                  Logout
                </button>

                <div className="flex items-center gap-4 cursor-pointer">
                  <img src={Setting} alt="Setting" className="h-6 w-6" />
                  <img src={Notification} alt="Notification" className="h-6 w-6" />
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Login Modal */}
      <AnimatePresence>
        {isLoginOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          >
            <Login
              onClose={() => setIsLoginOpen(false)}
              openSignup={() => { setIsLoginOpen(false); setIsSignupOpen(true); }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Signup Modal */}
      <AnimatePresence>
        {isSignupOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          >
            <Signup
              onClose={() => setIsSignupOpen(false)}
              openLogin={() => { setIsSignupOpen(false); setIsLoginOpen(true); }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
