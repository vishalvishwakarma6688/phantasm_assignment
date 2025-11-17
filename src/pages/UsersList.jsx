import React, { useEffect, useState } from "react";
import { useGetUsersQuery } from "../features/api/userApi";
import { Link } from "react-router-dom";
import { useDeleteUserMutation } from "../features/api/userApi";
import toast from "react-hot-toast";
import { FiSearch, FiUserPlus, FiUsers, FiTrash2, FiEdit2 } from "react-icons/fi";

const UsersList = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [page, setPage] = useState(1);

  const [deleteUser] = useDeleteUserMutation();
  const [deleteId, setDeleteId] = useState(null);

  const limit = 10;

  // 🔍 Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const { data, isLoading, isError, isFetching } = useGetUsersQuery({
    page,
    limit,
    search: debouncedSearch,
    role: roleFilter,
  });

  const users = data?.data || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / limit);

  if (isLoading) return <p className="text-gray-600">Loading users...</p>;
  if (isError) return <p className="text-red-500">Error loading users.</p>;

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-700 tracking-wide flex items-center gap-2">
          <FiUsers /> Users
        </h1>

        <Link
          to="/users/create"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700 transition-all"
        >
          <FiUserPlus /> Add User
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 md:p-5 rounded-xl shadow-lg border border-gray-100 mb-6">
        <div className="flex flex-col md:flex-row items-center gap-4">

          {/* Search Box */}
          <div className="flex items-center gap-2 border px-3 py-2 rounded-lg w-full md:w-72 bg-gray-50">
            <FiSearch className="text-gray-500" />
            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="bg-transparent outline-none w-full text-gray-700"
            />
          </div>

          {/* Role Filter */}
          <select
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setPage(1);
            }}
            className="border px-3 py-2 rounded-lg bg-gray-50 text-gray-700"
          >
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>

          {isFetching && <span className="text-gray-500 text-sm">Loading...</span>}
        </div>
      </div>

      {/* Table */}
      {users.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">No users found.</p>
      ) : (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm">
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Role</th>
                <th className="py-3 px-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-gray-50 transition-all"
                >
                  <td className="py-3 px-4">{user.id}</td>
                  <td className="py-3 px-4">{user.name}</td>
                  <td className="py-3 px-4">{user.email}</td>
                  <td className="py-3 px-4 capitalize">{user.role}</td>
                  <td className="py-3 px-4 flex gap-4 text-sm">
                    <Link
                      to={`/users/${user.id}/edit`}
                      className="text-blue-600 hover:text-blue-800 cursor-pointer flex items-center gap-1"
                    >
                      <FiEdit2 /> Edit
                    </Link>

                    <button
                      onClick={() => setDeleteId(user.id)}
                      className="text-red-600 hover:text-red-800 cursor-pointer flex items-center gap-1"
                    >
                      <FiTrash2 /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl w-80">
            <h2 className="text-lg font-semibold mb-3">Confirm Delete</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this user?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 rounded-md border cursor-pointer hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={async () => {
                  try {
                    await deleteUser(deleteId).unwrap();
                    toast.success("User deleted successfully!");
                  } catch {
                    toast.error("Failed to delete user");
                  }
                  setDeleteId(null);
                }}
                className="px-4 py-2 bg-red-600 text-white cursor-pointer rounded-md hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center gap-3 mt-6">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className={`px-3 py-1 border rounded-lg shadow-sm ${
              page === 1 ? "opacity-40 cursor-not-allowed" : "hover:bg-gray-100"
            }`}
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 border rounded-lg shadow-sm ${
                page === i + 1
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className={`px-3 py-1 border rounded-lg shadow-sm ${
              page === totalPages
                ? "opacity-40 cursor-not-allowed"
                : "hover:bg-gray-100"
            }`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default UsersList;
