import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import {
  useGetProductByIdQuery,
  useUpdateProductMutation,
} from "../features/api/productApi";
import toast from "react-hot-toast";

import {
  FiBox,
  FiFileText,
  FiDollarSign,
  FiLayers,
  FiTag,
  FiSave,
  FiX,
} from "react-icons/fi";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { data: product, isLoading, isError } = useGetProductByIdQuery(id);
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  // Prefill form when data loads
  useEffect(() => {
    if (product) {
      setValue("name", product.name);
      setValue("description", product.description);
      setValue("price", product.price);
      setValue("stock", product.stock);
      setValue("category", product.category);
    }
  }, [product, setValue]);

  const onSubmit = async (formData) => {
    try {
      const payload = {
        id,
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
      };

      await updateProduct(payload).unwrap();

      toast.success("Product updated successfully!");

      const currentPage = searchParams.get("page") || 1;
      navigate(`/products?page=${currentPage}`);
    } catch (err) {
      toast.error("Failed to update product");
    }
  };

  if (isLoading) return <p>Loading product...</p>;
  if (isError || !product) return <p>Failed to load product.</p>;

  return (
    <div className="flex justify-center items-center">
      <div className="w-full max-w-lg mt-16">

        {/* Page Title */}
        <h1 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
          <FiBox className="text-blue-600" />
          Edit Product
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-8 rounded-2xl shadow-lg space-y-5"
        >
          {/* Name */}
          <div>
            <label className="block mb-1 text-gray-700 font-medium flex items-center gap-2">
              <FiTag className="text-gray-500" />
              Product Name
            </label>
            <input
              className="border px-3 py-2 rounded-lg w-full bg-gray-50 focus:outline-blue-500"
              {...register("name", { required: "Product name is required" })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block mb-1 text-gray-700 font-medium flex items-center gap-2">
              <FiFileText className="text-gray-500" />
              Description
            </label>
            <textarea
              className="border px-3 py-2 rounded-lg w-full bg-gray-50 focus:outline-blue-500"
              rows={3}
              {...register("description", {
                required: "Description is required",
              })}
            />
            {errors.description && (
              <p className="text-red-500 text-sm">{errors.description.message}</p>
            )}
          </div>

          {/* Price */}
          <div>
            <label className="block mb-1 text-gray-700 font-medium flex items-center gap-2">
              <FiDollarSign className="text-gray-500" />
              Price
            </label>
            <input
              type="number"
              className="border px-3 py-2 rounded-lg w-full bg-gray-50 focus:outline-blue-500"
              {...register("price", {
                required: "Price is required",
                min: { value: 1, message: "Price must be greater than 0" },
              })}
            />
            {errors.price && (
              <p className="text-red-500 text-sm">{errors.price.message}</p>
            )}
          </div>

          {/* Stock */}
          <div>
            <label className="block mb-1 text-gray-700 font-medium flex items-center gap-2">
              <FiLayers className="text-gray-500" />
              Stock
            </label>
            <input
              type="number"
              className="border px-3 py-2 rounded-lg w-full bg-gray-50 focus:outline-blue-500"
              {...register("stock", {
                required: "Stock is required",
                min: { value: 0, message: "Stock cannot be negative" },
              })}
            />
            {errors.stock && (
              <p className="text-red-500 text-sm">{errors.stock.message}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block mb-1 text-gray-700 font-medium flex items-center gap-2">
              <FiBox className="text-gray-500" />
              Category
            </label>
            <input
              className="border px-3 py-2 rounded-lg w-full bg-gray-50 focus:outline-blue-500"
              {...register("category", {
                required: "Category is required",
              })}
            />
            {errors.category && (
              <p className="text-red-500 text-sm">{errors.category.message}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 mt-4">
            <button
              type="submit"
              disabled={isUpdating}
              className="
                flex items-center gap-2
                bg-blue-600 text-white px-4 py-2 rounded-lg 
                hover:bg-blue-700 transition shadow-sm disabled:opacity-50
              "
            >
              <FiSave />
              {isUpdating ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={() =>
                navigate(`/products?page=${searchParams.get("page") || 1}`)
              }
              className="
                flex items-center gap-2
                px-4 py-2 rounded-lg border 
                hover:bg-gray-100 transition
              "
            >
              <FiX />
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default EditProduct;
