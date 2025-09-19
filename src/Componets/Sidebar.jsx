import React, { useState } from "react";
import Dash from "../assets/dash.svg";
import Table from "../assets/table.svg";
import Billing from "../assets/billing.svg";
import RTL from "../assets/rtl.svg";
import profile2 from "../assets/profile2.svg";
import Question from "../assets/Question.svg";
import SettingsIcon from "../assets/Setting.svg";
import { NavLink } from "react-router-dom";
import { FaPiggyBank, FaRegListAlt, FaPlusCircle } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

function Sidebar() {
  const [showSettings, setShowSettings] = useState(false);
  const [showSavingPlans, setShowSavingPlans] = useState(false);

  return (
    <div className="bg-[#F1F3F6] h-screen p-4 w-64 shadow-[4px_0_10px_rgba(0,0,0,0.1)] relative overflow-y-hidden">
      
      {/* Dashboard Option */}
      <div className="ml-4 flex gap-2 cursor-pointer mt-3 mb-3">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <img src={Dash} alt="Dashboard" className="h-[20px] w-[20px] object-cover" />
        </div>
        <NavLink to="/dash">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
            Dashboard
          </h2>
        </NavLink>
      </div>

      {/* Calendar Option */}
      <div className="p-4 flex gap-2 cursor-pointer">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <img src={Table} alt="Calendar" className="h-[20px] w-[20px] object-cover" />
        </div>
        <NavLink to="/calendar">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
            Calendar
          </h2>
        </NavLink>
      </div>

      {/* Billing Option */}
      <div className="p-4 flex gap-2 cursor-pointer">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <img src={Billing} alt="Billing" className="h-[20px] w-[20px] object-cover" />
        </div>
        <NavLink to="/billing">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
            Billing
          </h2>
        </NavLink>
      </div>

      {/* RTL Option */}
      <div className="p-4 flex gap-2 cursor-pointer">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <img src={RTL} alt="RTL" className="h-[20px] w-[20px] object-cover" />
        </div>
        <NavLink to="/taskbudget">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
            RTL
          </h2>
        </NavLink>
      </div>

      {/* Savings Option */}
      <div className="p-4 flex gap-2 cursor-pointer">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md text-[#4A5568]">
          <FaPiggyBank size={20} />
        </div>
        <NavLink to="/saving">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
            Savings
          </h2>
        </NavLink>
      </div>

      {/* Saving Plans Dropdown */}
      <div
        className="p-4 flex gap-2 cursor-pointer relative"
        onClick={() => setShowSavingPlans(!showSavingPlans)}
      >
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md text-[#4A5568]">
          <FaRegListAlt size={20} />
        </div>
        <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
          Saving Plans
        </h2>

        <AnimatePresence>
          {showSavingPlans && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="absolute left-[50px] top-[60px] bg-white shadow-lg rounded-lg w-44 p-3 z-50"
            >
              <NavLink
                to="/myplans"
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-md text-[#4A5568] font-medium"
              >
                <FaRegListAlt /> My Plans
              </NavLink>
              <NavLink
                to="/addplans"
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-md text-[#4A5568] font-medium"
              >
                <FaPlusCircle /> Add Plan
              </NavLink>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Add Expense Option */}
      <div className="p-4 flex gap-2 cursor-pointer">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <img src={Question} alt="Add Expense" className="h-[20px] w-[20px] object-cover" />
        </div>
        <NavLink to="/add">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">
            Add Expense
          </h2>
        </NavLink>
      </div>

      {/* Settings Option */}
      <div
        className="p-4 flex gap-2 cursor-pointer relative"
        onClick={() => setShowSettings(!showSettings)}
      >
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <img src={SettingsIcon} alt="Settings" className="h-[20px] w-[20px] object-cover" />
        </div>
        <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">Settings</h2>

        {/* Popup for Settings */}
        {showSettings && (
          <div className="absolute top-[60px] left-[50px] bg-white shadow-lg rounded-lg w-40 p-3 z-50">
            <button className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded-md text-red-600 font-semibold">
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Profile Option */}
      <div className="p-4 flex gap-2 cursor-pointer">
        <div className="h-[30px] w-[30px] bg-white flex justify-center items-center rounded-md">
          <img src={profile2} alt="profile" className="h-[20px] w-[20px] object-cover" />
        </div>
        <NavLink to="/profile">
          <h2 className="font-[poppins] font-semibold text-[15px] text-[#4A5568] mt-1">Profile</h2>
        </NavLink>
      </div>
    </div>
  );
}

export default Sidebar;
