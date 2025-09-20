import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { MdDashboard, MdSavings } from "react-icons/md";
import { FaCalendarAlt, FaMoneyBillWave, FaUserCircle } from "react-icons/fa";
import { GiTargetPrize } from "react-icons/gi";
import { LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch } from "react-redux";
import { logout } from "../Featurs/auth/authslice";

function Sidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showSavingPlans, setShowSavingPlans] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogoutConfirm = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className="bg-[#F1F3F6] h-auto p-4 w-64 shadow-[4px_0_10px_rgba(0,0,0,0.1)] relative overflow-y-hidden">

      {/* Dashboard */}
      <div className="ml-4 flex gap-2 cursor-pointer mt-3 mb-3">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <MdDashboard size={20} style={{ color: "#4285F4" }} />
        </div>
        <NavLink to="/dash">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
            Dashboard
          </h2>
        </NavLink>
      </div>

      {/* Calendar */}
      <div className="p-4 flex gap-2 cursor-pointer">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <FaCalendarAlt size={20} style={{ color: "#4285F4" }} />
        </div>
        <NavLink to="/calendar">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
            Calendar
          </h2>
        </NavLink>
      </div>

      {/* Expenses */}
      <div className="p-4 flex gap-2 cursor-pointer">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <FaMoneyBillWave size={20} style={{ color: "#4285F4" }} />
        </div>
        <NavLink to="/list">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
            Expenses
          </h2>
        </NavLink>
      </div>

      {/* Savings */}
      <div className="p-4 flex gap-2 cursor-pointer">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <MdSavings size={20} style={{ color: "#4285F4" }} />
        </div>
        <NavLink to="/saving">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
            Savings
          </h2>
        </NavLink>
      </div>

      {/* Budget Planner */}
      <div className="p-4 flex gap-2 cursor-pointer">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <MdSavings size={20} style={{ color: "#4285F4" }} />
        </div>
        <NavLink to="/budge">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
            Budget Planner
          </h2>
        </NavLink>
      </div>

      {/* Saving Plans */}
      <div
        className="p-4 flex gap-2 cursor-pointer relative"
        onClick={() => setShowSavingPlans(!showSavingPlans)}
      >
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <GiTargetPrize size={20} style={{ color: "#4285F4" }} />
        </div>
        <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
          Saving Plans
        </h2>
      </div>

      {/* My Plans */}
      <div className="p-4 flex gap-2 cursor-pointer">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <MdSavings size={20} style={{ color: "#4285F4" }} />
        </div>
        <NavLink to="/myplans">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
            My Plans
          </h2>
        </NavLink>
      </div>

      {/* Profile */}
      <div className="p-4 flex gap-2 cursor-pointer">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <FaUserCircle size={20} style={{ color: "#4285F4" }} />
        </div>
        <NavLink to="/profile">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
            Profile
          </h2>
        </NavLink>
      </div>

      {/* Logout */}
      <div
        className="p-4 flex gap-2 cursor-pointer"
        onClick={() => setShowLogoutModal(true)}
      >
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <LogOut size={20} style={{ color: "#4285F4" }} />
        </div>
        <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
          Logout
        </h2>
      </div>

      {/* Logout Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0  bg-opacity-40 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 rounded-2xl shadow-lg w-80 text-center"
            >
              <h2 className="text-xl font-bold mb-4 text-red-600">⚠️ Confirm Logout</h2>
              <p className="mb-6 text-gray-600">
                Are you sure you want to logout? You will need to login again.
              </p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={handleLogoutConfirm}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  Yes, Logout
                </button>
                <button
                  onClick={() => setShowLogoutModal(false)}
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
  );
}

export default Sidebar;
