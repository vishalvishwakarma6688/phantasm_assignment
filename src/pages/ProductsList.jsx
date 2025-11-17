import React, { useEffect, useMemo, useState } from "react";
import { useGetProductsQuery, useDeleteProductMutation } from "../features/api/productApi";
import { useSelector } from "react-redux";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const ProductsList = () => {
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    const [showModal, setShowModal] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [deleteProduct] = useDeleteProductMutation();
    const [sortField, setSortField] = useState("");
    const [sortOrder, setSortOrder] = useState("");

    const handleDelete = async () => {
        try {
            await deleteProduct(selectedId).unwrap();
            toast.success("Product deleted!");
        } catch (err) {
            toast.error("Failed to delete product");
            console.error(err);
        } finally {
            setShowModal(false);
            setSelectedId(null);
        }
    };



    const limit = 10;
    const [searchParams, setSearchParams] = useSearchParams();

    // Read page from URL on first render
    const [page, setPage] = useState(() => {
        return Number(searchParams.get("page")) || 1;
    });

    // When URL changes → update page state
    useEffect(() => {
        const newPage = Number(searchParams.get("page")) || 1;
        if (newPage !== page) {
            setPage(newPage);
        }
    }, [searchParams]);

    // When page changes → update URL (only if not already same)
    useEffect(() => {
        const currentPage = Number(searchParams.get("page")) || 1;

        if (currentPage !== page) {
            setSearchParams({ page });
        }
    }, [page, searchParams, setSearchParams]);

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    const [categoriesSelected, setCategoriesSelected] = useState([]);
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    useEffect(() => {
        const t = setTimeout(() => setDebouncedSearch(search), 300);
        return () => clearTimeout(t);
    }, [search]);

    const { data, isLoading, isError, isFetching } = useGetProductsQuery({
        page,
        limit,
        search: debouncedSearch,
        categories: categoriesSelected,
        minPrice: minPrice === "" ? "" : Number(minPrice),
        maxPrice: maxPrice === "" ? "" : Number(maxPrice),
        sortField,
        sortOrder,
    });


    const products = data?.data || [];
    const total = data?.total || 0;
    const totalPages = Math.ceil(total / limit);

    const categoriesList = useMemo(() => {
        const set = new Set();
        products.forEach((p) => {
            if (p.category) set.add(p.category);
        });
        return Array.from(set);
    }, [products]);

    const toggleCategory = (cat) => {
        setCategoriesSelected((prev) =>
            prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
        );
        setPage(1);
    };

    const clearFilters = () => {
        setSearch("");
        setDebouncedSearch("");
        setCategoriesSelected([]);
        setMinPrice("");
        setMaxPrice("");
        setPage(1);
    };

    if (isLoading) return <p>Loading products...</p>;
    if (isError) return <p>Failed to load products.</p>;

    return (
        <div>
            <div className="flex justify-between items-start mb-6">
                <h1 className="text-2xl font-bold">Products</h1>

                {user?.role === "admin" && (
                    <Link
                        to="/products/create"
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700 transition-all"
                    >
                        + Add Product
                    </Link>
                )}
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-lg shadow mb-6">
                <div className="flex flex-col md:flex-row md:items-center gap-3">

                    {/* Search */}
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                        className="border px-3 py-2 rounded-md w-full md:w-72"
                    />

                    {/* Categories */}
                    <div className="flex items-center gap-2 flex-wrap">
                        {categoriesList.length > 0 ? (
                            categoriesList.map((cat) => {
                                const active = categoriesSelected.includes(cat);
                                return (
                                    <button
                                        key={cat}
                                        onClick={() => toggleCategory(cat)}
                                        className={`px-3 py-1 rounded-full border ${active ? "bg-blue-600 text-white" : "bg-white"
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                );
                            })
                        ) : (
                            <div className="text-sm text-gray-500">No categories</div>
                        )}
                    </div>

                    {/* Price Filters */}
                    <div className="flex items-center gap-2">
                        <input
                            type="number"
                            placeholder="Min price"
                            value={minPrice}
                            onChange={(e) => {
                                setMinPrice(e.target.value);
                                setPage(1);
                            }}
                            className="border px-2 py-1 rounded w-28"
                            min="0"
                        />

                        <input
                            type="number"
                            placeholder="Max price"
                            value={maxPrice}
                            onChange={(e) => {
                                setMaxPrice(e.target.value);
                                setPage(1);
                            }}
                            className="border px-2 py-1 rounded w-28"
                            min="0"
                        />
                    </div>

                    <div className="ml-auto flex gap-2">
                        <button
                            onClick={clearFilters}
                            className="px-3 py-1 border rounded text-sm"
                        >
                            Clear
                        </button>
                        {isFetching && <span className="text-sm text-gray-500">Loading...</span>}
                    </div>
                </div>
            </div>

            {/* Table */}
            {products.length === 0 ? (
                <p className="text-gray-500">No products found.</p>
            ) : (
                <div className="bg-white p-4 rounded-lg shadow">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left">
                                <th className="py-3 px-4">ID</th>
                                <th className="py-3 px-4">Name</th>
                                <th className="py-3 px-4">Category</th>
                                <th className="py-3 px-4">Price</th>
                                <th className="py-3 px-4">Stock</th>
                                {user?.role === "admin" && <th className="p-3">Actions</th>}
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((p) => (
                                <tr key={p.id} className="hover:bg-gray-50">
                                    <td className="py-3 px-4">{p.id}</td>
                                    <td
                                        className="py-3 px-4 cursor-pointer text-blue-600 hover:underline"
                                        onClick={() => navigate(`/products/${p.id}?page=${page}`)}
                                    >
                                        {p.name}
                                    </td>
                                    <td className="py-3 px-4">{p.category}</td>
                                    <td className="py-3 px-4">${p.price}</td>
                                    <td className="py-3 px-4">{p.stock}</td>
                                    {user?.role === "admin" && (
                                        <td className="py-3 px-4 flex text-sm gap-4">
                                            <Link to={`/products/${p.id}/edit`} className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
                                               <FiEdit2 /> Edit
                                            </Link>
                                            <button
                                                onClick={() => {
                                                    setSelectedId(p.id);
                                                    setShowModal(true);
                                                }}
                                                className="text-red-600 hover:text-red-800 flex items-center gap-1"
                                            >
                                               <FiTrash2 /> Delete
                                            </button>
                                        </td>
                                    )}

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && (
                <div className="fixed inset-0 bg-opacity-40 flex items-center justify-center">
                    <div className="bg-white p-6 rounded shadow-lg w-80">
                        <h2 className="text-lg font-bold mb-4">Confirm Delete</h2>
                        <p className="mb-6">Are you sure you want to delete this product?</p>

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setShowModal(false)}
                                className="px-4 py-2 border rounded hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}


            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center gap-2 mt-4">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                        className={`px-3 py-1 border rounded ${page === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                        Prev
                    </button>

                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setPage(i + 1)}
                            className={`px-3 py-1 border rounded ${page === i + 1 ? "bg-blue-600 text-white" : "hover:bg-gray-200"
                                }`}
                        >
                            {i + 1}
                        </button>
                    ))}

                    <button
                        disabled={page === totalPages}
                        onClick={() => setPage(page + 1)}
                        className={`px-3 py-1 border rounded ${page === totalPages ? "opacity-50 cursor-not-allowed" : ""
                            }`}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
};

export default ProductsList;
