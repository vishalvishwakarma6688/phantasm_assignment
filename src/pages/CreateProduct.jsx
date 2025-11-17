import React from "react";
import { useForm } from "react-hook-form";
import { useCreateProductMutation } from "../features/api/productApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiPackage, FiDollarSign, FiLayers, FiTag } from "react-icons/fi";

const CreateProduct = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [createProduct, { isLoading }] = useCreateProductMutation();
  const navigate = useNavigate();

  const categories = ["Electronics", "Accessories", "Fashion"];

  const onSubmit = async (formData) => {
    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        createdAt: new Date().toISOString(),
      };

      await createProduct(payload).unwrap();
      toast.success("Product created successfully!");

      reset();
      navigate(`/products?page=999`);
    } catch (err) {
      toast.error("Failed to create product");
    }
  };

  return (
    <div className="flex justify-center items-center mt-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Add New Product
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block mb-1 font-medium flex items-center gap-2">
              <FiPackage /> Product Name
            </label>
            <input
              className="w-full px-4 py-2 rounded-lg border bg-gray-50 focus:ring-1 focus:ring-blue-300 outline-none"
              {...register("name", { required: "Product name is required" })}
              placeholder="Enter product name"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block mb-1 font-medium">Description</label>
            <textarea
              className="w-full px-4 py-2 rounded-lg border bg-gray-50 focus:ring-1 focus:ring-blue-300 outline-none"
              {...register("description", { required: "Description is required" })}
              placeholder="Enter product description"
              rows={3}
            />
            {errors.description && (
              <p className="text-red-500 text-sm">{errors.description.message}</p>
            )}
          </div>

          {/* Price */}
          <div>
            <label className="block mb-1 font-medium flex items-center gap-2">
              <FiDollarSign /> Price
            </label>
            <input
              type="number"
              className="w-full px-4 py-2 rounded-lg border bg-gray-50 focus:ring-1 focus:ring-blue-300 outline-none"
              {...register("price", {
                required: "Price is required",
                min: { value: 1, message: "Price must be greater than 0" },
              })}
              placeholder="Enter price"
            />
            {errors.price && (
              <p className="text-red-500 text-sm">{errors.price.message}</p>
            )}
          </div>

          {/* Stock */}
          <div>
            <label className="block mb-1 font-medium flex items-center gap-2">
              <FiLayers /> Stock
            </label>
            <input
              type="number"
              className="w-full px-4 py-2 rounded-lg border bg-gray-50 focus:ring-1 focus:ring-blue-300 outline-none"
              {...register("stock", {
                required: "Stock is required",
                min: { value: 0, message: "Stock cannot be negative" },
              })}
              placeholder="Enter available stock"
            />
            {errors.stock && (
              <p className="text-red-500 text-sm">{errors.stock.message}</p>
            )}
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block mb-1 font-medium flex items-center gap-2">
              <FiTag /> Category
            </label>

            <select
              className="w-full px-4 py-2 rounded-lg border bg-gray-50 focus:ring-1 focus:ring-blue-300 outline-none"
              {...register("category", { required: "Category is required" })}
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option value={cat} key={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {errors.category && (
              <p className="text-red-500 text-sm">{errors.category.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 font-semibold"
          >
            {isLoading ? "Creating..." : "Create Product"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreateProduct;
