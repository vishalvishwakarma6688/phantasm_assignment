import React, { useMemo } from "react";
import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";

const DashboardCharts = ({ usersData, productsData }) => {
  // Extract user role distribution
  const adminCount =
    usersData?.data?.filter((u) => u.role === "admin").length || 0;
  const userCount =
    usersData?.data?.filter((u) => u.role === "user").length || 0;

  // Group products by category
  const productCategoryData = useMemo(() => {
    if (!productsData?.data) return [];

    const categoryCount = {};

    productsData.data.forEach((p) => {
      categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
    });

    return Object.entries(categoryCount).map(([name, count]) => ({
      name,
      count,
    }));
  }, [productsData]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
      <div className="bg-white p-6 w-full rounded-2xl shadow-lg border">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Users by Role
        </h2>

        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={[
                { name: "Admins", value: adminCount },
                { name: "Users", value: userCount },
              ]}
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
              dataKey="value"
            >
              <Cell fill="#4F46E5" />
              <Cell fill="#06B6D4" />
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 w-full rounded-2xl shadow-lg border">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Products by Category
        </h2>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={productCategoryData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#4F46E5" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DashboardCharts;
