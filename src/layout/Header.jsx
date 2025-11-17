import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { FiLogOut, FiUser } from "react-icons/fi";

const Header = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogoutConfirm = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <>
      <header
        className="
        bg-white/80 backdrop-blur-md 
        shadow-sm border-b border-gray-200 
        px-6 py-4 
        flex justify-between items-center
      "
      >
        {/* Left Title */}
        <h1 className="text-xl font-bold text-gray-700 tracking-wide">
          Welcome, <span className="capitalize">{user?.role}</span> 👋
        </h1>

        {/* Right Side: User info + Logout */}
        <div className="flex items-center gap-6">

          {/* User Avatar */}
          <div className="flex items-center gap-3">
            <div
              className="
              w-10 h-10 rounded-full bg-blue-100 
              flex items-center justify-center
            "
            >
              <FiUser className="text-blue-600 text-xl" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">
                {user?.email}
              </p>
              <span
                className="
                text-xs px-2 py-0.5 rounded-full 
                bg-blue-600 text-white capitalize
              "
              >
                {user?.role}
              </span>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={() => setShowLogoutModal(true)}
            className="
            flex items-center gap-2
            bg-red-500 hover:bg-red-600
            text-white px-4 py-2 rounded-lg
            transition-all shadow-sm cursor-pointer
          "
          >
            <FiLogOut className="text-lg" />
            Logout
          </button>

        </div>
      </header>

      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-80 text-center">

            <h2 className="text-lg font-bold text-gray-800 mb-3">
              Confirm Logout
            </h2>

            <p className="text-gray-600 mb-6">
              Are you sure you want to logout?
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 cursor-pointer hover:bg-gray-100 transition"
              >
                Cancel
              </button>

              <button
                onClick={handleLogoutConfirm}
                className="px-4 py-2 rounded-lg bg-red-600 cursor-pointer text-white hover:bg-red-700 transition"
              >
                Logout
              </button>
            </div>

          </div>
        </div>
      )}

    </>
  );
};

export default Header;