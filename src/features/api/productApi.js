import { apiSlice } from "./apiSlice";

export const productApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getProductById: builder.query({
            query: (id) => `/products/${id}`,
            providesTags: (result, error, id) => [{ type: "Products", id }],
        }),
        getProducts: builder.query({
            query: ({
                page = 1,
                limit = 10,
                search = "",
                categories = [],
                minPrice = "",
                maxPrice = "",
                sortField = "",
                sortOrder = "",
            }) => {
                let q = `/products?_page=${page}&_limit=${limit}`;

                if (search) q += `&q=${encodeURIComponent(search)}`;

                if (Array.isArray(categories) && categories.length > 0) {
                    categories.forEach((cat) => {
                        if (cat) q += `&category=${encodeURIComponent(cat)}`;
                    });
                }

                if (minPrice !== "" && !isNaN(minPrice)) q += `&price_gte=${minPrice}`;
                if (maxPrice !== "" && !isNaN(maxPrice)) q += `&price_lte=${maxPrice}`;

                if (sortField) q += `&_sort=${sortField}`;
                if (sortOrder) q += `&_order=${sortOrder}`;

                return { url: q, method: "GET" };
            },


            transformResponse: (response, meta) => {
                const total = meta?.response?.headers?.get("X-Total-Count");
                return {
                    data: response,
                    total: Number(total) || response.length,
                };
            },

            providesTags: (result) => [
                { type: "Products", id: "LIST" },
                ...(result?.data || []).map((p) => ({ type: "Products", id: p.id })),
            ],
        }),


        // ======================================
        // CREATE PRODUCT
        // ======================================
        createProduct: builder.mutation({
            query: (newProduct) => ({
                url: "/products",
                method: "POST",
                body: newProduct,
            }),
            invalidatesTags: [{ type: "Products", id: "LIST" }],
        }),

        // ======================================
        // UPDATE PRODUCT
        // ======================================
        updateProduct: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `/products/${id}`,
                method: "PUT",
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: "Products", id },
                { type: "Products", id: "LIST" },
            ],
        }),

        deleteProduct: builder.mutation({
            query: (id) => ({
                url: `/products/${id}`,
                method: "DELETE",
            }),

            // Optimistic Update: Remove instantly from table
            async onQueryStarted(id, { dispatch, queryFulfilled }) {
                const patchResult = dispatch(
                    productApi.util.updateQueryData("getProducts",
                        // wildcard → updates ALL cached product lists
                        (args) => true,
                        (draft) => {
                            draft.data = draft.data.filter((item) => item.id !== id);
                        }
                    )
                );

                try {
                    await queryFulfilled;
                } catch {
                    patchResult.undo(); // rollback on error
                }
            },

            invalidatesTags: [{ type: "Products", id: "LIST" }],
        }),


    }),
});

// Export hooks
export const {
    useGetProductsQuery,
    useCreateProductMutation,
    useUpdateProductMutation,
    useGetProductByIdQuery,
    useDeleteProductMutation
} = productApi;
