// src/pages/ProfilePage.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Camera,
  Save,
  Edit2,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";
import Sidebar from "../Componets/Sidebar";

export default function ProfilePage() {
  const [name, setName] = useState("Mayur Pawar");
  const [email, setEmail] = useState("mayur@example.com");
  const [avatar, setAvatar] = useState("/default-avatar.png");
  const [isEditing, setIsEditing] = useState(false);
  const [oldPassword, setOldPassword] = useState("mypassword123");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSave = () => {
    if (newPassword && newPassword !== confirmPassword) {
      alert("❌ New password and Confirm password do not match!");
      return;
    }
    setIsEditing(false);
    alert("✅ Profile updated successfully!");
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(URL.createObjectURL(file));
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-tr from-gray-100 via-white to-indigo-50">
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 px-6 py-4">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-semibold text-center text-gray-800 font-serif mb-4"
        >
          👤 My Profile
        </motion.h1>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto bg-white shadow-2xl rounded-3xl p-8 space-y-6 border border-gray-200"
        >
          {/* Avatar */}
          <div className="flex justify-center relative group">
            <motion.img
              whileHover={{ scale: 1.05 }}
              src={avatar}
              alt="Avatar"
              className="w-32 h-32 rounded-full border-4 border-indigo-200 object-cover shadow-lg transition-transform"
            />
            {isEditing && (
              <label className="absolute bottom-2 right-28 bg-indigo-600 text-white p-2 rounded-full cursor-pointer shadow-md transition hover:bg-indigo-700">
                <Camera size={18} />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* User Details */}
          <div className="space-y-4">
            {/* Name */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-3"
            >
              <User className="w-5 h-5 text-indigo-600" />
              {isEditing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-300"
                />
              ) : (
                <p className="text-lg font-medium text-gray-800">{name}</p>
              )}
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-3"
            >
              <Mail className="w-5 h-5 text-indigo-600" />
              {isEditing ? (
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-300"
                />
              ) : (
                <p className="text-gray-700">{email}</p>
              )}
            </motion.div>

            {/* Old Password */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="flex items-center gap-3"
            >
              <Lock className="w-5 h-5 text-indigo-600" />
              {isEditing ? (
                <input
                  type="password"
                  placeholder="Old Password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-300"
                />
              ) : (
                <div className="flex items-center w-full justify-between">
                  <p className="text-gray-700">
                    Password: {showPassword ? oldPassword : "••••••••"}
                  </p>
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-indigo-600 hover:text-indigo-800"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              )}
            </motion.div>

            {/* New Password Fields */}
            {isEditing && (
              <>
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-indigo-600" />
                  <input
                    type="password"
                    placeholder="New Password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-300"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-indigo-600" />
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-300"
                  />
                </div>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4 pt-4">
            {!isEditing ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition"
              >
                <Edit2 size={16} />
                Edit Profile
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSave}
                className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-green-700 transition"
              >
                <Save size={16} />
                Save Changes
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
