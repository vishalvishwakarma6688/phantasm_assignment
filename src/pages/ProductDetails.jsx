import React from "react";
import {
  useGetProductByIdQuery,
  useDeleteProductMutation,
} from "../features/api/productApi";
import { useParams, useNavigate, useSearchParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [searchParams] = useSearchParams();

  const { data: product, isLoading, isError } = useGetProductByIdQuery(id);
  const [deleteProduct] = useDeleteProductMutation();

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await deleteProduct(id).unwrap();
      toast.success("Product deleted");

      const currentPage = searchParams.get("page") || 1;
      navigate(`/products?page=${currentPage}`);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete");
    }
  };

  if (isLoading) return <p>Loading product...</p>;
  if (isError || !product) return <p>Product not found.</p>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Product Details</h1>

      <div className="bg-white p-6 rounded-lg shadow space-y-4">

        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">{product.name}</h2>
          <span className="text-sm text-gray-500">ID: {product.id}</span>
        </div>

        <p className="text-gray-700">{product.description}</p>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <p className="font-medium">Category</p>
            <p>{product.category}</p>
          </div>

          <div>
            <p className="font-medium">Price</p>
            <p>${product.price}</p>
          </div>

          <div>
            <p className="font-medium">Stock</p>
            <p>{product.stock}</p>
          </div>

          <div>
            <p className="font-medium">Created At</p>
            <p>{new Date(product.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        {/* Admin Actions */}
        {user?.role === "admin" && (
          <div className="flex gap-3 mt-6">
            <Link
              to={`/products/${product.id}/edit?page=${searchParams.get("page") || 1}`}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Edit
            </Link>

            <button
              onClick={handleDelete}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      <button
        className="mt-6 px-4 py-2 border rounded hover:bg-gray-100"
        onClick={() =>
          navigate(`/products?page=${searchParams.get("page") || 1}`)
        }
      >
        Back to Products
      </button>
    </div>
  );
};

export default ProductDetails;
    