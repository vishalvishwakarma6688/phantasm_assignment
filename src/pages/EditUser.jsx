import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import {
  useGetUserByIdQuery,
  useUpdateUserMutation,
} from "../features/api/userApi";
import toast from "react-hot-toast";

import { FiUser, FiMail, FiShield, FiSave } from "react-icons/fi";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useGetUserByIdQuery(id);
  const [updateUser, { isLoading: updating }] = useUpdateUserMutation();

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (data) {
      reset({
        name: data.name,
        email: data.email,
        role: data.role,
      });
    }
  }, [data, reset]);

  const onSubmit = async (formData) => {
    try {
      await updateUser({
        id,
        ...formData,
      }).unwrap();

      toast.success("User updated successfully!");
      navigate("/users");
    } catch (error) {
      toast.error("Failed to update user");
    }
  };

  if (isLoading) return <p>Loading user...</p>;

  return (
    <div className="flex justify-center items-center">
      <div className="w-full max-w-lg mt-16">

        <h1 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
          <FiUser className="text-blue-600" />
          Edit User
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-8 rounded-2xl shadow-lg space-y-5"
        >
          {/* Name */}
          <div>
            <label className="block mb-1 text-gray-700 font-medium flex items-center gap-2">
              <FiUser className="text-gray-500" />
              Name
            </label>
            <input
              className="border px-3 py-2 rounded-lg w-full bg-gray-50 focus:outline-blue-500"
              {...register("name")}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-gray-700 font-medium flex items-center gap-2">
              <FiMail className="text-gray-500" />
              Email
            </label>
            <input
              className="border px-3 py-2 rounded-lg w-full bg-gray-50 focus:outline-blue-500"
              {...register("email")}
            />
          </div>

          {/* Role */}
          <div>
            <label className="block mb-1 text-gray-700 font-medium flex items-center gap-2">
              <FiShield className="text-gray-500" />
              Role
            </label>
            <select
              className="border px-3 py-2 rounded-lg w-full bg-gray-50 focus:outline-blue-500"
              {...register("role")}
            >
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
          </div>

          {/* Update Button */}
          <button
            disabled={updating}
            className="
              w-full bg-blue-600 hover:bg-blue-700 
              text-white py-2 rounded-lg flex items-center justify-center gap-2
              transition-all shadow-sm disabled:opacity-50
            "
          >
            <FiSave className="text-lg" />
            {updating ? "Updating..." : "Update User"}
          </button>
        </form>

      </div>
    </div>
  );
};

export default EditUser;
