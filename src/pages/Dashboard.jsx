import React from "react";
import { useGetUsersQuery } from "../features/api/userApi";
import { useGetProductsQuery } from "../features/api/productApi";
import { FiUsers, FiBox, FiSmile } from "react-icons/fi";
import WelcomeCard from "../components/WelcomeCard";
import DashboardCharts from "../components/DashboardCharts";

const Dashboard = () => {
  const { data: usersData, isLoading: usersLoading } = useGetUsersQuery({
    page: 1,
    limit: 1000,
    search: "",
    role: "",
  });

  const { data: productsData, isLoading: productsLoading } = useGetProductsQuery({
    page: 1,
    limit: 1000,
    search: "",
    categories: [],
    minPrice: "",
    maxPrice: "",
  });

  const totalUsers = usersData?.total || 0;
  const totalProducts = productsData?.total || 0;

  return (
    <div className="p-4 md:p-6">
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-gray-700 mb-8">Dashboard Overview</h1>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* USERS CARD */}
        <div
          className="
            bg-gradient-to-br from-blue-500 to-blue-600 
            text-white p-6 rounded-2xl shadow-lg 
            hover:shadow-xl transition-all
          "
        >
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-medium">Total Users</h2>
            <FiUsers size={32} className="opacity-80" />
          </div>

          <p className="text-4xl font-bold mt-4">
            {usersLoading ? "..." : totalUsers}
          </p>

          <p className="text-sm mt-2 opacity-90">Active + registered users</p>
        </div>

        {/* PRODUCTS CARD */}
        <div
          className="
            bg-gradient-to-br from-purple-500 to-purple-600 
            text-white p-6 rounded-2xl shadow-lg 
            hover:shadow-xl transition-all
          "
        >
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-medium">Total Products</h2>
            <FiBox size={32} className="opacity-80" />
          </div>

          <p className="text-4xl font-bold mt-4">
            {productsLoading ? "..." : totalProducts}
          </p>

          <p className="text-sm mt-2 opacity-90">Available store items</p>
        </div>

        {/* WELCOME CARD */}
        <WelcomeCard />

        <DashboardCharts usersData={usersData} productsData={productsData} />
      </div>
    </div>
  );
};

export default Dashboard;
