import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { FiUser, FiMail, FiShield, FiSun, FiMoon, FiLock, FiLogOut } from "react-icons/fi";

const Settings = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="max-w-3xl mx-auto">

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Settings</h1>

      {/* Profile Info */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-8 border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <FiUser /> Profile Information
        </h2>

        <div className="space-y-4">

          {/* Email */}
          <div>
            <label className="text-sm text-gray-500 flex items-center gap-2">
              <FiMail /> Email
            </label>
            <input
              value={user?.email}
              readOnly
              className="w-full px-4 py-2 rounded-lg border bg-gray-100 text-gray-600 mt-1"
            />
          </div>

          {/* Role */}
          <div>
            <label className="text-sm text-gray-500 flex items-center gap-2">
              <FiShield /> Role
            </label>
            <input
              value={user?.role}
              readOnly
              className="w-full px-4 py-2 rounded-lg border bg-gray-100 text-gray-600 mt-1 capitalize"
            />
          </div>
        </div>
      </div>

      {/* Theme Settings */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-8 border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <FiSun /> Theme Preferences
        </h2>

        <div className="flex items-center gap-4">
          <button className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center gap-2">
            <FiSun /> Light Mode
          </button>
          <button className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center gap-2">
            <FiMoon /> Dark Mode
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-3">
          (Theme toggle is UI only — functionality can be added later)
        </p>
      </div>

      {/* Change Password */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-8 border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <FiLock /> Change Password
        </h2>

        <div className="space-y-4">
          <input
            type="password"
            placeholder="Current password"
            className="w-full px-4 py-2 rounded-lg border bg-gray-50 focus:ring-2 focus:ring-blue-300 outline-none"
          />

          <input
            type="password"
            placeholder="New password"
            className="w-full px-4 py-2 rounded-lg border bg-gray-50 focus:ring-2 focus:ring-blue-300 outline-none"
          />

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Update Password
          </button>

        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 shadow-md rounded-xl p-6 border border-red-200">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-red-700">
          <FiLogOut /> Log Out
        </h2>

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>

    </div>
  );
};

export default Settings;
