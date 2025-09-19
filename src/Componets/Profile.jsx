// src/pages/ProfilePage.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Camera, Save, Edit2, Lock, Eye, EyeOff } from "lucide-react";
import Sidebar from "../Componets/Sidebar";
import { useSelector, useDispatch } from "react-redux";
import { setUserDetails } from "../Featurs/auth/authslice";
import toast, { Toaster } from "react-hot-toast";

export default function ProfilePage() {
  const dispatch = useDispatch();
  const userdetails = useSelector((state) => state.auth.currentUser);

  const [name, setName] = useState(userdetails?.name || "Guest User");
  const [email, setEmail] = useState(userdetails?.email || "guest@example.com");
  const [avatar, setAvatar] = useState(userdetails?.avatar || "/default-avatar.png");
  const [isEditing, setIsEditing] = useState(false);
  const [password, setPassword] = useState(userdetails?.password || "mypassword123");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (userdetails) {
      setName(userdetails.name || "Guest User");
      setEmail(userdetails.email || "guest@example.com");
      setPassword(userdetails.password || "mypassword123");
      setAvatar(userdetails.avatar || "/default-avatar.png");
    }
  }, [userdetails]);

  const handleSave = () => {
    if (newPassword && newPassword !== confirmPassword) {
      toast.error("❌ New password and Confirm password do not match!", {
        style: { border: '1px solid #ff4d4f', padding: '16px', color: '#ff4d4f', fontWeight: '500' },
        iconTheme: { primary: '#ff4d4f', secondary: '#fff' },
        duration: 3500,
        position: 'top-right'
      });
      return;
    }

    dispatch(
      setUserDetails({
        name,
        email,
        password: newPassword ? newPassword : password,
        avatar,
      })
    );

    if (newPassword) setPassword(newPassword);
    setNewPassword("");
    setConfirmPassword("");
    setIsEditing(false);

    toast.success("✅ Profile updated successfully!", {
      style: { border: '1px solid #4ade80', padding: '16px', color: '#166534', fontWeight: '500' },
      iconTheme: { primary: '#16a34a', secondary: '#fff' },
      duration: 3000,
      position: 'top-right'
    });
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
        dispatch(
          setUserDetails({
            name,
            email,
            password,
            avatar: reader.result,
          })
        );

        toast.success("🖼 Avatar updated!", {
          style: { border: '1px solid #60a5fa', padding: '16px', color: '#1e3a8a', fontWeight: '500' },
          iconTheme: { primary: '#3b82f6', secondary: '#fff' },
          duration: 2500,
          position: 'top-right'
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-tr from-gray-100 via-white to-indigo-50">
      <Sidebar />
      <div className="flex-1 px-6 py-4 ">
        {/* Hot Toast Provider */}
        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            className: '',
            duration: 3000,
            style: { fontSize: '16px', padding: '14px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
            success: { duration: 3000, theme: { primary: '#4ade80', secondary: '#fff' } },
            error: { duration: 3500, theme: { primary: '#f87171', secondary: '#fff' } },
          }}
        />

        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-semibold text-center text-gray-800 font-serif mb-2 "
        >
          👤 My Profile
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto bg-white shadow-2xl rounded-3xl p-8 space-y-6 border border-gray-200 h-[80vh]"
        >
          {/* Avatar */}
          {/* Avatar */}
<div className="flex justify-center relative">
  <motion.img
    whileHover={{ scale: 1.05 }}
    src={avatar}
    alt="Avatar"
    className="w-50 h-50 rounded-full border-4 border-indigo-200 object-cover shadow-lg transition-transform"
  />

  {/* Camera Icon always visible near avatar */}
  <label
    className="absolute bottom-0 right-[180px] bg-indigo-600 text-white p-3 rounded-full cursor-pointer shadow-md hover:bg-indigo-700 transition"
    title="Change Avatar"
  >
    <Camera size={20} />
    <input
      type="file"
      accept="image/*"
      onChange={handleAvatarChange}
      className="hidden"
    />
  </label>
</div>

          {/* User Details */}
          <div className="space-y-2">
            {/* Name */}
            <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex items-center gap-3">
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
            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex items-center gap-3">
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

            {/* Password */}
            <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-indigo-600" />
              {isEditing ? (
                <input
                  type="password"
                  placeholder="Current Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-300"
                />
              ) : (
                <div className="flex items-center w-full justify-between">
                  <p className="text-gray-700">
                    Password: {showPassword ? password : "••••••••"}
                  </p>
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-indigo-600 hover:text-indigo-800"
                  >
                   <div className="relative right-[300px]">
                     {showPassword ? <EyeOff size={30} /> : <Eye size={30} />}
                   </div>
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
                className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition relative bottom-[5px]"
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
