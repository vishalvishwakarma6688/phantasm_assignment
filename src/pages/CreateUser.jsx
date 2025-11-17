import React from "react";
import { useForm } from "react-hook-form";
import { useCreateUserMutation } from "../features/api/userApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiUser, FiMail, FiShield } from "react-icons/fi";

const CreateUser = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [createUser, { isLoading }] = useCreateUserMutation();
  const navigate = useNavigate();

  const onSubmit = async (formData) => {
    try {
      await createUser({
        ...formData,
        createdAt: new Date().toISOString(),
      }).unwrap();

      toast.success("User created successfully!");
      navigate("/users");

    } catch (error) {
      toast.error("Failed to create user");
    }
  };

  return (
    <div className="h-100vh flex items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md shadow-xl mt-20 rounded-xl p-8 border border-gray-200">

        <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          Create New User
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Name</label>
            <div className="flex items-center bg-gray-50 border rounded-lg px-3 py-2">
              <FiUser className="text-gray-500 mr-2" />
              <input
                className="w-full bg-transparent outline-none"
                placeholder="Enter full name"
                {...register("name", { required: "Name is required" })}
              />
            </div>
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Email</label>
            <div className="flex items-center bg-gray-50 border rounded-lg px-3 py-2">
              <FiMail className="text-gray-500 mr-2" />
              <input
                className="w-full bg-transparent outline-none"
                placeholder="example@mail.com"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email format",
                  },
                })}
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Role */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Role</label>
            <div className="flex items-center bg-gray-50 border rounded-lg px-3 py-2">
              <FiShield className="text-gray-500 mr-2" />
              <select
                className="w-full bg-transparent outline-none cursor-pointer"
                {...register("role", { required: "Role is required" })}
              >
                <option value="">Select role</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
            </div>
            {errors.role && (
              <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            disabled={isLoading}
            className="
              w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium 
              shadow-md hover:bg-blue-700 transition disabled:opacity-50
            "
          >
            {isLoading ? "Creating..." : "Create User"}
          </button>
        </form>
      </div>

    </div>
  );
};

export default CreateUser;
