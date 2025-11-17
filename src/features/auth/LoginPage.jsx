import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "./authSlice";
import { useNavigate } from "react-router-dom";
import { FiMail, FiLock } from "react-icons/fi";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const adminCreds = {
      email: "admin@company.com",
      password: "admin123",
      role: "admin",
    };

    const userCreds = {
      email: "user@company.com",
      password: "user123",
      role: "user",
    };

    let loggedInUser = null;

    if (email === adminCreds.email && password === adminCreds.password) {
      loggedInUser = adminCreds;
    } else if (email === userCreds.email && password === userCreds.password) {
      loggedInUser = userCreds;
    } else {
      setError("Invalid email or password");
      return;
    }

    dispatch(
      loginSuccess({
        user: { email: loggedInUser.email, role: loggedInUser.role },
        token: "mock-token-123",
      })
    );

    navigate("/dashboard");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-purple-100">

      <div className="backdrop-blur-xl bg-white/30 shadow-2xl border border-white/40 p-10 rounded-2xl w-[380px]">
        
        <h2 className="text-3xl font-bold text-center text-gray-700 mb-6">
          Welcome Back 👋
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Email */}
          <div className="relative">
            <FiMail className="absolute left-3 top-3 text-gray-500 text-xl" />
            <input
              type="email"
              placeholder="Email address"
              className="w-full pl-11 pr-3 py-3 border rounded-lg text-gray-700
                         focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FiLock className="absolute left-3 top-3 text-gray-500 text-xl" />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-11 pr-3 py-3 border rounded-lg text-gray-700
                         focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white cursor-pointer py-3 rounded-lg 
                      text-lg font-medium hover:bg-blue-700 
                      transition-all shadow-md"
          >
            Login
          </button>

          <p className="text-xs text-gray-700 text-center mt-3 leading-5">
            <span className="font-semibold text-gray-800">Admin</span> → admin@company.com / admin123  
            <br />
            <span className="font-semibold text-gray-800">User</span> → user@company.com / user123
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
