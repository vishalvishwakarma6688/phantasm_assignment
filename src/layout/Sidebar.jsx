import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FiHome,
  FiUsers,
  FiBox,
  FiSettings,
  FiMenu,
  FiX,
  FiLayers,
  FiGrid,
  FiUser
} from "react-icons/fi";

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);
  const [open, setOpen] = useState(false);

  const menu = [
    { to: "/dashboard", label: "Dashboard", icon: <FiHome />, roles: ["admin", "user"] },
    { to: "/users", label: "Users", icon: <FiUsers />, roles: ["admin"] },
    { to: "/products", label: "Products", icon: <FiBox />, roles: ["admin", "user"] },
    { to: "/settings", label: "Settings", icon: <FiSettings />, roles: ["admin"] },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden p-3 fixed top-4 left-4 bg-white/80 shadow rounded-xl z-50"
      >
        <FiMenu size={24} className="text-gray-700" />
      </button>

      {/* Overlay for mobile */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm lg:hidden z-40"
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed lg:static top-0 left-0
          h-100vh w-64 
          bg-white/90 backdrop-blur-xl shadow-xl border-r border-gray-200
          p-6 flex flex-col justify-between
          z-50 transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >

        {/* TOP SECTION (Header + Menu) */}
        <div>
          {/* Header */}
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-3">
              {user?.role === "admin" ? (
                <>
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-md">
                    <FiLayers size={22} className="text-white" />
                  </div>
                  <span className="text-xl tracking-wide font-bold text-gray-700">
                    Admin Panel
                  </span>
                </>
              ) : (
                <>
                  <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center shadow-md">
                    <FiUser size={22} className="text-white" />
                  </div>
                  <span className="text-xl tracking-wide font-bold text-gray-700">
                    User Dashboard
                  </span>
                </>
              )}
            </div>

            {/* Close button on mobile */}
            <button
              onClick={() => setOpen(false)}
              className="lg:hidden p-2 bg-gray-200 rounded-lg"
            >
              <FiX size={20} className="text-gray-700" />
            </button>
          </div>

          {/* Menu */}
          <nav className="space-y-2">
            {menu
              .filter((item) => item.roles.includes(user?.role))
              .map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `
                      flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700
                      transition-all cursor-pointer
                      ${isActive
                      ? "bg-blue-600 text-white shadow-md scale-[1.02]"
                      : "hover:bg-blue-50 hover:text-blue-700"
                    }
                    `
                  }
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                </NavLink>
              ))}
          </nav>
        </div>

        {/* FOOTER — FIXED BOTTOM */}
        <div className="pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500">Logged in as:</p>
          <p className="font-semibold text-gray-700 text-sm capitalize">
            {user?.role}
          </p>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
